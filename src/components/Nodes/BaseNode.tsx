import React, { ReactNode } from 'react';
import { Handle, Position } from 'reactflow';
import { clsx } from 'clsx';

interface BaseNodeProps {
  label: string;
  icon?: ReactNode;
  children?: ReactNode;
  selected?: boolean;
  type: string;
  headerColor?: string;
}

const BaseNode: React.FC<BaseNodeProps> = ({ label, icon, children, selected, type, headerColor = 'bg-blue-500' }) => {
  return (
    <div className={clsx(
      "min-w-[160px] bg-white border-2 border-black overflow-hidden",
      selected ? "bg-black text-white scale-105 transition-all" : "bg-white text-black"
    )}>
      <div className={clsx("px-2 py-1.5 font-bold text-xs uppercase tracking-wide flex items-center gap-2 border-b border-black")}>
        {icon}
        <div className="flex-1 truncate">{label}</div>
        <div className="text-[8px]">{type}</div>
      </div>
      
      <div className="p-2 bg-white text-black text-xs leading-tight">
        {children}
      </div>

      {type !== 'start' && (
        <Handle
          type="target"
          position={Position.Top}
          className="w-2 h-2 bg-black border-2 border-white"
        />
      )}
      
      {type !== 'end' && (
        <Handle
          type="source"
          position={Position.Bottom}
          className="w-2 h-2 bg-black border-2 border-white"
        />
      )}
    </div>
  );
};

export default BaseNode;
