import { useState, useCallback, useEffect } from 'react'
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  MarkerType,
} from 'reactflow'
import 'reactflow/dist/style.css'
import NodeModal from './NodeModal'
import { getSkillTree } from '../../api'

const getNodeStyle = (status) => {
  switch (status) {
    case 'mastered':
      return { background: '#22c55e', color: 'white', border: '2px solid #22c55e' }
    case 'unlocked':
      return { background: '#6366f1', color: 'white', border: '2px solid #6366f1' }
    case 'locked':
    default:
      return { background: '#334155', color: '#94a3b8', border: '2px solid #475569' }
  }
}

const defaultNodes = [
  { id: '1', type: 'default', position: { x: 250, y: 0 }, data: { label: 'HTML Basics', status: 'mastered', mastery: 95 }, style: { background: '#22c55e', color: 'white', border: '2px solid #22c55e' } },
  { id: '2', type: 'default', position: { x: 100, y: 100 }, data: { label: 'CSS Fundamentals', status: 'mastered', mastery: 88 }, style: { background: '#22c55e', color: 'white', border: '2px solid #22c55e' } },
  { id: '3', type: 'default', position: { x: 400, y: 100 }, data: { label: 'JavaScript Basics', status: 'mastered', mastery: 92 }, style: { background: '#22c55e', color: 'white', border: '2px solid #22c55e' } },
  { id: '4', type: 'default', position: { x: 100, y: 200 }, data: { label: 'Flexbox & Grid', status: 'mastered', mastery: 85 }, style: { background: '#22c55e', color: 'white', border: '2px solid #22c55e' } },
  { id: '5', type: 'default', position: { x: 400, y: 200 }, data: { label: 'DOM Manipulation', status: 'unlocked', mastery: 0 }, style: { background: '#6366f1', color: 'white', border: '2px solid #6366f1' } },
  { id: '6', type: 'default', position: { x: 250, y: 300 }, data: { label: 'React Basics', status: 'unlocked', mastery: 0 }, style: { background: '#6366f1', color: 'white', border: '2px solid #6366f1' } },
  { id: '7', type: 'default', position: { x: 100, y: 400 }, data: { label: 'State Management', status: 'locked', mastery: 0 }, style: { background: '#334155', color: '#94a3b8', border: '2px solid #475569' } },
  { id: '8', type: 'default', position: { x: 400, y: 400 }, data: { label: 'React Hooks', status: 'locked', mastery: 0 }, style: { background: '#334155', color: '#94a3b8', border: '2px solid #475569' } },
  { id: '9', type: 'default', position: { x: 250, y: 500 }, data: { label: 'Advanced React', status: 'locked', mastery: 0 }, style: { background: '#334155', color: '#94a3b8', border: '2px solid #475569' } },
  { id: '10', type: 'default', position: { x: 550, y: 300 }, data: { label: 'Node.js', status: 'locked', mastery: 0 }, style: { background: '#334155', color: '#94a3b8', border: '2px solid #475569' } },
  { id: '11', type: 'default', position: { x: 550, y: 400 }, data: { label: 'Express', status: 'locked', mastery: 0 }, style: { background: '#334155', color: '#94a3b8', border: '2px solid #475569' } },
]

const defaultEdges = [
  { id: 'e1-2', source: '1', target: '2', animated: false },
  { id: 'e1-3', source: '1', target: '3', animated: false },
  { id: 'e2-4', source: '2', target: '4', animated: false },
  { id: 'e3-5', source: '3', target: '5', animated: true },
  { id: 'e4-6', source: '4', target: '6', animated: true },
  { id: 'e5-6', source: '5', target: '6', animated: true },
  { id: 'e6-7', source: '6', target: '7', animated: false, style: { stroke: '#475569' } },
  { id: 'e6-8', source: '6', target: '8', animated: false, style: { stroke: '#475569' } },
  { id: 'e7-9', source: '7', target: '9', animated: false, style: { stroke: '#475569' } },
  { id: 'e8-9', source: '8', target: '9', animated: false, style: { stroke: '#475569' } },
  { id: 'e3-10', source: '3', target: '10', animated: false, style: { stroke: '#475569' } },
  { id: 'e10-11', source: '10', target: '11', animated: false, style: { stroke: '#475569' } },
]

export default function SkillTree() {
  const [nodes, setNodes, onNodesChange] = useNodesState(defaultNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(defaultEdges)
  const [selectedNode, setSelectedNode] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getSkillTree()
      .then(data => {
        if (data && data.nodes) {
          const mappedNodes = data.nodes.map(node => ({
            id: String(node.id),
            type: 'default',
            position: { x: node.position_x || node.positionX || 0, y: node.position_y || node.positionY || 0 },
            data: {
              label: node.label,
              status: node.status,
              mastery: node.mastery,
              category: node.category,
              description: node.description,
            },
            style: getNodeStyle(node.status),
          }))
          setNodes(mappedNodes)
        }
        if (data && data.edges) {
          const mappedEdges = data.edges.map(edge => ({
            id: `e${edge.source}-${edge.target}`,
            source: String(edge.source),
            target: String(edge.target),
            animated: edge.animated,
            style: edge.animated ? {} : { stroke: '#475569' },
          }))
          setEdges(mappedEdges)
        }
      })
      .catch(() => {
        // fallback to default data
      })
      .finally(() => setLoading(false))
  }, [setNodes, setEdges])

  const onNodeClick = useCallback((event, node) => {
    setSelectedNode(node)
  }, [])

  const onPaneClick = useCallback(() => {
    setSelectedNode(null)
  }, [])

  if (loading) {
    return <div className="text-slate-400 text-sm p-4">Loading skill tree...</div>
  }

  return (
    <div className="h-[600px] relative">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        fitView
        attributionPosition="bottom-right"
      >
        <Background color="#334155" gap={16} />
        <Controls className="bg-eduverse-surface border-eduverse-border" />
        <MiniMap
          nodeStrokeWidth={3}
          zoomable
          pannable
          className="bg-eduverse-surface border-eduverse-border rounded-lg"
        />
      </ReactFlow>

      {selectedNode && (
        <NodeModal node={selectedNode} onClose={() => setSelectedNode(null)} />
      )}

      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-eduverse-surface/90 backdrop-blur border border-eduverse-border rounded-lg p-3 space-y-2">
        <div className="text-xs font-semibold text-slate-300 mb-2">Legend</div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-green-500" />
          <span className="text-xs text-slate-400">Mastered</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-eduverse-primary animate-pulse" />
          <span className="text-xs text-slate-400">Unlocked / Active</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-slate-700 border border-slate-600" />
          <span className="text-xs text-slate-400">Locked</span>
        </div>
      </div>
    </div>
  )
}

