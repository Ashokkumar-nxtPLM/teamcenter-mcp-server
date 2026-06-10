import { Server } from "@modelcontextprotocol/sdk/server/index.js";

import {
  ListToolsRequestSchema,
  CallToolRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";

import { executeSearchTool } from "./tools/searchTool.js";
import { executeWorkflowTool } from "./tools/workflowTool.js";

const server = new Server(
  {
    name: "teamcenter-mcp-server",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
  name: "search_objects",
  description: "Search Teamcenter business objects such as Items, Item Revisions using attributes like Item ID, Object Name, Object Type, Owning User, or Owning Group. Returns matching Teamcenter object details.",
  inputSchema: {
    type: "object",
    properties: {
      ItemID: {
        type: "string",
      },
      ObjectName: {
        type: "string",
      },
      OwningUser: {
        type: "string",
      },
      OwningGroup: {
        type: "string",
      },
      ObjectType: {
        type: "string",
      },
    },
  },
},
      {
  name: "initiate_workflow",
  description: "Search Teamcenter business objects and initiate a workflow process on the matching object. Use this tool when a workflow, approval, release, or process action needs to be started for a Teamcenter object.",
  inputSchema: {
    type: "object",
    properties: {
      ItemID: {
        type: "string",
      },
      ObjectName: {
        type: "string",
      },
      OwningUser: {
        type: "string",
      },
      OwningGroup: {
        type: "string",
      },
      ObjectType: {
        type: "string",
      },
    },
  },
},
    ],
  };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const toolName = request.params.name;
  const args = request.params.arguments;

  if (toolName === "search_objects") {
    const result = await executeSearchTool(args);

    return {
      content: [
        {
          type: "text",
          json: result,
        },
      ],
    };
  }

  if (toolName === "initiate_workflow") {
    const result = await executeWorkflowTool(args);

    return {
      content: [
        {
          type: "text",
          json: result,
        },
      ],
    };
  }

  throw new Error("Unknown tool");
});