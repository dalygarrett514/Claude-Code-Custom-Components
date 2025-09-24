import React, { useMemo } from 'react'
import { type FC } from 'react'
import ReactFlow, {
  Node,
  Edge,
  Background,
  Controls,
  MiniMap,
  MarkerType,
  Position
} from 'reactflow'
import 'reactflow/dist/style.css'

import { Retool } from '@tryretool/custom-component-support'

interface FlowChartNode {
  id: string
  label: string
  value: string | number
  x: number
  y: number
  type?: 'start' | 'process' | 'decision' | 'end'
}

interface FlowChartConnection {
  from: string
  to: string
  label?: string
}

interface FlowChartData {
  nodes: FlowChartNode[]
  connections: FlowChartConnection[]
}

const defaultData: FlowChartData = {
  nodes: [
    { id: 'start', label: 'Start', value: 'Begin Process', x: 300, y: 50, type: 'start' },
    {
      id: 'input',
      label: 'Input',
      value: 'Collect Data',
      x: 300,
      y: 180,
      type: 'process'
    },
    {
      id: 'validate',
      label: 'Validate',
      value: 'Check Input',
      x: 300,
      y: 310,
      type: 'decision'
    },
    {
      id: 'process_a',
      label: 'Process A',
      value: 'Path A Logic',
      x: 120,
      y: 440,
      type: 'process'
    },
    {
      id: 'process_b',
      label: 'Process B',
      value: 'Path B Logic',
      x: 480,
      y: 440,
      type: 'process'
    },
    {
      id: 'check_result',
      label: 'Check Result',
      value: 'Success?',
      x: 120,
      y: 570,
      type: 'decision'
    },
    {
      id: 'retry',
      label: 'Retry',
      value: 'Try Again',
      x: 120,
      y: 700,
      type: 'process'
    },
    {
      id: 'finalize',
      label: 'Finalize',
      value: 'Complete Task',
      x: 300,
      y: 700,
      type: 'process'
    },
    { id: 'end', label: 'End', value: 'Process Complete', x: 300, y: 830, type: 'end' }
  ],
  connections: [
    { from: 'start', to: 'input' },
    { from: 'input', to: 'validate' },
    { from: 'validate', to: 'process_a', label: 'Invalid' },
    { from: 'validate', to: 'process_b', label: 'Valid' },
    { from: 'process_a', to: 'check_result' },
    { from: 'process_b', to: 'finalize' },
    { from: 'check_result', to: 'retry', label: 'Fail' },
    { from: 'check_result', to: 'finalize', label: 'Success' },
    { from: 'finalize', to: 'end' }
  ]
}

