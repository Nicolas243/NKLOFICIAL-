import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import path from "node:path";
import { test } from "node:test";
import type { ChildProcess } from "node:child_process";

import {
  buildCopilotArgs,
  collectDisabledMcpServerNames,
  EDIT_DENIED_TOOLS,
  parseCopilotJsonlOutput,
  READONLY_DENIED_TOOLS,
  READONLY_TOOLS,
  resolveCopilotBinary,
  runCopilotTask,
  type CopilotSpawnFn,
} from "./copilot-worker.js";
import {
  askCopilotInputSchema,
  copilotResultToCallToolResult,
  copilotStatusToCallToolResult,
  createCopilotMcpServer,
  delegateToCopilotInputSchema,
} from "./copilot-mcp.js";

function createMockChild(): ChildProcess & {
  stdout: EventEmitter;
  stderr: EventEmitter;
  killed: boolean;
} {
  const stdout = new EventEmitter();
  const stderr = new EventEmitter();
  const child = Object.assign(new EventEmitter(), {
    stdout,
    stderr,
    killed: false,
    kill() {
      this.killed = true;
      return true;
    },
  });
  return child as unknown as ChildProcess & {
    stdout: EventEmitter;
    stderr: EventEmitter;
    killed: boolean;
  };
}

test("resolveCopilotBinary prioritizes explicit env and Windows LocalAppData path", () => {
  assert.equal(
    resolveCopilotBinary({
      env: { NODE_ENV: "test", COPILOT_CLI_BIN: "C:\\custom\\copilot.exe" },
      platform: "win32",
      homeDir: "C:\\Users\\demo",
      existsSyncFn: (p) => p === "C:\\custom\\copilot.exe",
    }),
    "C:\\custom\\copilot.exe",
  );

  const expectedWin = path.join(
    "C:\\Users\\demo\\AppData\\Local",
    "GitHubCopilotCLI",
    "copilot.exe",
  );
  assert.equal(
    resolveCopilotBinary({
      env: { NODE_ENV: "test", LOCALAPPDATA: "C:\\Users\\demo\\AppData\\Local" },
      platform: "win32",
      homeDir: "C:\\Users\\demo",
      existsSyncFn: (p) => p === expectedWin,
    }),
    expectedWin,
  );

  assert.equal(
    resolveCopilotBinary({
      env: { NODE_ENV: "test" },
      platform: "linux",
      homeDir: "/home/demo",
      existsSyncFn: () => false,
    }),
    "copilot",
  );
});

test("collectDisabledMcpServerNames reads user and workspace configs safely and prevents recursion", () => {
  const homeDir = path.resolve("C:\\Users\\demo");
  const workspaceRoot = path.resolve("C:\\repos\\portal-nkl");
  const userCfg = path.join(homeDir, ".copilot", "mcp-config.json");
  const wsCfg = path.join(workspaceRoot, ".mcp.json");

  const files = new Map<string, string>([
    [
      userCfg,
      JSON.stringify({
        mcpServers: {
          goldfish: {},
          posthog: {},
          resend: {},
        },
      }),
    ],
    [
      wsCfg,
      JSON.stringify({
        mcpServers: {
          supabase: {},
          "portal-nkl-copilot": {},
          "portal-nkl-deepseek": {},
        },
      }),
    ],
  ]);

  const disabled = collectDisabledMcpServerNames({
    homeDir,
    workspaceRoot,
    existsSyncFn: (p) => files.has(p),
    readFileSyncFn: (p) => files.get(p) ?? "",
  });

  assert.deepEqual(disabled, [
    "resend",
    "portal-nkl-copilot",
    "goldfish",
    "posthog",
    "supabase",
    "portal-nkl-deepseek",
  ]);

  const fallback = collectDisabledMcpServerNames({
    homeDir,
    workspaceRoot,
    existsSyncFn: () => true,
    readFileSyncFn: () => "{ invalid json",
  });
  assert.deepEqual(fallback, ["resend", "portal-nkl-copilot"]);
});

