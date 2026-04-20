import { AutomationAction, SimulationResult, WorkflowNodeData } from "../types/workflow";
import { Node, Edge } from "reactflow";

const MOCK_AUTOMATIONS: AutomationAction[] = [
  { id: "send_email", label: "Send Email", params: ["to", "subject", "body"] },
  { id: "generate_doc", label: "Generate Document", params: ["template", "recipient"] },
  { id: "slack_notify", label: "Slack Notification", params: ["channel", "message"] },
  { id: "update_hris", label: "Update HRIS System", params: ["employeeId", "field", "value"] },
];

export const mockApi = {
  getAutomations: async (): Promise<AutomationAction[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(MOCK_AUTOMATIONS), 500);
    });
  },

  simulateWorkflow: async (nodes: Node<WorkflowNodeData>[], edges: Edge[]): Promise<SimulationResult> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const logs: string[] = ["Starting workflow simulation..."];
        const steps: SimulationResult["steps"] = [];
        
        // Find start node
        const startNode = nodes.find(n => n.data.type === 'start');
        
        if (!startNode) {
          resolve({
            status: 'failure',
            logs: [...logs, "Error: No Start Node found."],
            steps: []
          });
          return;
        }

        // Basic traversal (BFS)
        const visited = new Set<string>();
        const queue: string[] = [startNode.id];
        
        while (queue.length > 0) {
          const nodeId = queue.shift()!;
          if (visited.has(nodeId)) continue;
          visited.add(nodeId);
          
          const node = nodes.find(n => n.id === nodeId);
          if (!node) continue;
          
          steps.push({
            nodeId: node.id,
            nodeLabel: node.data.label,
            status: 'completed',
            message: `Successfully executed ${node.data.type} step.`
          });
          
          logs.push(`Step: ${node.data.label} (${node.data.type}) executed.`);
          
          const nextEdges = edges.filter(e => e.source === nodeId);
          nextEdges.forEach(e => queue.push(e.target));
        }
        
        const hasEnd = nodes.some(n => n.data.type === 'end' && visited.has(n.id));
        
        if (!hasEnd) {
          logs.push("Warning: Workflow did not reach an End Node.");
        } else {
          logs.push("Workflow completed successfully.");
        }

        resolve({
          status: hasEnd ? 'success' : 'failure',
          logs,
          steps
        });
      }, 1500);
    });
  }
};
