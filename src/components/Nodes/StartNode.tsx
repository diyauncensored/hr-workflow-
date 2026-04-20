import React from 'react';
import { Play } from 'lucide-react';
import BaseNode from './BaseNode';
import { StartNodeData } from '../../types/workflow';

const StartNode = ({ data, selected }: { data: StartNodeData; selected: boolean }) => {
  return (
    <BaseNode 
      label={data.label || 'Start'} 
      type="start" 
      icon={<Play size={14} />} 
      selected={selected}
    >
      <div className="italic text-gray-600">Entry point</div>
    </BaseNode>
  );
};

export default StartNode;
