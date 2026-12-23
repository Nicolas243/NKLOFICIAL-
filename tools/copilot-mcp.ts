import path from "node:path";
import { fileURLToPath } from "node:url";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import type { CallToolResult } from "@modelcontextprotocol/sdk/types.js";
import { z } from "zod";
import {
  getCopilotStatus,
  resolveDefaultWorkspaceRoot,
  runCopilotTask,
  type CopilotStatusResult,
  type CopilotTaskOptions,
  type CopilotTaskResult,
  type CopilotWorkerDependencies,
} from "./copilot-worker.js";

const reasoningEffortSchema = z.enum([
  "none",
  "minimal",
  "low",
  "medium",
  "high",
  "xhigh",
  "max",
]);

const optionalTextSchema = z.string().trim().min(1).optional();
const optionalTimeoutSchema = z.number().int().min(5_000).max(600_000).optional();

export const askCopilotInputSchema = z.object({
  task: z.string().trim().min(1, "task must not be empty"),
  model: optionalTextSchema,
  agent: optionalTextSchema,
  noTools: z.boolean().optional(),
  resume: optionalTextSchema,
  reasoningEffort: reasoningEffortSchema.optional(),
  timeoutMs: optionalTimeoutSchema,
});

export const delegateToCopilotInputSchema = z.object({
  task: z.string().trim().min(1, "task must not be empty"),
  model: optionalTextSchema,
  agent: optionalTextSchema,
  resume: optionalTextSchema,
  reasoningEffort: reasoningEffortSchema.optional(),
  timeoutMs: optionalTimeoutSchema,
});

export interface CopilotMcpOptions {
  workspaceRoot?: string;
  deps?: CopilotWorkerDependencies;
  runTask?: (
    options: CopilotTaskOptions,
    deps?: CopilotWorkerDependencies,
  ) => Promise<CopilotTaskResult>;
  getStatus?: (deps?: CopilotWorkerDependencies) => Promise<CopilotStatusResult>;
}

export function copilotResultToCallToolResult(
  result: CopilotTaskResult,
): CallToolResult {
  return {
    content: [{ type: "text", text: result.text }],
    structuredContent: { ...result },
    ...(result.status === "completed" ? {} : { isError: true }),
  };
}

export function copilotStatusToCallToolResult(
  status: CopilotStatusResult,
): CallToolResult {
  const summary = status.available
    ? [
        `GitHub Copilot CLI: ${status.version ?? "unknown"}`,
        `Models: ${status.models.map((m) => m.value).join(", ") || "auto"}`,
        `Agents: ${status.agents.map((a) => a.name).join(", ") || "Copilot"}`,
        ...(status.error ? [`Warning: ${status.error}`] : []),
      ].join("\n")
    : status.error ?? "GitHub Copilot CLI unavailable";

  return {
    content: [{ type: "text", text: summary }],
    structuredContent: { ...status },
    ...(status.available ? {} : { isError: true }),
  };
}

export function createCopilotMcpServer(
  options: CopilotMcpOptions = {},
): McpServer {
  const workspaceRoot = options.workspaceRoot ?? resolveDefaultWorkspaceRoot();
  const baseDeps: CopilotWorkerDependencies = {
    workspaceRoot,
    ...options.deps,
  };
  const executeTask = options.runTask ?? runCopilotTask;
  const fetchStatus = options.getStatus ?? getCopilotStatus;

  const server = new McpServer({
    name: "portal-nkl-copilot",
    version: "0.1.0",
  });

  server.registerTool(
    "ask_copilot",
    {
      title: "Ask GitHub Copilot",
      description:
        "Run a fast read-only query against the local authenticated GitHub Copilot CLI (can inspect files with view/rg/glob, never edits files or runs shell commands).",
      inputSchema: {
        task: z.string().trim().min(1, "task must not be empty"),
        model: optionalTextSchema,
        agent: optionalTextSchema,
        noTools: z.boolean().optional(),
        resume: optionalTextSchema,
        reasoningEffort: reasoningEffortSchema.optional(),
        timeoutMs: optionalTimeoutSchema,
      },
    },
    async (input) => {
      const parsed = askCopilotInputSchema.parse(input);
      const result = await executeTask(
        {
          task: parsed.task,
          mode: "readonly",
          cwd: workspaceRoot,
          ...(parsed.model ? { model: parsed.model } : {}),
          ...(parsed.agent ? { agent: parsed.agent } : {}),
          ...(parsed.noTools !== undefined ? { noTools: parsed.noTools } : {}),
          ...(parsed.resume ? { resume: parsed.resume } : {}),
          ...(parsed.reasoningEffort
            ? { reasoningEffort: parsed.reasoningEffort }
            : {}),
          ...(parsed.timeoutMs !== undefined
            ? { timeoutMs: parsed.timeoutMs }
            : {}),
        },
        baseDeps,
      );
      return copilotResultToCallToolResult(result);
    },
  );

  server.registerTool(
    "delegate_to_copilot",
    {
      title: "Delegate to GitHub Copilot",
      description:
        "Run an autonomous GitHub Copilot CLI worker in the portal-nkl workspace allowed to edit files and run safe local commands (destructive git push/reset/clean, remote deploys/migrations and .env writes are denied).",
      inputSchema: {
        task: z.string().trim().min(1, "task must not be empty"),
        model: optionalTextSchema,
        agent: optionalTextSchema,
        resume: optionalTextSchema,
        reasoningEffort: reasoningEffortSchema.optional(),
        timeoutMs: optionalTimeoutSchema,
      },
    },
    async (input) => {
      const parsed = delegateToCopilotInputSchema.parse(input);
      const result = await executeTask(
        {
          task: parsed.task,
          mode: "edit",
          cwd: workspaceRoot,
          ...(parsed.model ? { model: parsed.model } : {}),
          ...(parsed.agent ? { agent: parsed.agent } : {}),
          ...(parsed.resume ? { resume: parsed.resume } : {}),
          ...(parsed.reasoningEffort
            ? { reasoningEffort: parsed.reasoningEffort }
            : {}),
          ...(parsed.timeoutMs !== undefined
            ? { timeoutMs: parsed.timeoutMs }
            : {}),
        },
        baseDeps,
      );
      return copilotResultToCallToolResult(result);
    },
  );

  server.registerTool(
    "copilot_status",
    {
      title: "GitHub Copilot Status",
      description:
        "Check local GitHub Copilot CLI version, available models and project custom agents via ACP without spending credits.",
      inputSchema: {},
    },
    async () => {
      const status = await fetchStatus(baseDeps);
      return copilotStatusToCallToolResult(status);
    },
  );

  return server;
}

export async function main(): Promise<void> {
  const server = createCopilotMcpServer({
    workspaceRoot: resolveDefaultWorkspaceRoot(),
  });
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

function isEntrypoint(): boolean {
  const entrypoint = process.argv[1];
  if (!entrypoint) {
    return false;
  }
  const selfPath = path.resolve(fileURLToPath(import.meta.url));
  const entryPath = path.resolve(entrypoint);
  return process.platform === "win32"
    ? selfPath.toLowerCase() === entryPath.toLowerCase()
    : selfPath === entryPath;
}

if (isEntrypoint()) {
  main().catch((error: unknown) => {
    process.stderr.write(
      `Copilot MCP startup error: ${error instanceof Error ? error.message : String(error)}\n`,
    );
    process.exitCode = 1;
  });
}
