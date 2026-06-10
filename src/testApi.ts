import { searchObjects } from "./services/teamcenterApi";
import { executeSearchTool } from "./tools/searchTool";
import dotenv from "dotenv";
dotenv.config();
console.log(process.env.TEAMCENTER_API_URL);
// -----------------------------
// 1. LIST TOOLS (manual simulation)
// -----------------------------
function listTools() {
  console.log("\n===== TEST 1: LIST TOOLS =====");

  const tools = [
    {
      name: "search_objects",
      description: "Search Teamcenter objects",
    },
    {
      name: "initiate_workflow",
      description: "Search Teamcenter objects and initiate workflow",
    },
  ];

  console.log(JSON.stringify({ tools }, null, 2));
}

// -----------------------------
// 2. DIRECT API TEST
// -----------------------------
async function testDirectApi() {
  console.log("\n===== TEST 2: DIRECT TEAMCENTER API =====");

  try {
    const response = await searchObjects({
      ItemID: "",
      ObjectName: "TraceReport_Complete",
      OwningUser: "",
      OwningGroup: "",
      ObjectType: "Excel Template Revision",
    });

    console.log(JSON.stringify(response, null, 2));
  } catch (err: any) {
    console.error("Direct API failed:", err.message);
  }
}

// -----------------------------
// 3. MCP TOOL TEST
// -----------------------------
async function testMcpTool() {
  console.log("\n===== TEST 3: MCP TOOL (search_objects) =====");

  try {
    const result = await executeSearchTool({
      ItemID: "",
      ObjectName: "TraceReport_Complete",
      OwningUser: "",
      OwningGroup: "",
      ObjectType: "Excel Template Revision",
    });

    console.log(JSON.stringify(result, null, 2));
  } catch (err: any) {
    console.error("MCP Tool failed:", err.message);
  }
}

// -----------------------------
// RUN ALL TESTS
// -----------------------------
async function runTests() {
  listTools();
  await testDirectApi();
  await testMcpTool();
}

runTests();