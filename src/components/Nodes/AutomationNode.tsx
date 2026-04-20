import React from 'react';
import { Cpu } from 'lucide-react';
import BaseNode from './BaseNode';
import { AutomationNodeData } from '../../types/workflow';

const AutomationNode = ({ data, selected }: { data: AutomationNodeData; selected: boolean }) => {
  return (
    <BaseNode 
      label={data.label || 'Automation'} 
      type="automation" 
      icon={<Cpu size={14} />} 
      selected={selected}
    >
      <div className="font-medium text-xs">{data.actionId || 'Select...'}</div>
      <div className="text-gray-600 text-[10px] mt-0.5">System task</div>
    </BaseNode>
  );
};

export default AutomationNode;
