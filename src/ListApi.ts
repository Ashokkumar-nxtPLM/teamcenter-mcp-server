import { spawn } from "child_process";

const server = spawn("node", ["dist/index.js"], {
  stdio: ["pipe", "pipe", "pipe"],
});

// Print stdout (MCP responses)
server.stdout.on("data", (data) => {
  console.log("\n📩 SERVER RESPONSE:\n", data.toString());
});

// Print errors (VERY IMPORTANT)
server.stderr.on("data", (data) => {
  console.error("\n❌ SERVER ERROR:\n", data.toString());
});

// -----------------------------
// MCP REQUEST: tools/list
// -----------------------------
const listToolsRequest = {
  jsonrpc: "2.0",
  id: 1,
  method: "tools/list",
  params: {},
};

// Send request after server starts
setTimeout(() => {
  console.log("\n➡️ Sending tools/list request...\n");

  server.stdin.write(JSON.stringify(listToolsRequest) + "\n");
}, 1000);