import React from 'react';
import { UserCheck } from 'lucide-react';
import BaseNode from './BaseNode';
import { ApprovalNodeData } from '../../types/workflow';

const ApprovalNode = ({ data, selected }: { data: ApprovalNodeData; selected: boolean }) => {
  return (
    <BaseNode 
      label={data.label || 'Approval'} 
      type="approval" 
      icon={<UserCheck size={14} />} 
      selected={selected}
    >
      <div className="text-xs font-medium">{data.approverRole || 'Any'}</div>
      {data.autoApproveThreshold ? (
        <div className="text-gray-600 text-[10px] mt-0.5">Threshold: {data.autoApproveThreshold}</div>
      ) : null}
    </BaseNode>
  );
};

export default ApprovalNode;
