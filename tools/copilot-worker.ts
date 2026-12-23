import { spawn, type ChildProcess } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

export type CopilotMode = "readonly" | "edit";
export type CopilotReasoningEffort =
  | "none"
  | "minimal"
  | "low"
  | "medium"
  | "high"
  | "xhigh"
  | "max";

export interface CopilotTaskOptions {
  task: string;
  mode?: CopilotMode;
  model?: string;
  agent?: string;
  reasoningEffort?: CopilotReasoningEffort;
  resume?: string;
  noTools?: boolean;
  customInstructions?: boolean;
  cwd?: string;
  timeoutMs?: number;
}

export interface CopilotUsageSummary {
  premiumRequests?: number;
  totalApiDurationMs?: number;
  sessionDurationMs?: number;
  codeChanges?: {
    linesAdded?: number;
    linesRemoved?: number;
    filesModified?: string[];
  };
}

export interface CopilotTaskResult {
  status: "completed" | "failed" | "aborted";
  text: string;
  sessionId?: string;
  copilotVersion?: string;
  model?: string;
  exitCode?: number | null;
  usage?: CopilotUsageSummary;
  error?: string;
}

export interface CopilotOptionItem {
  value: string;
  name: string;
  description?: string;
}

export interface CopilotStatusResult {
  available: boolean;
  binary: string;
  version?: string;
  models: CopilotOptionItem[];
  agents: CopilotOptionItem[];
  error?: string;
}

export interface CopilotSpawnLikeOptions {
  cwd?: string;
  stdio: ["ignore" | "pipe", "pipe", "pipe"];
  windowsHide: boolean;
}

export type CopilotSpawnFn = (
  command: string,
  args: string[],
  options: CopilotSpawnLikeOptions,
) => ChildProcess;

export interface CopilotWorkerDependencies {
  binary?: string;
  disabledMcpServers?: string[];
  secrets?: string[];
  spawnFn?: CopilotSpawnFn;
  env?: NodeJS.ProcessEnv;
  homeDir?: string;
  workspaceRoot?: string;
  existsSyncFn?: (filePath: string) => boolean;
  readFileSyncFn?: (filePath: string, encoding: "utf8") => string;
}

export const ALWAYS_DISABLED_MCP_SERVERS = [
  "resend",
  "portal-nkl-copilot",
] as const;

export const EDIT_DENIED_TOOLS = [
  "shell(git push*)",
  "shell(git reset*)",
  "shell(git clean*)",
  "shell(rm -rf*)",
  "shell(vercel --prod*)",
  "shell(supabase db push*)",
  "write(.env*)",
] as const;

export const READONLY_TOOLS = ["view", "rg", "glob"] as const;
export const READONLY_DENIED_TOOLS = [
  "write",
  "apply_patch",
  "shell",
  "powershell",
] as const;

const MIN_TIMEOUT_MS = 5_000;
const MAX_TIMEOUT_MS = 600_000;
const DEFAULT_READONLY_TIMEOUT_MS = 120_000;
const DEFAULT_EDIT_TIMEOUT_MS = 300_000;
const DEFAULT_STATUS_TIMEOUT_MS = 12_000;

export function resolveDefaultWorkspaceRoot(): string {
  return path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
}

export function clampTimeoutMs(
  timeoutMs: number | undefined,
  mode: CopilotMode,
): number {
  const fallback =
    mode === "edit" ? DEFAULT_EDIT_TIMEOUT_MS : DEFAULT_READONLY_TIMEOUT_MS;
  if (typeof timeoutMs !== "number" || !Number.isFinite(timeoutMs)) {
    return fallback;
  }
  return Math.min(MAX_TIMEOUT_MS, Math.max(MIN_TIMEOUT_MS, Math.round(timeoutMs)));
}

export function resolveCopilotBinary(options?: {
  env?: NodeJS.ProcessEnv;
  platform?: NodeJS.Platform;
  homeDir?: string;
  existsSyncFn?: (filePath: string) => boolean;
}): string {
  const env = options?.env ?? process.env;
  const platform = options?.platform ?? process.platform;
  const homeDir = options?.homeDir ?? os.homedir();
  const exists = options?.existsSyncFn ?? existsSync;

  const explicit = env.COPILOT_CLI_BIN?.trim();
  if (explicit && exists(explicit)) {
    return explicit;
  }

  if (platform === "win32") {
    const localAppData =
      env.LOCALAPPDATA?.trim() || path.join(homeDir, "AppData", "Local");
    const winBinary = path.join(localAppData, "GitHubCopilotCLI", "copilot.exe");
    if (exists(winBinary)) {
      return winBinary;
    }
  }

  return "copilot";
}