test("buildCopilotArgs configures readonly, readonly+noTools, and edit guards", () => {
  const readonlyArgs = buildCopilotArgs(
    { task: "Inspect header.tsx", mode: "readonly" },
    ["resend", "portal-nkl-copilot"],
  );
  assert.equal(readonlyArgs.includes("--disable-builtin-mcps"), true);
  assert.equal(readonlyArgs.includes("--no-custom-instructions"), true);
  assert.equal(readonlyArgs.includes("--disable-mcp-server"), true);
  assert.equal(readonlyArgs.includes("portal-nkl-copilot"), true);
  assert.equal(readonlyArgs.includes("--allow-all-tools"), false);
  for (const tool of READONLY_TOOLS) {
    assert.equal(readonlyArgs.includes(tool), true);
  }
  for (const denied of READONLY_DENIED_TOOLS) {
    const idx = readonlyArgs.indexOf(denied);
    assert.equal(idx > 0 && readonlyArgs[idx - 1] === "--deny-tool", true);
  }

  const noToolsArgs = buildCopilotArgs(
    { task: "Say OK", mode: "readonly", noTools: true, model: "gpt-5" },
    ["resend"],
  );
  const availIdx = noToolsArgs.indexOf("--available-tools");
  assert.equal(noToolsArgs[availIdx + 1], "");
  assert.equal(noToolsArgs.includes("--model"), true);
  assert.equal(noToolsArgs.includes("gpt-5"), true);

  const editArgs = buildCopilotArgs(
    {
      task: "Refactor helper",
      mode: "edit",
      agent: "Portal NKL Refactor",
      resume: "session-123",
    },
    ["resend", "portal-nkl-copilot"],
  );
  assert.equal(editArgs.includes("--allow-all-tools"), true);
  assert.equal(editArgs.includes("--no-custom-instructions"), false);
  assert.equal(editArgs.includes("Portal NKL Refactor"), true);
  assert.equal(editArgs.includes("session-123"), true);
  for (const denied of EDIT_DENIED_TOOLS) {
    const idx = editArgs.indexOf(denied);
    assert.equal(idx > 0 && editArgs[idx - 1] === "--deny-tool", true);
  }

  assert.throws(() => buildCopilotArgs({ task: "   " }, []));
});

test("parseCopilotJsonlOutput extracts final_answer, delta fallback, metadata and errors", () => {
  const jsonl = [
    JSON.stringify({
      type: "session.start",
      data: { sessionId: "sess-1", copilotVersion: "1.0.129" },
    }),
    JSON.stringify({
      type: "assistant.message",
      data: {
        model: "mai-code-2-flash",
        content: "Checking files...",
        phase: "commentary",
      },
    }),
    JSON.stringify({
      type: "assistant.message",
      data: {
        model: "mai-code-2-flash",
        content: "COPILOT_OK",
        phase: "final_answer",
      },
    }),
    JSON.stringify({
      type: "result",
      sessionId: "sess-1",
      exitCode: 0,
      usage: {
        premiumRequests: 1,
        totalApiDurationMs: 1200,
        sessionDurationMs: 4500,
        codeChanges: { linesAdded: 0, linesRemoved: 0, filesModified: [] },
      },
    }),
  ].join("\n");

  const parsed = parseCopilotJsonlOutput(jsonl);
  assert.equal(parsed.text, "COPILOT_OK");
  assert.equal(parsed.sessionId, "sess-1");
  assert.equal(parsed.copilotVersion, "1.0.129");
  assert.equal(parsed.model, "mai-code-2-flash");
  assert.equal(parsed.exitCode, 0);
  assert.equal(parsed.usage?.premiumRequests, 1);
  assert.equal(parsed.error, undefined);

  const deltaOnly = [
    JSON.stringify({
      type: "assistant.message_delta",
      data: { deltaContent: "Hello " },
    }),
    JSON.stringify({
      type: "assistant.message_delta",
      data: { deltaContent: "world" },
    }),
    JSON.stringify({ type: "result", exitCode: 0 }),
  ].join("\n");
  assert.equal(parseCopilotJsonlOutput(deltaOnly).text, "Hello world");

  const failed = parseCopilotJsonlOutput(
    "",
    "Warning: skipped workspace MCP\nExecution failed: Model \"bad\" is not available.\n",
  );
  assert.equal(
    failed.error,
    "Execution failed: Model \"bad\" is not available.",
  );
});

