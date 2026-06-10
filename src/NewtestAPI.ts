import { ObjectSearchSchema } from "./schemas/objectSearchSchema.js";
import { executeSearchTool } from "./tools/searchTool.js";

const args = {
  ItemID: "*1*"
 
};

async function test() {
  const validatedArgs = ObjectSearchSchema.parse(args);

  const result = await executeSearchTool(validatedArgs);

  const mcpResponse = {
    content: [],
    structuredContent: {
      data: result,
    },
  };

  console.log(JSON.stringify(mcpResponse, null, 2));
}

test();