function readMcpServerNames(
  filePath: string,
  exists: (p: string) => boolean,
  read: (p: string, enc: "utf8") => string,
): string[] {
  if (!exists(filePath)) {
    return [];
  }
  try {
    const raw = read(filePath, "utf8");
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return [];
    }
    const mcpServers = (parsed as { mcpServers?: unknown }).mcpServers;
    if (
      !mcpServers ||
      typeof mcpServers !== "object" ||
      Array.isArray(mcpServers)
    ) {
      return [];
    }
    return Object.keys(mcpServers).filter((name) => name.trim().length > 0);
  } catch {
    return [];
  }
}

export function collectDisabledMcpServerNames(options?: {
  homeDir?: string;
  workspaceRoot?: string;
  existsSyncFn?: (filePath: string) => boolean;
  readFileSyncFn?: (filePath: string, encoding: "utf8") => string;
}): string[] {
  const homeDir = options?.homeDir ?? os.homedir();
  const workspaceRoot = options?.workspaceRoot ?? resolveDefaultWorkspaceRoot();
  const exists = options?.existsSyncFn ?? existsSync;
  const read = options?.readFileSyncFn ?? readFileSync;

  const candidates = [
    ...ALWAYS_DISABLED_MCP_SERVERS,
    ...readMcpServerNames(
      path.join(homeDir, ".copilot", "mcp-config.json"),
      exists,
      read,
    ),
    ...readMcpServerNames(path.join(workspaceRoot, ".mcp.json"), exists, read),
  ];

  const seen = new Set<string>();
  const result: string[] = [];
  for (const name of candidates) {
    const trimmed = name.trim();
    if (!trimmed || seen.has(trimmed)) {
      continue;
    }
    seen.add(trimmed);
    result.push(trimmed);
  }
  return result;
}

export function buildCopilotArgs(
  options: CopilotTaskOptions,
  disabledMcpServers: readonly string[],
): string[] {
  const task = options.task.trim();
  if (!task) {
    throw new Error("task must not be empty");
  }

  const mode: CopilotMode = options.mode ?? "readonly";
  const customInstructions =
    options.customInstructions ?? (mode === "edit");

  const args: string[] = [
    "-p",
    task,
    "--output-format",
    "json",
    "--stream",
    "off",
    "--no-color",
    "--no-ask-user",
    "--no-auto-update",
    "--no-eager-powershell-resolution",
    "--disable-builtin-mcps",
  ];

  for (const serverName of disabledMcpServers) {
    args.push("--disable-mcp-server", serverName);
  }

  if (!customInstructions) {
    args.push("--no-custom-instructions");
  }

  if (options.model?.trim()) {
    args.push("--model", options.model.trim());
  }

  if (options.agent?.trim()) {
    args.push("--agent", options.agent.trim());
  }

  if (options.reasoningEffort) {
    args.push("--reasoning-effort", options.reasoningEffort);
  }

  if (options.resume?.trim()) {
    args.push("--resume", options.resume.trim());
  }

  if (mode === "readonly") {
    if (options.noTools) {
      args.push("--available-tools", "");
    } else {
      args.push("--available-tools", ...READONLY_TOOLS);
      for (const tool of READONLY_TOOLS) {
        args.push("--allow-tool", tool);
      }
    }
    for (const denied of READONLY_DENIED_TOOLS) {
      args.push("--deny-tool", denied);
    }
  } else {
    args.push("--allow-all-tools");
    for (const denied of EDIT_DENIED_TOOLS) {
      args.push("--deny-tool", denied);
    }
  }

  return args;
}

export function redactCopilotOutput(
  value: string,
  secrets: readonly string[] = [],
): string {
  let result = value;
  for (const secret of secrets) {
    if (secret && secret.length >= 6) {
      result = result.replaceAll(secret, "[redacted]");
    }
  }
  return result;
}

