"use client";

import React, { useState, useCallback } from 'react';
import { 
  Node, 
  Edge, 
  Connection, 
  addEdge, 
  applyNodeChanges, 
  applyEdgeChanges, 
  NodeChange, 
  EdgeChange 
} from 'reactflow';
import Sidebar from '../components/Sidebar/Sidebar';
import WorkflowCanvas from '../components/Canvas/WorkflowCanvas';
import PropertiesPanel from '../components/PropertiesPanel/PropertiesPanel';
import Simulator from '../components/Simulator/Simulator';
import { WorkflowNodeData } from '../types/workflow';
import { Layout } from 'lucide-react';

const initialNodes: Node<WorkflowNodeData>[] = [
  {
    id: 'start-node',
    type: 'start',
    data: { label: 'Onboarding Start', type: 'start' },
    position: { x: 250, y: 50 },
  },
];

export default function Home() {
  const [nodes, setNodes] = useState<Node<WorkflowNodeData>[]>(initialNodes);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [selectedNode, setSelectedNode] = useState<Node<WorkflowNodeData> | null>(null);

  const onNodesChange = useCallback(
    (changes: NodeChange[]) => setNodes((nds) => applyNodeChanges(changes, nds)),
    []
  );

  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) => setEdges((eds) => applyEdgeChanges(changes, eds)),
    []
  );

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    []
  );

  const onNodeClick = (_: React.MouseEvent, node: Node) => {
    setSelectedNode(node as Node<WorkflowNodeData>);
  };

  const onPaneClick = () => {
    setSelectedNode(null);
  };

  const updateNodeData = (id: string, newData: Partial<WorkflowNodeData>) => {
    setNodes((nds): Node<WorkflowNodeData>[] =>
      nds.map((node) => {
        if (node.id === id) {
          return {
            ...node,
            data: { ...node.data, ...newData, type: node.data.type } as WorkflowNodeData,
          };
        }
        return node;
      })
    );
    
    if (selectedNode?.id === id) {
      setSelectedNode(prev => prev ? { ...prev, data: { ...prev.data, ...newData, type: prev.data.type } as WorkflowNodeData } : null);
    }
  };

  const deleteNode = (id: string) => {
    setNodes((nds) => nds.filter((node) => node.id !== id));
    setEdges((eds) => eds.filter((edge) => edge.source !== id && edge.target !== id));
    setSelectedNode(null);
  };

  return (
    <div className="flex flex-col h-screen bg-white text-black overflow-hidden">
      {/* Header */}
      <header className="h-12 bg-white border-b-2 border-black px-6 flex items-center justify-between shadow-none z-10">
        <div className="flex items-center gap-2">
          <div className="bg-black p-1 text-white">
            <Layout size={18} />
          </div>
          <h1 className="text-sm font-bold uppercase tracking-wide">Workflow Designer</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-xs text-gray-600 font-bold uppercase tracking-wide bg-white px-2 py-1 border-2 border-black">
            v0.1.0
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        
        <main className="flex-1 flex flex-row overflow-hidden relative">
          <WorkflowCanvas
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={onNodeClick}
            onPaneClick={onPaneClick}
            setNodes={setNodes}
          />
          
          <PropertiesPanel
            selectedNode={selectedNode}
            onUpdate={updateNodeData}
            onDelete={deleteNode}
            onClose={() => setSelectedNode(null)}
          />
        </main>
      </div>

      <Simulator nodes={nodes} edges={edges} />
    </div>
  );
}
