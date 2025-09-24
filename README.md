# Claude Code Custom Component Collection

A React TypeScript library for building custom components in Retool applications. This collection includes interactive flowcharts and media players with modern UI patterns.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Deploy to Retool
npm run deploy
```

## 📦 Components

### FlowChart Component
Interactive flowchart visualization using ReactFlow.

**Features:**
- Drag & drop node positioning
- Zoom controls and minimap
- Multiple node types (start, process, decision, end)
- Branching logic with labeled connections
- Loop functionality for retry scenarios

**Properties:**
- `nodes` (string): JSON array of flowchart nodes
- `connections` (string): JSON array of connections between nodes
- `width` (number): Component width in pixels (default: 600)
- `height` (number): Component height in pixels (default: 500)

**Node Structure:**
```json
{
  "id": "unique_id",
  "label": "Display Name",
  "value": "Description",
  "x": 100,
  "y": 150,
  "type": "start|process|decision|end"
}
```

**Connection Structure:**
```json
{
  "from": "source_node_id",
  "to": "target_node_id",
  "label": "Optional connection label"
}
```

### SpotifyPlayer Component
Embedded Spotify track player with URL validation.

**Features:**
- Spotify track URL parsing and validation
- Native Spotify player controls
- Responsive iframe embedding
- Error handling for invalid URLs

**Properties:**
- `songUrl` (string): Spotify track URL (default: sample track)
- `width` (number): Player width in pixels (default: 300)
- `height` (number): Player height in pixels (default: 380)

**Supported URL Format:**
```
https://open.spotify.com/track/{track_id}?si={share_id}
```

## 🏗️ Architecture

### Technology Stack
- **React 18** with TypeScript
- **ReactFlow** for flowchart visualization
- **Retool Custom Component Support** for property binding
- **ESLint + Prettier** for code quality

### Project Structure
```
src/
└── index.tsx           # Component exports
package.json            # Dependencies & Retool config
tsconfig.json          # TypeScript configuration
.eslintrc.json         # Linting rules
.prettierrc            # Code formatting
CLAUDE.md              # Development guidelines
```

### Retool Integration
Components use Retool's state management hooks:
```typescript
const [value, setValue] = Retool.useStateString({
  name: 'propertyName',
  initialValue: 'default'
})
```

## 🛠️ Development

### Available Scripts
```bash
npm run dev       # Start development server with hot reload
npm run deploy    # Deploy components to Retool
npx eslint . --fix        # Lint and auto-fix code
npx prettier . --write    # Format code
```

### Code Standards
- **TypeScript**: Strict mode enabled, ESNext target
- **Styling**: Inline styles with consistent color schemes
- **Imports**: React → Types → Libraries → Local → CSS
- **Formatting**: Single quotes, no semicolons, 80 char width

### Adding New Components
1. Create component in `src/index.tsx`
2. Export component: `export const MyComponent: FC = () => { ... }`
3. Use Retool hooks for properties
4. Test with `npm run dev`
5. Deploy with `npm run deploy`

## 🎨 Styling Guidelines

### FlowChart Colors
- **Start/End nodes**: Blue theme (`#e3f2fd`, `#1976d2`)
- **Process nodes**: Purple theme (`#f3e5f5`, `#7b1fa2`)
- **Decision nodes**: Orange theme (`#fff3e0`, `#f57c00`)
- **Connections**: Gray (`#666`)

### SpotifyPlayer Styling
- **Border radius**: 12px for modern look
- **Error states**: Light gray background with helpful text
- **Responsive**: Scales with width/height properties

## 📋 Requirements

- **Node.js**: >= 20.0.0
- **React**: ^18.2.0
- **Retool Account**: For deployment and usage

## 🚢 Deployment

The library is configured for Retool deployment:

```json
{
  "retoolCustomComponentLibraryConfig": {
    "name": "ClaudeCode",
    "label": "Claude Code",
    "description": "Claude Code Components",
    "entryPoint": "src/index.tsx",
    "outputPath": "dist"
  }
}
```

**Current Status:**
- Version: 2
- Library Name: "Claude Code"
- Components: FlowChart, SpotifyPlayer

## 🔧 Configuration Files

### TypeScript (`tsconfig.json`)
- Target: ESNext
- Module: ESNext
- JSX: react-jsx
- Strict mode enabled

### ESLint (`.eslintrc.json`)
- TypeScript parser
- React plugin
- Recommended rules

### Prettier (`.prettierrc`)
- Single quotes
- No semicolons
- No trailing commas
- 80 character line width

## 📖 Usage in Retool

1. **Add Component**: Drag from "Claude Code" library
2. **Configure Properties**: Set values in component panel
3. **Bind Data**: Connect to queries or other components
4. **Customize**: Adjust width, height, and content

### Example FlowChart Usage
```javascript
// In Retool query or transformer
const flowData = {
  nodes: [
    {id: "start", label: "Begin", value: "", x: 100, y: 50, type: "start"},
    {id: "process", label: "Process", value: "Do work", x: 100, y: 150, type: "process"}
  ],
  connections: [
    {from: "start", to: "process"}
  ]
}
```

### Example SpotifyPlayer Usage
```javascript
// Bind songUrl property to:
"https://open.spotify.com/track/" + {{ table1.selectedRow.spotify_id }}
```

## 🤝 Contributing

1. Follow existing code patterns
2. Add TypeScript types for new interfaces
3. Include error handling
4. Test components in development mode
5. Update this README with new features

## 📝 License

Licensed under the terms specified in the LICENSE file.