export const FlowChart: FC = () => {
  const [nodesData, _setNodesData] = Retool.useStateString({
    name: 'nodes',
    initialValue: '[{"id":"start","label":"Start","value":"Begin Process","x":300,"y":50,"type":"start"},{"id":"input","label":"Input","value":"Collect Data","x":300,"y":180,"type":"process"},{"id":"validate","label":"Validate","value":"Check Input","x":300,"y":310,"type":"decision"},{"id":"process_a","label":"Process A","value":"Path A Logic","x":120,"y":440,"type":"process"},{"id":"process_b","label":"Process B","value":"Path B Logic","x":480,"y":440,"type":"process"},{"id":"check_result","label":"Check Result","value":"Success?","x":120,"y":570,"type":"decision"},{"id":"retry","label":"Retry","value":"Try Again","x":120,"y":700,"type":"process"},{"id":"finalize","label":"Finalize","value":"Complete Task","x":300,"y":700,"type":"process"},{"id":"end","label":"End","value":"Process Complete","x":300,"y":830,"type":"end"}]'
  })

  const [connectionsData, _setConnectionsData] = Retool.useStateString({
    name: 'connections',
    initialValue: '[{"from":"start","to":"input"},{"from":"input","to":"validate"},{"from":"validate","to":"process_a","label":"Invalid"},{"from":"validate","to":"process_b","label":"Valid"},{"from":"process_a","to":"check_result"},{"from":"process_b","to":"finalize"},{"from":"check_result","to":"retry","label":"Fail"},{"from":"check_result","to":"finalize","label":"Success"},{"from":"finalize","to":"end"}]'
  })

  const [width, _setWidth] = Retool.useStateNumber({
    name: 'width',
    initialValue: 600
  })

  const [height, _setHeight] = Retool.useStateNumber({
    name: 'height',
    initialValue: 900
  })

  const chartData = useMemo(() => {
    try {
      const nodes = JSON.parse(nodesData) as FlowChartNode[]
      const connections = JSON.parse(connectionsData) as FlowChartConnection[]
      return { nodes, connections }
    } catch {
      return defaultData
    }
  }, [nodesData, connectionsData])

  const reactFlowNodes: Node[] = useMemo(() => {
    return chartData.nodes.map((node) => ({
      id: node.id,
      type: 'default',
      position: { x: node.x, y: node.y },
      data: {
        label: (
          <div style={{
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '4px'
          }}>
            <div style={{
              fontSize: '16px',
              marginBottom: '2px',
              opacity: 0.8
            }}>
              {getNodeIcon(node.type)}
            </div>
            <div style={{
              fontWeight: theme.typography.fontWeight.label,
              fontSize: theme.typography.fontSize.label,
              color: getNodeTextColor(node.type),
              marginBottom: '2px',
              lineHeight: '1.2'
            }}>
              {node.label}
            </div>
            {node.value && (
              <div style={{
                fontSize: theme.typography.fontSize.value,
                color: getNodeTextColor(node.type),
                opacity: 0.8,
                fontWeight: theme.typography.fontWeight.value,
                lineHeight: '1.3',
                maxWidth: '100px',
                overflow: 'hidden',
                textOverflow: 'ellipsis'
              }}>
                {node.value}
              </div>
            )}
          </div>
        )
      },
      style: {
        background: getNodeBackground(node.type),
        border: `2px solid ${getNodeBorderColor(node.type)}`,
        borderRadius: getNodeBorderRadius(node.type),
        padding: '16px 20px',
        minWidth: '120px',
        minHeight: '60px',
        fontFamily: theme.typography.fontFamily,
        boxShadow: theme.shadows.default,
        cursor: 'pointer',
        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      },
      sourcePosition: Position.Bottom,
      targetPosition: Position.Top
    }))
  }, [chartData.nodes])

  const reactFlowEdges: Edge[] = useMemo(() => {
    return chartData.connections.map((connection, index) => ({
      id: `edge-${index}`,
      source: connection.from,
      target: connection.to,
      label: connection.label,
      markerEnd: {
        type: MarkerType.Arrow
      },
      style: {
        stroke: '#666',
        strokeWidth: 2
      }
    }))
  }, [chartData.connections])

  return (
    <div style={{ width: `${width}px`, height: `${height}px` }}>
      <ReactFlow
        nodes={reactFlowNodes}
        edges={reactFlowEdges}
        fitView
        attributionPosition="bottom-left"
      >
        <Background />
        <Controls />
        <MiniMap />
      </ReactFlow>
    </div>
  )
}

const theme = {
  colors: {
    start: {
      gradient: 'linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)',
      border: '#1976d2',
      text: '#0d47a1'
    },
    process: {
      gradient: 'linear-gradient(135deg, #f3e5f5 0%, #e1bee7 100%)',
      border: '#7b1fa2',
      text: '#4a148c'
    },
    decision: {
      gradient: 'linear-gradient(135deg, #fff3e0 0%, #ffe0b2 100%)',
      border: '#f57c00',
      text: '#e65100'
    },
    end: {
      gradient: 'linear-gradient(135deg, #e8f5e8 0%, #c8e6c9 100%)',
      border: '#4caf50',
      text: '#1b5e20'
    }
  },
  shadows: {
    default: '0 4px 12px rgba(0,0,0,0.1)',
    hover: '0 8px 24px rgba(0,0,0,0.15)',
    active: '0 2px 8px rgba(0,0,0,0.2)'
  },
  typography: {
    fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontSize: {
      label: '14px',
      value: '12px'
    },
    fontWeight: {
      label: '600',
      value: '400'
    }
  }
}

const getNodeBackground = (type?: string) => {
  switch (type) {
    case 'start':
      return theme.colors.start.gradient
    case 'end':
      return theme.colors.end.gradient
    case 'decision':
      return theme.colors.decision.gradient
    case 'process':
    default:
      return theme.colors.process.gradient
  }
}

const getNodeBorderColor = (type?: string) => {
  switch (type) {
    case 'start':
      return theme.colors.start.border
    case 'end':
      return theme.colors.end.border
    case 'decision':
      return theme.colors.decision.border
    case 'process':
    default:
      return theme.colors.process.border
  }
}

const getNodeTextColor = (type?: string) => {
  switch (type) {
    case 'start':
      return theme.colors.start.text
    case 'end':
      return theme.colors.end.text
    case 'decision':
      return theme.colors.decision.text
    case 'process':
    default:
      return theme.colors.process.text
  }
}

