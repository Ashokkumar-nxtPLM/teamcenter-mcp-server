import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";

import { executeSearchTool } from "./tools/searchTool.js";
import { executeWorkflowTool } from "./tools/workflowTool.js";

import { ObjectSearchSchema } from "./schemas/objectSearchSchema.js";

const server = new McpServer({
  name: "teamcenter-mcp-server",
  version: "1.0.0",
});

server.registerTool(
  "search_objects",
  {
    description:
      "Search Teamcenter business objects such as Items, Item Revisions using attributes like Item ID, Object Name, Object Type, Owning User, or Owning Group. Returns matching Teamcenter object details.",
    inputSchema: ObjectSearchSchema,
  },
  async (args) => {
    const result = await executeSearchTool(args);

    return {
      content: [],
      structuredContent: {
        data: result,
      },
    };
  }
);
console.log("Registered: search_objects");

server.registerTool(
  "initiate_workflow",
  {
    description:
      "Search Teamcenter business objects and initiate a workflow release process on the matching object. Use this tool when a workflow, approval, release, or process action needs to be started for a Teamcenter object.",
    inputSchema: ObjectSearchSchema,
  },
  async (args) => {
    const result = await executeWorkflowTool(args);

    return {
      content: [],
      structuredContent: {
        data: result,
      },
    };
  }
);
console.log("Registered: initiate_workflow");
console.log("Teamcenter MCP Server started");
export default server;