function collectDefaultSecrets(env: NodeJS.ProcessEnv): string[] {
  const keys = [
    "GITHUB_TOKEN",
    "GH_TOKEN",
    "COPILOT_GITHUB_TOKEN",
    "NINE_ROUTER_API_KEY",
    "CLINE_API_KEY",
    "STRIPE_SECRET_KEY",
    "STRIPE_WEBHOOK_SECRET",
    "SUPABASE_SERVICE_ROLE_KEY",
    "RESEND_API_KEY",
  ];
  const secrets: string[] = [];
  for (const key of keys) {
    const val = env[key]?.trim();
    if (val) {
      secrets.push(val);
    }
  }
  return secrets;
}

interface ParsedJsonEvent {
  type?: unknown;
  sessionId?: unknown;
  exitCode?: unknown;
  usage?: Record<string, unknown>;
  data?: Record<string, unknown>;
  message?: unknown;
}

export interface ParsedCopilotJsonl {
  text: string;
  sessionId?: string;
  copilotVersion?: string;
  model?: string;
  exitCode?: number | null;
  usage?: CopilotUsageSummary;
  error?: string;
}

function extractStderrError(stderr: string): string | undefined {
  const lines = stderr
    .split(/\r?\n/u)
    .map((line) => line.trim())
    .filter(Boolean);
  const executionLine = lines.find((line) =>
    line.startsWith("Execution failed:"),
  );
  if (executionLine) {
    return executionLine;
  }
  return lines.find((line) => !line.startsWith("Warning:"));
}

export function parseCopilotJsonlOutput(
  stdout: string,
  stderr = "",
): ParsedCopilotJsonl {
  let sessionId: string | undefined;
  let copilotVersion: string | undefined;
  let model: string | undefined;
  let exitCode: number | null | undefined;
  let usage: CopilotUsageSummary | undefined;
  let error: string | undefined;
  let finalAnswerContent: string | undefined;
  let lastAssistantContent: string | undefined;
  const deltaParts: string[] = [];

  for (const rawLine of stdout.split(/\r?\n/u)) {
    const line = rawLine.trim();
    if (!line || !line.startsWith("{")) {
      continue;
    }
    let event: ParsedJsonEvent;
    try {
      event = JSON.parse(line) as ParsedJsonEvent;
    } catch {
      continue;
    }

    const type = typeof event.type === "string" ? event.type : "";
    const data =
      event.data && typeof event.data === "object" ? event.data : undefined;

    if (type === "session.start" && data) {
      if (typeof data.sessionId === "string" && data.sessionId.trim()) {
        sessionId = data.sessionId;
      }
      if (
        typeof data.copilotVersion === "string" &&
        data.copilotVersion.trim()
      ) {
        copilotVersion = data.copilotVersion;
      }
    } else if (type === "assistant.message" && data) {
      if (typeof data.model === "string" && data.model.trim()) {
        model = data.model;
      }
      const content =
        typeof data.content === "string" ? data.content.trim() : "";
      if (content) {
        lastAssistantContent = content;
        if (data.phase === "final_answer") {
          finalAnswerContent = content;
        }
      }
    } else if (type === "assistant.message_delta" && data) {
      const delta =
        typeof data.deltaContent === "string"
          ? data.deltaContent
          : typeof data.content === "string"
            ? data.content
            : "";
      if (delta) {
        deltaParts.push(delta);
      }
    } else if (type === "session.error") {
      const msg =
        (data && typeof data.message === "string" && data.message.trim()) ||
        (typeof event.message === "string" && event.message.trim()) ||
        "Copilot session error";
      error = msg;
    } else if (type === "result") {
      if (typeof event.sessionId === "string" && event.sessionId.trim()) {
        sessionId = event.sessionId;
      }
      if (typeof event.exitCode === "number" || event.exitCode === null) {
        exitCode = event.exitCode;
      }
      if (event.usage && typeof event.usage === "object") {
        const rawUsage = event.usage;
        const parsedUsage: CopilotUsageSummary = {};
        if (typeof rawUsage.premiumRequests === "number") {
          parsedUsage.premiumRequests = rawUsage.premiumRequests;
        }
        if (typeof rawUsage.totalApiDurationMs === "number") {
          parsedUsage.totalApiDurationMs = rawUsage.totalApiDurationMs;
        }
        if (typeof rawUsage.sessionDurationMs === "number") {
          parsedUsage.sessionDurationMs = rawUsage.sessionDurationMs;
        }
        if (rawUsage.codeChanges && typeof rawUsage.codeChanges === "object") {
          const cc = rawUsage.codeChanges as Record<string, unknown>;
          parsedUsage.codeChanges = {
            ...(typeof cc.linesAdded === "number"
              ? { linesAdded: cc.linesAdded }
              : {}),
            ...(typeof cc.linesRemoved === "number"
              ? { linesRemoved: cc.linesRemoved }
              : {}),
            ...(Array.isArray(cc.filesModified)
              ? {
                  filesModified: cc.filesModified.filter(
                    (f): f is string => typeof f === "string",
                  ),
                }
              : {}),
          };
        }
        usage = parsedUsage;
      }
    }
  }

  const text = (
    finalAnswerContent ??
    lastAssistantContent ??
    deltaParts.join("")
  ).trim();

  if (!error && (!text || (typeof exitCode === "number" && exitCode !== 0))) {
    error = extractStderrError(stderr);
  }

  return {
    text,
    ...(sessionId ? { sessionId } : {}),
    ...(copilotVersion ? { copilotVersion } : {}),
    ...(model ? { model } : {}),
    ...(exitCode !== undefined ? { exitCode } : {}),
    ...(usage ? { usage } : {}),
    ...(error ? { error } : {}),
  };
}

