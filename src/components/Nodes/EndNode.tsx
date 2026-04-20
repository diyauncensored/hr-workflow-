import React from 'react';
import { Square } from 'lucide-react';
import BaseNode from './BaseNode';
import { EndNodeData } from '../../types/workflow';

const EndNode = ({ data, selected }: { data: EndNodeData; selected: boolean }) => {
  return (
    <BaseNode 
      label={data.label || 'End'} 
      type="end" 
      icon={<Square size={14} fill="black" />} 
      selected={selected}
    >
      <div className="text-gray-600 text-xs italic">{data.endMessage || 'Done'}</div>
    </BaseNode>
  );
};

export default EndNode;