const getNodeBorderRadius = (type?: string) => {
  switch (type) {
    case 'start':
    case 'end':
      return '24px'
    case 'decision':
      return '8px'
    case 'process':
    default:
      return '12px'
  }
}

const getNodeIcon = (type?: string) => {
  switch (type) {
    case 'start':
      return '▶'
    case 'end':
      return '⏹'
    case 'decision':
      return '❓'
    case 'process':
    default:
      return '⚙'
  }
}

export const SpotifyPlayer: FC = () => {
  const [songUrl, setSongUrl] = Retool.useStateString({
    name: 'songUrl',
    initialValue: 'https://open.spotify.com/track/2gdTkM0hL9KQipAx6aUT6L?si=c87abd2434c34ef0'
  })

  const [width, _setWidth] = Retool.useStateNumber({
    name: 'width',
    initialValue: 320
  })

  const [height, _setHeight] = Retool.useStateNumber({
    name: 'height',
    initialValue: 400
  })

  const [isLoading, setIsLoading] = React.useState(true)
  const [hasError, setHasError] = React.useState(false)

  const getEmbedUrl = (url: string): string => {
    try {
      // Extract track ID from Spotify URL
      const match = url.match(/track\/([a-zA-Z0-9]+)/)
      if (match && match[1]) {
        const trackId = match[1]
        return `https://open.spotify.com/embed/track/${trackId}?utm_source=generator&theme=0`
      }
      return ''
    } catch {
      return ''
    }
  }

  const embedUrl = getEmbedUrl(songUrl)

  React.useEffect(() => {
    setIsLoading(true)
    setHasError(false)

    if (embedUrl) {
      const timer = setTimeout(() => {
        setIsLoading(false)
      }, 1000)
      return () => clearTimeout(timer)
    } else {
      setIsLoading(false)
      setHasError(true)
    }
  }, [embedUrl])

  const LoadingSkeleton = () => (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)',
        backgroundSize: '200% 100%',
        animation: 'loading 1.5s infinite',
        borderRadius: '12px',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '12px',
          color: '#666',
          fontFamily: theme.typography.fontFamily
        }}
      >
        <div style={{ fontSize: '24px' }}>🎵</div>
        <div style={{ fontSize: '14px', fontWeight: '500' }}>Loading Spotify player...</div>
      </div>
      <style>
        {`
          @keyframes loading {
            0% { background-position: 200% 0; }
            100% { background-position: -200% 0; }
          }
        `}
      </style>
    </div>
  )

  const ErrorState = () => (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%)',
        borderRadius: '12px',
        border: '2px solid #fecaca',
        padding: '24px',
        fontFamily: theme.typography.fontFamily,
        textAlign: 'center',
        gap: '16px'
      }}
    >
      <div style={{ fontSize: '32px', opacity: 0.7 }}>🎵</div>
      <div style={{
        fontSize: '16px',
        fontWeight: '600',
        color: '#dc2626',
        marginBottom: '4px'
      }}>
        Invalid Spotify URL
      </div>
      <div style={{
        fontSize: '14px',
        color: '#7f1d1d',
        lineHeight: '1.4',
        maxWidth: '200px'
      }}>
        Please provide a valid Spotify track URL in the format:
      </div>
      <div style={{
        fontSize: '12px',
        color: '#991b1b',
        backgroundColor: '#fef2f2',
        padding: '8px 12px',
        borderRadius: '6px',
        border: '1px solid #fecaca',
        fontFamily: 'monospace',
        wordBreak: 'break-all'
      }}>
        https://open.spotify.com/track/...
      </div>
    </div>
  )

  const containerStyle = {
    width: `${width}px`,
    height: `${height}px`,
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    transition: 'box-shadow 0.2s ease',
    position: 'relative' as const
  }

  if (!embedUrl || hasError) {
    return <div style={containerStyle}><ErrorState /></div>
  }

  return (
    <div style={containerStyle}>
      {isLoading && (
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 10
        }}>
          <LoadingSkeleton />
        </div>
      )}
      <iframe
        src={embedUrl}
        width="100%"
        height="100%"
        frameBorder="0"
        allowTransparency={true}
        allow="encrypted-media"
        onLoad={() => {
          setIsLoading(false)
          setHasError(false)
        }}
        onError={() => {
          setIsLoading(false)
          setHasError(true)
        }}
        style={{
          borderRadius: '12px',
          border: 'none',
          opacity: isLoading ? 0 : 1,
          transition: 'opacity 0.3s ease'
        }}
      />
    </div>
  )
}