export function runCopilotTask(
  options: CopilotTaskOptions,
  deps: CopilotWorkerDependencies = {},
): Promise<CopilotTaskResult> {
  const mode: CopilotMode = options.mode ?? "readonly";
  const env = deps.env ?? process.env;
  const workspaceRoot = deps.workspaceRoot ?? resolveDefaultWorkspaceRoot();
  const cwd = options.cwd?.trim() || workspaceRoot;
  const binary =
    deps.binary ??
    resolveCopilotBinary({
      env,
      homeDir: deps.homeDir,
      existsSyncFn: deps.existsSyncFn,
    });
  const disabledMcpServers =
    deps.disabledMcpServers ??
    collectDisabledMcpServerNames({
      homeDir: deps.homeDir,
      workspaceRoot,
      existsSyncFn: deps.existsSyncFn,
      readFileSyncFn: deps.readFileSyncFn,
    });
  const args = buildCopilotArgs(options, disabledMcpServers);
  const timeoutMs = clampTimeoutMs(options.timeoutMs, mode);
  const secrets = [...collectDefaultSecrets(env), ...(deps.secrets ?? [])];
  const redact = (value: string) => redactCopilotOutput(value, secrets);
  const spawnFn: CopilotSpawnFn = deps.spawnFn ?? spawn;

  return new Promise<CopilotTaskResult>((resolve) => {
    let stdout = "";
    let stderr = "";
    let settled = false;
    let timedOut = false;

    const finish = (result: CopilotTaskResult) => {
      if (settled) {
        return;
      }
      settled = true;
      clearTimeout(timer);
      resolve(result);
    };

    let child: ChildProcess;
    try {
      child = spawnFn(binary, args, {
        cwd,
        stdio: ["ignore", "pipe", "pipe"],
        windowsHide: true,
      });
    } catch (err) {
      const msg = redact(
        err instanceof Error ? err.message : "Failed to spawn Copilot CLI",
      );
      finish({
        status: "failed",
        text: `Copilot CLI failed to start: ${msg}`,
        error: msg,
      });
      return;
    }

    const timer = setTimeout(() => {
      timedOut = true;
      try {
        child.kill();
      } catch {
        // Process already exited.
      }
      const msg = `Copilot CLI timed out after ${timeoutMs}ms`;
      finish({
        status: "aborted",
        text: msg,
        error: msg,
      });
    }, timeoutMs);

    child.stdout?.on("data", (chunk: Buffer | string) => {
      stdout += chunk.toString();
    });

    child.stderr?.on("data", (chunk: Buffer | string) => {
      stderr += chunk.toString();
    });

    child.on("error", (err: Error) => {
      const msg = redact(err.message || "Copilot CLI process error");
      finish({
        status: "failed",
        text: `Copilot CLI error: ${msg}`,
        error: msg,
      });
    });

    child.on("close", (code: number | null) => {
      if (timedOut) {
        return;
      }
      const parsed = parseCopilotJsonlOutput(stdout, stderr);
      const effectiveExit = parsed.exitCode ?? code;
      const safeText = redact(parsed.text);
      const safeError = parsed.error ? redact(parsed.error) : undefined;
      const succeeded = effectiveExit === 0 && !safeError;

      if (succeeded) {
        finish({
          status: "completed",
          text: safeText || "(empty response from Copilot)",
          ...(parsed.sessionId ? { sessionId: parsed.sessionId } : {}),
          ...(parsed.copilotVersion
            ? { copilotVersion: parsed.copilotVersion }
            : {}),
          ...(parsed.model ? { model: parsed.model } : {}),
          exitCode: effectiveExit,
          ...(parsed.usage ? { usage: parsed.usage } : {}),
        });
        return;
      }

      const fallbackError =
        safeError ??
        redact(extractStderrError(stderr) ?? `Copilot CLI exited with code ${effectiveExit}`);
      finish({
        status: "failed",
        text: safeText || fallbackError,
        ...(parsed.sessionId ? { sessionId: parsed.sessionId } : {}),
        ...(parsed.copilotVersion
          ? { copilotVersion: parsed.copilotVersion }
          : {}),
        ...(parsed.model ? { model: parsed.model } : {}),
        exitCode: effectiveExit,
        ...(parsed.usage ? { usage: parsed.usage } : {}),
        error: fallbackError,
      });
    });
  });
}

