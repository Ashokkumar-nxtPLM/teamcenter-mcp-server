import { initiateWorkflow } from "../services/teamcenterApi";
import { ObjectSearchSchema } from "../schemas/objectSearchSchema";

export async function executeWorkflowTool(args: unknown) {
  const validated = ObjectSearchSchema.parse(args);

  return await initiateWorkflow(validated);
}