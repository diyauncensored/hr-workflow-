export type NodeType = 'start' | 'task' | 'approval' | 'automation' | 'end';

export interface BaseNodeData {
  label: string;
  type: NodeType;
}

export interface StartNodeData extends BaseNodeData {
  type: 'start';
  metadata?: Record<string, string>;
}

export interface TaskNodeData extends BaseNodeData {
  type: 'task';
  description?: string;
  assignee?: string;
  dueDate?: string;
  customFields?: Record<string, string>;
}

export interface ApprovalNodeData extends BaseNodeData {
  type: 'approval';
  approverRole: 'Manager' | 'HRBP' | 'Director' | string;
  autoApproveThreshold?: number;
}

export interface AutomationNodeData extends BaseNodeData {
  type: 'automation';
  actionId: string;
  parameters: Record<string, any>;
}

export interface EndNodeData extends BaseNodeData {
  type: 'end';
  endMessage?: string;
  showSummary?: boolean;
}

export type WorkflowNodeData = 
  | StartNodeData 
  | TaskNodeData 
  | ApprovalNodeData 
  | AutomationNodeData 
  | EndNodeData;

export interface AutomationAction {
  id: string;
  label: string;
  params: string[];
}

export interface SimulationResult {
  status: 'success' | 'failure';
  logs: string[];
  steps: {
    nodeId: string;
    nodeLabel: string;
    status: 'completed' | 'pending' | 'failed';
    message: string;
  }[];
}
