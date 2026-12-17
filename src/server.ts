#!/usr/bin/env node
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { buildServer } from "./mcp.js";

console.log = console.error; // stdout is the MCP channel
await buildServer().connect(new StdioServerTransport());
