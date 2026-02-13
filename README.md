# Dynamic Filter Component System

A robust, type-safe React component system for dynamic filtering of complex datasets.

## Features
- **Dynamic Filter Building**: Add, remove, and configure multiple filter rules.
- **Multi-Type Support**: 
  - Text (Equals, Contains, Starts With, etc.)
  - Number (Range, Greater/Less Than)
  - Date (Date Range)
  - Select / Multi-Select
  - Boolean
- **Real-Time Filtering**: Client-side filtering with immediate feedback.
- **Complex Data Handling**: Supports nested objects (e.g., `address.city`) and arrays (e.g., `skills`).
- **Data Table**: Sortable columns, pagination, and record counts.

## Tech Stack
- React 18
- TypeScript
- Material UI (MUI)
- Vite
- Lucide React (Icons)
- date-fns

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```

## Usage
The system is built around the `useDynamicFilter` hook and `FilterBuilder` component.

```tsx
// Define your fields
const fields = [
  { id: 'name', label: 'Name', type: 'text' },
  { id: 'age', label: 'Age', type: 'number' },
  // ...
];

function MyComponent({ data }) {
  const { filters, filteredData, addFilter, ...rest } = useDynamicFilter(data);

  return (
    <>
      <FilterBuilder 
         fields={fields} 
         filters={filters} 
         onAdd={addFilter} 
         // ... 
      />
      <DataTable data={filteredData} />
    </>
  );
}
```

## Types
Core interfaces are defined in `src/types.ts`.
- `FilterRule`: Defines a single filter condition.
- `FieldDefinition`: Configures the available fields and their types.
