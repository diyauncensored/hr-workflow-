import React from 'react';
import { Play, ClipboardList, UserCheck, Cpu, Square } from 'lucide-react';
import { NodeType } from '../../types/workflow';

const NODE_TYPES: { type: NodeType; label: string; icon: React.ReactNode; color: string }[] = [
  { type: 'start', label: 'Start Node', icon: <Play size={16} />, color: 'bg-green-600' },
  { type: 'task', label: 'Task Node', icon: <ClipboardList size={16} />, color: 'bg-blue-600' },
  { type: 'approval', label: 'Approval Node', icon: <UserCheck size={16} />, color: 'bg-amber-500' },
  { type: 'automation', label: 'Automated Step', icon: <Cpu size={16} />, color: 'bg-purple-600' },
  { type: 'end', label: 'End Node', icon: <Square size={16} />, color: 'bg-red-600' },
];

const Sidebar = () => {
  const onDragStart = (event: React.DragEvent, nodeType: NodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside className="w-56 bg-white border-r border-black p-4 overflow-y-auto h-full">
      <h2 className="text-sm font-bold text-black mb-4 uppercase tracking-wide">Nodes</h2>
      <p className="text-xs text-gray-600 mb-6 leading-relaxed">Drag nodes to canvas</p>
      
      <div className="space-y-2">
        {NODE_TYPES.map((node) => (
          <div
            key={node.type}
            className="flex items-center gap-2 p-2 cursor-grab active:cursor-grabbing border border-black hover:bg-black hover:text-white transition-colors"
            onDragStart={(event) => onDragStart(event, node.type)}
            draggable
          >
            <div className="p-1 text-black">
              {node.icon}
            </div>
            <span className="text-xs font-medium">{node.label}</span>
          </div>
        ))}
      </div>

      <div className="mt-8 pt-4 border-t border-black">
        <h3 className="text-xs font-bold text-black mb-2 uppercase tracking-wide">Tips</h3>
        <ul className="text-xs text-gray-700 space-y-1 list-disc pl-4">
          <li>Connect nodes</li>
          <li>Edit via panel</li>
          <li>One Start Node</li>
          <li>Test workflow</li>
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;