function readCopilotVersion(
  binary: string,
  spawnFn: CopilotSpawnFn,
): Promise<string | undefined> {
  return new Promise((resolve) => {
    let output = "";
    let settled = false;
    const finish = (value?: string) => {
      if (settled) {
        return;
      }
      settled = true;
      clearTimeout(timer);
      resolve(value);
    };

    let child: ChildProcess;
    try {
      child = spawnFn(binary, ["--version"], {
        stdio: ["ignore", "pipe", "pipe"],
        windowsHide: true,
      });
    } catch {
      finish(undefined);
      return;
    }

    const timer = setTimeout(() => {
      try {
        child.kill();
      } catch {
        // ignore
      }
      finish(undefined);
    }, 5_000);

    child.stdout?.on("data", (chunk: Buffer | string) => {
      output += chunk.toString();
    });
    child.on("error", () => finish(undefined));
    child.on("close", (code) => {
      if (code !== 0) {
        finish(undefined);
        return;
      }
      const firstLine = output
        .split(/\r?\n/u)
        .map((line) => line.trim())
        .find(Boolean);
      finish(firstLine);
    });
  });
}

function deduplicateOptions(items: CopilotOptionItem[]): CopilotOptionItem[] {
  const seen = new Set<string>();
  const out: CopilotOptionItem[] = [];
  for (const item of items) {
    const key = `${item.value}::${item.name}`;
    if (seen.has(key)) {
      continue;
    }
    seen.add(key);
    out.push(item);
  }
  return out;
}

