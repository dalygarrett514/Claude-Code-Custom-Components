# FlowChart Component Usage Guide

## Overview
The FlowChart component is a Retool custom component that renders interactive flowcharts with configurable nodes, connections, and values.

## Component Properties

### nodes (string)
JSON string containing an array of node objects. Each node has the following structure:
```json
{
  "id": "unique_identifier",
  "label": "Node Label",
  "value": "Node Value",
  "x": 100,
  "y": 50,
  "type": "start|process|decision|end"
}
```

### connections (string)
JSON string containing an array of connection objects:
```json
{
  "from": "source_node_id",
  "to": "target_node_id",
  "label": "Connection Label (optional)"
}
```

### width (number)
Width of the flowchart container in pixels. Default: 400

### height (number)
Height of the flowchart container in pixels. Default: 500

## Node Types

- **start/end**: Rounded pill-shaped nodes with blue styling
- **process**: Rectangular nodes with purple styling
- **decision**: Diamond-shaped nodes (rotated squares) with orange styling

## Example Configuration

### Nodes JSON:
```json
[
  { "id": "start", "label": "Start", "value": "", "x": 100, "y": 50, "type": "start" },
  { "id": "process1", "label": "Process Data", "value": "Step 1", "x": 100, "y": 150, "type": "process" },
  { "id": "decision", "label": "Valid?", "value": "Check Data", "x": 100, "y": 250, "type": "decision" },
  { "id": "process2", "label": "Save", "value": "Step 2", "x": 250, "y": 150, "type": "process" },
  { "id": "end", "label": "End", "value": "", "x": 250, "y": 350, "type": "end" }
]
```

### Connections JSON:
```json
[
  { "from": "start", "to": "process1" },
  { "from": "process1", "to": "decision" },
  { "from": "decision", "to": "process2", "label": "Yes" },
  { "from": "decision", "to": "end", "label": "No" },
  { "from": "process2", "to": "end" }
]
```

## Features

- Responsive node positioning with absolute coordinates
- Automatic SVG arrow connections between nodes
- Different visual styles for different node types
- Optional labels on connections
- Configurable container dimensions
- Error handling for malformed JSON inputs