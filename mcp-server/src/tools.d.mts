import type { McpServer } from "@modelcontextprotocol/server";
import type { Library } from "./types.js";

export declare const SERVE_VERSION: string;
export declare function createServer(): McpServer;
export declare function createServerFactory(library?: Library): () => McpServer;