export async function getCopilotStatus(
  deps: CopilotWorkerDependencies = {},
): Promise<CopilotStatusResult> {
  const env = deps.env ?? process.env;
  const workspaceRoot = deps.workspaceRoot ?? resolveDefaultWorkspaceRoot();
  const binary =
    deps.binary ??
    resolveCopilotBinary({
      env,
      homeDir: deps.homeDir,
      existsSyncFn: deps.existsSyncFn,
    });
  const disabledMcpServers =
    deps.disabledMcpServers ??
    collectDisabledMcpServerNames({
      homeDir: deps.homeDir,
      workspaceRoot,
      existsSyncFn: deps.existsSyncFn,
      readFileSyncFn: deps.readFileSyncFn,
    });
  const spawnFn: CopilotSpawnFn = deps.spawnFn ?? spawn;

  const version = await readCopilotVersion(binary, spawnFn);
  if (!version) {
    return {
      available: false,
      binary,
      models: [],
      agents: [],
      error: "GitHub Copilot CLI not available or failed to report version",
    };
  }

  const acpArgs = [
    "--acp",
    "--disable-builtin-mcps",
    "--no-auto-update",
    "--no-eager-powershell-resolution",
  ];
  for (const serverName of disabledMcpServers) {
    acpArgs.push("--disable-mcp-server", serverName);
  }

  const acpResult = await new Promise<{
    models: CopilotOptionItem[];
    agents: CopilotOptionItem[];
    error?: string;
  }>((resolve) => {
    let buffer = "";
    let settled = false;
    let stderr = "";

    const finish = (result: {
      models: CopilotOptionItem[];
      agents: CopilotOptionItem[];
      error?: string;
    }) => {
      if (settled) {
        return;
      }
      settled = true;
      clearTimeout(timer);
      try {
        child.kill();
      } catch {
        // ignore
      }
      resolve(result);
    };

    let child: ChildProcess;
    try {
      child = spawnFn(binary, acpArgs, {
        cwd: workspaceRoot,
        stdio: ["pipe", "pipe", "pipe"],
        windowsHide: true,
      });
    } catch (err) {
      finish({
        models: [],
        agents: [],
        error: err instanceof Error ? err.message : "Failed to start ACP probe",
      });
      return;
    }

    const timer = setTimeout(() => {
      finish({
        models: [],
        agents: [],
        error:
          extractStderrError(stderr) ?? "Timed out waiting for Copilot ACP status",
      });
    }, DEFAULT_STATUS_TIMEOUT_MS);

    child.stderr?.on("data", (chunk: Buffer | string) => {
      stderr += chunk.toString();
    });

    child.on("error", (err: Error) => {
      finish({ models: [], agents: [], error: err.message });
    });

    child.on("close", () => {
      if (!settled) {
        finish({
          models: [],
          agents: [],
          error:
            extractStderrError(stderr) ?? "Copilot ACP exited before responding",
        });
      }
    });

    child.stdout?.on("data", (chunk: Buffer | string) => {
      buffer += chunk.toString();
      const lines = buffer.split(/\r?\n/u);
      buffer = lines.pop() ?? "";
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed.startsWith("{")) {
          continue;
        }
        let msg: {
          id?: number;
          result?: {
            configOptions?: Array<{
              id?: string;
              options?: Array<{
                value?: unknown;
                name?: unknown;
                description?: unknown;
              }>;
            }>;
          };
          error?: { message?: string };
        };
        try {
          msg = JSON.parse(trimmed) as typeof msg;
        } catch {
          continue;
        }

        if (msg.error?.message) {
          finish({ models: [], agents: [], error: msg.error.message });
          return;
        }

        if (msg.id === 1) {
          child.stdin?.write(
            `${JSON.stringify({
              jsonrpc: "2.0",
              id: 2,
              method: "session/new",
              params: { cwd: workspaceRoot, mcpServers: [] },
            })}\n`,
          );
        } else if (msg.id === 2) {
          const configOptions = msg.result?.configOptions ?? [];
          const modelOpt = configOptions.find((item) => item.id === "model");
          const agentOpt = configOptions.find((item) => item.id === "agent");
          const toItems = (
            raw?: Array<{
              value?: unknown;
              name?: unknown;
              description?: unknown;
            }>,
          ): CopilotOptionItem[] =>
            deduplicateOptions(
              (raw ?? [])
                .filter(
                  (entry) =>
                    typeof entry.value === "string" &&
                    typeof entry.name === "string",
                )
                .map((entry) => ({
                  value: entry.value as string,
                  name: entry.name as string,
                  ...(typeof entry.description === "string" &&
                  entry.description.trim()
                    ? { description: entry.description }
                    : {}),
                })),
            );
          finish({
            models: toItems(modelOpt?.options),
            agents: toItems(agentOpt?.options),
          });
        }
      }
    });

    child.stdin?.write(
      `${JSON.stringify({
        jsonrpc: "2.0",
        id: 1,
        method: "initialize",
        params: { protocolVersion: 1, clientCapabilities: {} },
      })}\n`,
    );
  });

  return {
    available: true,
    binary,
    version,
    models: acpResult.models,
    agents: acpResult.agents,
    ...(acpResult.error ? { error: acpResult.error } : {}),
  };
}

