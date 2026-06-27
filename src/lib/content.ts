import diagnosis from "@/data/diagnosis.json";
import tools from "@/data/tools.json";
import type {
  AiTool,
  DiagnosisFlow,
  ToolId
} from "@/types/content";

export const aiTools = tools as AiTool[];
export const diagnosisFlow = diagnosis as DiagnosisFlow;

export const toolMap = new Map<ToolId, AiTool>(aiTools.map((tool) => [tool.id, tool]));

export function getTool(id: ToolId) {
  const tool = toolMap.get(id);

  if (!tool) {
    throw new Error(`Unknown AI tool: ${id}`);
  }

  return tool;
}
