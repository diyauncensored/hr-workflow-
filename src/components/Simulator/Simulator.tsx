import React, { useState } from 'react';
import { Node, Edge } from 'reactflow';
import { WorkflowNodeData, SimulationResult } from '../../types/workflow';
import { mockApi } from '../../api/mockApi';
import { Play, Loader2, CheckCircle2, XCircle, Clock } from 'lucide-react';

interface SimulatorProps {
  nodes: Node<WorkflowNodeData>[];
  edges: Edge[];
}

const Simulator: React.FC<SimulatorProps> = ({ nodes, edges }) => {
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleSimulate = async () => {
    setLoading(true);
    setResult(null);
    const res = await mockApi.simulateWorkflow(nodes, edges);
    setResult(res);
    setLoading(false);
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 bg-black hover:bg-gray-800 text-white px-4 py-2 border-2 border-black flex items-center gap-2 font-bold text-sm uppercase tracking-wide transition-all hover:scale-105 z-50"
      >
        <Play size={16} fill="currentColor" /> Test
      </button>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[100] p-4">
      <div className="bg-white border-2 border-black w-full max-w-2xl max-h-[80vh] flex flex-col overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="p-4 border-b-2 border-black flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold text-black uppercase tracking-wide">Workflow Test</h2>
            <p className="text-xs text-gray-600 mt-1">Execute your workflow</p>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="text-black hover:bg-black hover:text-white p-1 transition-colors"
          >
            <XCircle size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 bg-white">
          {!result && !loading && (
            <div className="text-center py-8">
              <div className="bg-white text-black w-12 h-12 border-2 border-black flex items-center justify-center mx-auto mb-4">
                <Clock size={24} />
              </div>
              <h3 className="text-sm font-bold text-black uppercase tracking-wide">Ready</h3>
              <p className="text-xs text-gray-600 mt-1 max-w-sm mx-auto">
                Traverse graph from Start Node.
              </p>
              <button 
                onClick={handleSimulate}
                className="mt-4 bg-black hover:bg-gray-800 text-white px-6 py-2 font-bold text-xs uppercase tracking-wide transition-colors"
              >
                Run
              </button>
            </div>
          )}

          {loading && (
            <div className="flex flex-col items-center justify-center py-8">
              <Loader2 size={32} className="text-black animate-spin mb-3" />
              <h3 className="text-sm font-bold text-black uppercase tracking-wide">Running...</h3>
              <p className="text-xs text-gray-600">Processing workflow</p>
            </div>
          )}

          {result && (
            <div className="space-y-4">
              <div className={`p-3 border-2 border-black flex items-center gap-2 ${result.status === 'success' ? 'bg-white' : 'bg-white'}`}>
                {result.status === 'success' ? <CheckCircle2 size={20} /> : <XCircle size={20} />}
                <div>
                  <h4 className="font-bold text-sm">Workflow {result.status === 'success' ? 'Passed' : 'Failed'}</h4>
                  <p className="text-xs text-gray-600">{result.status === 'success' ? 'All nodes executed.' : 'Errors detected.'}</p>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-black uppercase mb-2 tracking-wide">Log</h4>
                <div className="bg-black text-white p-2 font-mono text-xs space-y-0.5 max-h-40 overflow-y-auto border-2 border-black">
                  {result.logs.map((log, i) => (
                    <div key={i}><span className="text-gray-400 mr-2">[{i+1}]</span> {log}</div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-black uppercase mb-2 tracking-wide">Timeline</h4>
                <div className="space-y-2">
                  {result.steps.map((step, i) => (
                    <div key={step.nodeId} className="flex gap-2 text-xs">
                      <div className="flex flex-col items-center">
                        <div className={`w-5 h-5 border-2 border-black flex items-center justify-center text-[9px] font-bold ${step.status === 'completed' ? 'bg-black text-white' : 'bg-white text-black'}`}>
                          {i + 1}
                        </div>
                        {i < result.steps.length - 1 && <div className="w-0.5 h-4 bg-black my-0.5"></div>}
                      </div>
                      <div className="pb-1">
                        <div className="text-xs font-bold text-black">{step.nodeLabel}</div>
                        <div className="text-xs text-gray-600">{step.message}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="p-3 border-t-2 border-black flex justify-end gap-2 bg-white">
          <button 
            onClick={() => setIsOpen(false)}
            className="px-4 py-2 text-black hover:bg-gray-100 border-2 border-black font-bold text-xs uppercase tracking-wide transition-colors"
          >
            Close
          </button>
          {result && (
             <button 
              onClick={handleSimulate}
              className="px-4 py-2 bg-black text-white hover:bg-gray-800 border-2 border-black font-bold text-xs uppercase tracking-wide transition-colors"
            >
              Restart
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Simulator;
