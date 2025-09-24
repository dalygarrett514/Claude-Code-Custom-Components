# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- `npm run dev` - Start development server using retool-ccl CLI
- `npm run deploy` - Deploy custom components to Retool using retool-ccl CLI
- `npm install` - Install dependencies
- `npx eslint . --fix` - Run ESLint and auto-fix issues
- `npx prettier . --write` - Format code with Prettier

## Project Architecture

This is a React TypeScript template for building Retool custom component libraries. Key architectural patterns:

### Component Structure
- Components are functional React components using `React.FC`
- All custom components are exported from `src/index.tsx`
- Components use Retool-specific hooks from `@tryretool/custom-component-support`

### State Management
- Use `Retool.useStateString()`, `Retool.useStateNumber()`, etc. for component properties
- These hooks automatically sync with Retool's component property system
- Follow the pattern: `const [value, setValue] = Retool.useStateString({ name: 'propertyName' })`

### Styling
- CSS Modules are supported (`.module.css` files)
- PostCSS is configured for CSS processing
- Import styles as: `import styles from './Component.module.css'`

## Code Standards

### TypeScript Configuration
- Target: ESNext with DOM libraries
- Strict mode enabled
- JSX: react-jsx transform

### Code Style (Prettier)
- Single quotes
- No semicolons
- No trailing commas
- 80 character line width

### Import Order
1. React imports
2. Type imports from React
3. Retool support imports
4. Local component imports
5. CSS imports

## Requirements

- Node.js >= 20.0.0
- Components must be exported from `src/index.tsx` to be available in Retool