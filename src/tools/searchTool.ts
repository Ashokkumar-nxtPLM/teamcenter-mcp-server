import { searchObjects } from "../services/teamcenterApi";
import { ObjectSearchSchema } from "../schemas/objectSearchSchema";

export async function executeSearchTool(args: unknown) {
  const validated = ObjectSearchSchema.parse(args);

  return await searchObjects(validated);
}