interface ParsedCliArgs {
  status: boolean;
  json: boolean;
  mode: CopilotMode;
  model?: string;
  agent?: string;
  resume?: string;
  reasoningEffort?: CopilotReasoningEffort;
  noTools: boolean;
  timeoutMs?: number;
  task: string;
}

const VALID_REASONING_EFFORTS = new Set<CopilotReasoningEffort>([
  "none",
  "minimal",
  "low",
  "medium",
  "high",
  "xhigh",
  "max",
]);

function parseCliArgs(argv: string[]): ParsedCliArgs {
  const result: ParsedCliArgs = {
    status: false,
    json: false,
    mode: "readonly",
    noTools: false,
    task: "",
  };
  const positional: string[] = [];

  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (token === "--status") {
      result.status = true;
    } else if (token === "--json") {
      result.json = true;
    } else if (token === "--no-tools") {
      result.noTools = true;
    } else if (token === "--mode") {
      const next = argv[++i];
      if (next === "readonly" || next === "edit") {
        result.mode = next;
      } else {
        throw new Error(`Invalid --mode value: ${next ?? "(missing)"}`);
      }
    } else if (token === "--model") {
      result.model = argv[++i];
    } else if (token === "--agent") {
      result.agent = argv[++i];
    } else if (token === "--resume") {
      result.resume = argv[++i];
    } else if (token === "--reasoning-effort") {
      const next = argv[++i] as CopilotReasoningEffort | undefined;
      if (next && VALID_REASONING_EFFORTS.has(next)) {
        result.reasoningEffort = next;
      } else {
        throw new Error(
          `Invalid --reasoning-effort value: ${next ?? "(missing)"}`,
        );
      }
    } else if (token === "--timeout-ms") {
      const next = Number(argv[++i]);
      if (Number.isFinite(next)) {
        result.timeoutMs = next;
      }
    } else if (token === "--task") {
      result.task = argv[++i] ?? "";
    } else if (token === "--") {
      positional.push(...argv.slice(i + 1));
      break;
    } else {
      positional.push(token);
    }
  }

  if (!result.task && positional.length > 0) {
    result.task = positional.join(" ");
  }

  return result;
}

async function main(): Promise<void> {
  const cli = parseCliArgs(process.argv.slice(2));

  if (cli.status) {
    const status = await getCopilotStatus();
    if (cli.json) {
      process.stdout.write(`${JSON.stringify(status, null, 2)}\n`);
    } else if (status.available) {
      process.stdout.write(
        `GitHub Copilot CLI: ${status.version}\nBinary: ${status.binary}\nModels: ${status.models.map((m) => m.value).join(", ") || "(default)"}\nAgents: ${status.agents.map((a) => a.name).join(", ") || "(default)"}\n`,
      );
      if (status.error) {
        process.stderr.write(`Warning: ${status.error}\n`);
      }
    } else {
      process.stderr.write(`${status.error ?? "Copilot CLI unavailable"}\n`);
      process.exitCode = 1;
    }
    return;
  }

  if (!cli.task.trim()) {
    process.stderr.write(
      'Usage: tsx tools/copilot-worker.ts [--status] [--mode readonly|edit] [--model <m>] [--agent <a>] [--resume <id>] [--no-tools] [--json] --task "<prompt>"\n',
    );
    process.exitCode = 1;
    return;
  }

  const res = await runCopilotTask({
    task: cli.task,
    mode: cli.mode,
    ...(cli.model ? { model: cli.model } : {}),
    ...(cli.agent ? { agent: cli.agent } : {}),
    ...(cli.resume ? { resume: cli.resume } : {}),
    ...(cli.reasoningEffort ? { reasoningEffort: cli.reasoningEffort } : {}),
    noTools: cli.noTools,
    ...(cli.timeoutMs !== undefined ? { timeoutMs: cli.timeoutMs } : {}),
  });

  if (cli.json) {
    process.stdout.write(`${JSON.stringify(res, null, 2)}\n`);
  } else {
    process.stdout.write(`${res.text}\n`);
  }

  if (res.status !== "completed") {
    process.exitCode = 1;
  }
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
      `${error instanceof Error ? error.message : String(error)}\n`,
    );
    process.exitCode = 1;
  });
}
