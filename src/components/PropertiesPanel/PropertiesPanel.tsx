import React, { useEffect, useState } from 'react';
import { Node } from 'reactflow';
import { WorkflowNodeData, AutomationAction } from '../../types/workflow';
import { mockApi } from '../../api/mockApi';
import { X, Save, Trash2 } from 'lucide-react';

interface PropertiesPanelProps {
  selectedNode: Node<WorkflowNodeData> | null;
  onUpdate: (id: string, data: Partial<WorkflowNodeData>) => void;
  onDelete: (id: string) => void;
  onClose: () => void;
}

const PropertiesPanel: React.FC<PropertiesPanelProps> = ({ selectedNode, onUpdate, onDelete, onClose }) => {
  const [automations, setAutomations] = useState<AutomationAction[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchAutomations = async () => {
      setLoading(true);
      const data = await mockApi.getAutomations();
      setAutomations(data);
      setLoading(false);
    };
    fetchAutomations();
  }, []);

  if (!selectedNode) return null;

  const data = selectedNode.data;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    onUpdate(selectedNode.id, { ...data, [name]: value });
  };

  const handleAutomationChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const actionId = e.target.value;
    onUpdate(selectedNode.id, { ...data, actionId, parameters: {} } as any);
  };

  const renderForm = () => {
    switch (data.type) {
      case 'start':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Node Title</label>
              <input
                type="text"
                name="label"
                value={data.label}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          </div>
        );
      case 'task':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Node Title</label>
              <input
                type="text"
                name="label"
                value={data.label}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-black uppercase mb-1 tracking-wide">Description</label>
              <textarea
                name="description"
                value={(data as any).description || ''}
                onChange={handleChange}
                rows={3}
                className="w-full px-2 py-1.5 border-2 border-black focus:outline-none focus:bg-gray-50 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-black uppercase mb-1 tracking-wide">Assignee</label>
              <input
                type="text"
                name="assignee"
                value={(data as any).assignee || ''}
                onChange={handleChange}
                className="w-full px-2 py-1.5 border-2 border-black focus:outline-none focus:bg-gray-50 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-black uppercase mb-1 tracking-wide">Due Date</label>
              <input
                type="date"
                name="dueDate"
                value={(data as any).dueDate || ''}
                onChange={handleChange}
                className="w-full px-2 py-1.5 border-2 border-black focus:outline-none focus:bg-gray-50 text-xs"
              />
            </div>
          </div>
        );
      case 'approval':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Node Title</label>
              <input
                type="text"
                name="label"
                value={data.label}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-black uppercase mb-1 tracking-wide">Approver</label>
              <select
                name="approverRole"
                value={(data as any).approverRole || ''}
                onChange={handleChange}
                className="w-full px-2 py-1.5 border-2 border-black focus:outline-none focus:bg-gray-50 text-xs"
              >
                <option value="">Select Role</option>
                <option value="Manager">Manager</option>
                <option value="HRBP">HRBP</option>
                <option value="Director">Director</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-black uppercase mb-1 tracking-wide">Threshold</label>
              <input
                type="number"
                name="autoApproveThreshold"
                value={(data as any).autoApproveThreshold || 0}
                onChange={handleChange}
                className="w-full px-2 py-1.5 border-2 border-black focus:outline-none focus:bg-gray-50 text-xs"
              />
            </div>
          </div>
        );
      case 'automation':
        const selectedAction = automations.find(a => a.id === (data as any).actionId);
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Node Title</label>
              <input
                type="text"
                name="label"
                value={data.label}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-black uppercase mb-1 tracking-wide">Action</label>
              <select
                name="actionId"
                value={(data as any).actionId || ''}
                onChange={handleAutomationChange}
                className="w-full px-2 py-1.5 border-2 border-black focus:outline-none focus:bg-gray-50 text-xs"
              >
                <option value="">Select Automation</option>
                {automations.map(a => (
                  <option key={a.id} value={a.id}>{a.label}</option>
                ))}
              </select>
            </div>
            {selectedAction && (
              <div className="mt-2 p-2 bg-gray-50 border-2 border-black">
                <h4 className="text-[9px] font-bold text-black uppercase mb-2 tracking-wide">Parameters</h4>
                {selectedAction.params.map(param => (
                  <div key={param} className="mb-1.5">
                    <label className="block text-[9px] font-bold text-black uppercase mb-0.5 tracking-wide">{param}</label>
                    <input
                      type="text"
                      placeholder={`${param}`}
                      className="w-full px-1.5 py-1 text-xs border-2 border-black focus:outline-none focus:bg-gray-50"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      case 'end':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Node Title</label>
              <input
                type="text"
                name="label"
                value={data.label}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-black uppercase mb-1 tracking-wide">Message</label>
              <textarea
                name="endMessage"
                value={(data as any).endMessage || ''}
                onChange={handleChange}
                className="w-full px-2 py-1.5 border-2 border-black focus:outline-none focus:bg-gray-50 text-xs"
              />
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-72 bg-white border-l-2 border-black shadow-none flex flex-col h-full animate-in slide-in-from-right duration-300">
      <div className="p-3 border-b-2 border-black flex items-center justify-between bg-white">
        <div>
          <h3 className="text-xs font-bold text-black uppercase tracking-wide">Edit {data.type}</h3>
          <p className="text-[9px] text-gray-600 font-mono mt-0.5">{selectedNode.id.slice(0, 12)}</p>
        </div>
        <button onClick={onClose} className="p-1 hover:bg-black hover:text-white transition-colors">
          <X size={16} className="text-black" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-3">
        {renderForm()}
      </div>

      <div className="p-3 border-t-2 border-black bg-white space-y-2">
        <button 
          onClick={onClose}
          className="w-full flex items-center justify-center gap-2 bg-black hover:bg-gray-800 text-white py-2 px-3 text-xs font-bold uppercase tracking-wide transition-colors"
        >
          <Save size={14} /> Save
        </button>
        <button 
          onClick={() => onDelete(selectedNode.id)}
          className="w-full flex items-center justify-center gap-2 bg-white hover:bg-gray-100 text-black border-2 border-black py-2 px-3 text-xs font-bold uppercase tracking-wide transition-colors"
        >
          <Trash2 size={14} /> Delete
        </button>
      </div>
    </div>
  );
};

export default PropertiesPanel;
