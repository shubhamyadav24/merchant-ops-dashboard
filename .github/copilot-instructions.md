# Merchant Ops Dashboard - AI Coding Agent Instructions

## Project Overview
A React + Vite dashboard for managing merchant payment operations, tracking metrics like transaction volume, chargeback ratios, and merchant risk levels. Built with vanilla React (18.3), no routing library—navigation is controlled via App.jsx state.

## Architecture

### Core Data Flow
- **App.jsx**: Root component manages page state (`page`) and merchant data state (`merchants`, `setMerchants`)
- **Layout.jsx**: Renders sidebar navigation and passes children to content area
- **Pages** (`/pages`): Dashboard and Merchants pages receive merchant data as props
- **Components** (`/components`): Reusable UI pieces (forms, tables, modals, cards)

### Key Files & Their Roles
- [src/App.jsx](src/App.jsx): Page switching logic, merchant state management—**single source of truth**
- [src/data/merchants.js](src/data/merchants.js): Static merchant seed data; shape: `{id, name, country, status, monthlyVolume, chargebackRatio, riskLevel}`
- [src/pages/Dashboard.jsx](src/pages/Dashboard.jsx): Computes KPIs (totalVolume, activeCount, avgSuccessRate); **do not mutate merchants here**
- [src/pages/Merchants.jsx](src/pages/Merchants.jsx): Handles merchant selection and modal display; calls `setMerchants` on update
- [src/components/MerchantTable.jsx](src/components/MerchantTable.jsx): Search & row selection—**no mutations; only calls parent callbacks**
- [src/components/MerchantModal.jsx](src/components/MerchantModal.jsx): Edit merchant with business rules (high-risk confirmation, chargeback warnings)

## Critical Patterns & Conventions

### State Management
- **Lift state to App.jsx**: All persistent merchant data lives at the root; pass down via props
- **Unidirectional**: Components call `onSave`, `onSelect`, `onAdd` callbacks to bubble changes upward
- **Avoid local mutations**: Use `.map()` and spread operator for immutable updates (see Merchants.jsx updateMerchant)

### Component Props Structure
```jsx
// Pages receive merchants array
<Dashboard merchants={merchants} />
<Merchants merchants={merchants} setMerchants={setMerchants} />

// Table/Modal components use callbacks, not setState
<MerchantTable onSelect={handler} onAdd={handler} onEdit={handler} />
<MerchantModal merchant={obj} onClose={handler} onSave={handler} />
```

### Form Validation (MerchantForm.jsx)
- Track `touched` state separately to show errors only after blur
- Derive `errors` object and `isValid` boolean—do not mix validation logic with UI
- Use `Number()` conversion for numeric fields
- Required fields: name (≥3 chars), country, monthlyVolume (>0)

### Business Rules (MerchantModal.jsx)
1. **High-risk activation**: Confirm before activating status="active" + riskLevel="high"
2. **Chargeback warning**: Alert if chargebackRatio > 2 on save
3. These rules are in MerchantModal, not MerchantForm—keep them separate

### Styling
- Mix of inline styles (flex layout) and CSS classes (App.css)
- Use `className` for modal overlays and form containers
- Modal overlay: `modal-overlay` + `fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50`
- Button classes: `btn-primary`, `btn-secondary` (defined in App.css)

## Development Workflow

### Build & Run
```bash
npm run dev          # Start Vite dev server (HMR enabled)
npm run build        # Production build to /dist
npm run preview      # Preview production build locally
npm run lint         # ESLint check (ignores /dist, component names can start with uppercase/underscore)
```

### Key Vite + React Setup
- **HMR**: Hot Module Replacement enabled by default; edits appear instantly
- **Entry point**: [index.html](index.html) → [src/main.jsx](src/main.jsx) → App.jsx
- **Config**: [vite.config.js](vite.config.js) uses `@vitejs/plugin-react` with Babel

## Common Tasks

### Adding a New Merchant Field
1. Update seed data in [src/data/merchants.js](src/data/merchants.js)
2. Update MerchantForm.jsx: add `useState` hook, input field, validation, spread in submit
3. Update MerchantModal.jsx: add display and edit UI
4. Update Dashboard.jsx if the new field affects KPIs

### Adding a New Page
1. Create page component in `/pages` accepting `merchants` and `setMerchants` props
2. Update App.jsx: import, add to conditional render, update sidebar button in Layout.jsx

### Debugging State Issues
- Check App.jsx first—all persistent state originates there
- Verify callbacks are passed down correctly; use React DevTools to inspect props
- Search for `console.log` or add temporary logs in state setters to trace updates

## ESLint & Code Quality
- Configured for React + React Hooks (eslint-plugin-react-hooks installed)
- Unused vars allowed if they start with uppercase or underscore (component names)
- No TypeScript—all plain JS/JSX; type hints can be added later in comments if needed

## Integration Points
- **No external APIs**: Currently uses static seed data; to add backend integration, create async functions in App.jsx and call in `useEffect` after component mounts
- **No routing library**: Simple page switching via state; if scaling, consider React Router
- **No global state (Redux, Context)**: Props-based communication sufficient for current scope; add Context API if drilling becomes unwieldy

---
**Last Updated**: January 2026  
**Questions?** Review specific files mentioned above or check [src/App.jsx](src/App.jsx) for the entry point.
