# Quick Integration Guide

## For React Projects (Vite/CRA)

### Step 1: Download & Extract
Download this entire `dashboard-package` folder to your computer.

### Step 2: Install Dependencies
```bash
npm install wouter lucide-react class-variance-authority clsx tailwind-merge
```

### Step 3: Copy Files
Copy these folders into your project:
```
dashboard-package/pages/       → YOUR_PROJECT/src/pages/
dashboard-package/components/  → YOUR_PROJECT/src/components/
dashboard-package/lib/         → YOUR_PROJECT/src/lib/
```

### Step 4: Add Styles
Import the CSS in your main file:
```tsx
// src/main.tsx or src/index.tsx
import '../dashboard-package/styles/dashboard.css';
```

### Step 5: Configure Tailwind
Update `tailwind.config.js` (see README.md for full config)

### Step 6: Use It!
```tsx
import Portal from './pages/Portal';

function App() {
  return <Portal />;
}
```

## For Next.js Projects

### Modifications Needed:
1. Replace `wouter` Link with Next.js Link
2. Move Portal.tsx to `app/portal/page.tsx` or `pages/portal.tsx`
3. Use `'use client'` directive if using App Router

### Example:
```tsx
// app/portal/page.tsx
'use client';

import Portal from '@/components/Portal';

export default function PortalPage() {
  return <Portal />;
}
```

## Connecting to Your Backend

### Replace Mock Data
Find these sections in `Portal.tsx`:

```tsx
// MOCK DATA - REPLACE THIS
const user = { ... };
const cases = [ ... ];
const documents = [ ... ];
```

### With Your API:
```tsx
// YOUR API CALLS
const { data: user } = useQuery({ queryKey: ['/api/user'], queryFn: fetchUser });
const { data: cases } = useQuery({ queryKey: ['/api/cases'], queryFn: fetchCases });
const { data: documents } = useQuery({ queryKey: ['/api/documents'], queryFn: fetchDocuments });
```

### Update Button Actions
Replace all instances of:
```tsx
onClick={() => window.location.href = 'https://virdix-backend-hayley51123.replit.app'}
```

With your own handlers:
```tsx
onClick={handleNewCase}
// or
onClick={() => navigate('/new-case')}
```

## Quick Checklist

- [ ] Dependencies installed
- [ ] Files copied to project
- [ ] CSS imported
- [ ] Tailwind configured
- [ ] Path aliases set up (`@/` imports)
- [ ] Mock data replaced with API calls
- [ ] Button actions connected to your backend
- [ ] Routing library integrated (wouter/react-router/next)
- [ ] Tested in browser

## Need Help?

Refer to the main README.md for detailed instructions, troubleshooting, and component APIs.
