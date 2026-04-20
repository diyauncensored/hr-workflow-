# HR Workflow Designer Module

A prototype for a visual HR workflow designer built with Next.js and React Flow.

## Architecture & Design Choices

### 1. Framework: Next.js (App Router)
- Used Next.js for its robust routing and built-in optimizations.
- The main designer is a Client Component (`src/app/page.tsx`) as React Flow requires DOM access and client-side state.
- **Custom Nodes**: Modular components (`StartNode`, `TaskNode`, etc.) that extend `BaseNode` for consistent styling while implementing specific UI for different workflow steps.
- **Sidebar**: A standalone component for node discovery and drag-initiated events.
- **PropertiesPanel**: A dynamic form engine that renders different editing fields based on the selected node's `type`. It uses controlled components to update the global node state in `App.tsx`.
- **Simulator**: A decoupled component that validates the graph structure and simulates execution using a mock API.

### 2. State Management
- Used React's `useState` and `useCallback` for managing nodes and edges.
- For a larger application, I would consider `Zustand` or `Redux` to manage the complex graph state more efficiently, especially for features like Undo/Redo.
- Node data is stored in the `data` property of each React Flow node, ensuring a single source of truth for the graph.

### 3. Mock API Layer
- Implemented as an asynchronous service (`src/api/mockApi.ts`) to simulate real-world backend interactions.
- Supports fetching dynamic automation lists and submitting workflow JSON for simulation.

### 4. Scalability & Extensibility
- **Type Safety**: Full TypeScript implementation for nodes, properties, and API responses.
- **Node Factory**: Adding a new node type only requires creating a new component and adding its configuration to the `nodeTypes` map and `PropertiesPanel`.
- **Dynamic Forms**: The `PropertiesPanel` is designed to be easily extended with more complex field types (date pickers, multi-selects, etc.).

## How to Run

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Development Server**:
   ```bash
   npm run dev
   ```

3. **Build for Production**:
   ```bash
   npm run build
   ```

## Assumptions & Limitations
- **Graph Traversal**: The simulator uses a basic BFS traversal. It assumes a directed graph starting from a node of type `start`.
- **Validation**: Basic validation ensures a `start` node exists. More complex cycle detection and "dangling node" warnings could be added with more time.
- **Persistence**: Workflows are stored in memory and reset on page reload.

## Future Enhancements
- **Export/Import**: JSON serialization for saving/loading workflows.
- **Undo/Redo**: Using a state history hook.
- **Rich Visuals**: Conditional styling for nodes based on their validation status.
- **Nested Workflows**: Support for sub-processes.
