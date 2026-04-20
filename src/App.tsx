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
import Sidebar from './components/Sidebar/Sidebar';
import WorkflowCanvas from './components/Canvas/WorkflowCanvas';
import PropertiesPanel from './components/PropertiesPanel/PropertiesPanel';
import Simulator from './components/Simulator/Simulator';
import { WorkflowNodeData } from './types/workflow';
import { Layout } from 'lucide-react';

const initialNodes: Node<WorkflowNodeData>[] = [
  {
    id: 'start-node',
    type: 'start',
    data: { label: 'Onboarding Start', type: 'start' },
    position: { x: 250, y: 50 },
  },
];

const App: React.FC = () => {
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
    
    // Update selected node state as well if it's the one being edited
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
    <div className="flex flex-col h-screen bg-gray-100 text-gray-900 overflow-hidden">
      {/* Header */}
      <header className="h-14 bg-white border-b border-gray-200 px-6 flex items-center justify-between shadow-sm z-10">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-1.5 rounded-lg text-white">
            <Layout size={20} />
          </div>
          <h1 className="text-lg font-bold tracking-tight">HR Workflow Designer</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-xs text-gray-400 font-medium bg-gray-100 px-3 py-1 rounded-full border border-gray-200">
            v0.1.0 Prototype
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
};

export default App;
