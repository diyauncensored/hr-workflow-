import React from 'react';
import { ClipboardList } from 'lucide-react';
import BaseNode from './BaseNode';
import { TaskNodeData } from '../../types/workflow';

const TaskNode = ({ data, selected }: { data: TaskNodeData; selected: boolean }) => {
  return (
    <BaseNode 
      label={data.label || 'Task'} 
      type="task" 
      icon={<ClipboardList size={14} />} 
      selected={selected}
    >
      <div className="space-y-0.5">
        <div className="font-medium truncate text-xs">{data.assignee || 'Unassigned'}</div>
        <div className="text-gray-600 line-clamp-2 text-xs">{data.description || '—'}</div>
      </div>
    </BaseNode>
  );
};

export default TaskNode;