test("runCopilotTask handles success, failure, secret redaction and timeout abort", async () => {
  const secret = "ghp_super_secret_token_value";

  const okSpawn: CopilotSpawnFn = () => {
    const child = createMockChild();
    queueMicrotask(() => {
      child.stdout.emit(
        "data",
        Buffer.from(
          [
            JSON.stringify({
              type: "assistant.message",
              data: {
                model: "gpt-test",
                content: `Done (${secret})`,
                phase: "final_answer",
              },
            }),
            JSON.stringify({ type: "result", sessionId: "s-ok", exitCode: 0 }),
          ].join("\n"),
        ),
      );
      child.emit("close", 0);
    });
    return child;
  };

  const ok = await runCopilotTask(
    { task: "Check code", noTools: true },
    {
      binary: "copilot",
      disabledMcpServers: ["resend", "portal-nkl-copilot"],
      secrets: [secret],
      spawnFn: okSpawn,
    },
  );
  assert.equal(ok.status, "completed");
  assert.equal(ok.text, "Done ([redacted])");
  assert.equal(ok.sessionId, "s-ok");
  assert.equal(ok.model, "gpt-test");

  const failSpawn: CopilotSpawnFn = () => {
    const child = createMockChild();
    queueMicrotask(() => {
      child.stderr.emit(
        "data",
        Buffer.from("Execution failed: auth required\n"),
      );
      child.emit("close", 1);
    });
    return child;
  };

  const fail = await runCopilotTask(
    { task: "Check code" },
    {
      binary: "copilot",
      disabledMcpServers: ["resend"],
      spawnFn: failSpawn,
    },
  );
  assert.equal(fail.status, "failed");
  assert.equal(fail.error, "Execution failed: auth required");

  let spawnedChild: ReturnType<typeof createMockChild> | undefined;
  const hangSpawn: CopilotSpawnFn = () => {
    spawnedChild = createMockChild();
    return spawnedChild;
  };

  const aborted = await runCopilotTask(
    { task: "Hang forever", timeoutMs: 5_000 },
    {
      binary: "copilot",
      disabledMcpServers: ["resend"],
      spawnFn: hangSpawn,
    },
  );
  assert.equal(aborted.status, "aborted");
  assert.equal(spawnedChild?.killed, true);
});

test("MCP schemas, result mappers and server construction work cleanly", () => {
  assert.throws(() => askCopilotInputSchema.parse({ task: "   " }));
  assert.throws(() => delegateToCopilotInputSchema.parse({ task: "" }));

  const okRes = copilotResultToCallToolResult({
    status: "completed",
    text: "All good",
    sessionId: "abc",
  });
  assert.equal(okRes.isError, undefined);
  assert.deepEqual(okRes.content, [{ type: "text", text: "All good" }]);

  const errRes = copilotResultToCallToolResult({
    status: "failed",
    text: "Boom",
    error: "Boom",
  });
  assert.equal(errRes.isError, true);

  const statusRes = copilotStatusToCallToolResult({
    available: true,
    binary: "copilot.exe",
    version: "GitHub Copilot CLI 1.0.129.",
    models: [{ value: "auto", name: "Auto" }],
    agents: [{ value: "Portal NKL QA", name: "Portal NKL QA" }],
  });
  assert.equal(statusRes.isError, undefined);
  assert.equal(
    String((statusRes.content[0] as { text: string }).text).includes(
      "Portal NKL QA",
    ),
    true,
  );

  const server = createCopilotMcpServer({
    workspaceRoot: path.resolve("C:\\repos\\portal-nkl"),
  });
  assert.ok(server);
});
