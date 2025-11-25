# Virdix Dashboard Package

A standalone, production-ready dashboard component for legal document management. This package contains the complete Virdix user portal dashboard with all UI components, styling, and mock data.

## 📦 What's Included

```
dashboard-package/
├── pages/
│   └── Portal.tsx          # Main dashboard page component
├── components/
│   └── ui/
│       ├── button.tsx      # Button component with variants
│       ├── card.tsx        # Card component
│       └── badge.tsx       # Badge component
├── lib/
│   └── utils.ts            # Utility functions (cn helper)
├── styles/
│   └── dashboard.css       # Design tokens & CSS variables
├── package.json            # Required dependencies
└── README.md               # This file
```

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install react react-dom wouter lucide-react class-variance-authority clsx tailwind-merge
```

Or with yarn:
```bash
yarn add react react-dom wouter lucide-react class-variance-authority clsx tailwind-merge
```

### 2. Copy Files to Your Project

Copy the following directories to your React project:
- `pages/` → Your project's pages directory
- `components/` → Your project's components directory  
- `lib/` → Your project's lib/utils directory
- `styles/dashboard.css` → Import this in your main CSS file

### 3. Add CSS Variables

Add the contents of `styles/dashboard.css` to your main CSS file or import it:

```tsx
// In your main App.tsx or index.tsx
import './styles/dashboard.css';
```

### 4. Configure Tailwind CSS

Add these settings to your `tailwind.config.js`:

```js
module.exports = {
  darkMode: ["class"],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
          border: "hsl(var(--card-border))",
        },
      },
      borderColor: {
        "primary-border": "hsl(var(--primary-border))",
        "secondary-border": "hsl(var(--secondary-border))",
        "accent-border": "hsl(var(--accent-border))",
        "destructive-border": "hsl(var(--destructive-border))",
        "card-border": "hsl(var(--card-border))",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
}
```

### 5. Set Up Path Aliases (REQUIRED)

The components use `@/` imports, so you must configure path aliases.

Add to your `tsconfig.json`:

```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

And to your bundler config (Vite, Webpack, etc.). For Vite:

```js
// vite.config.ts
import path from "path"

export default {
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}
```

### 6. Use the Dashboard

```tsx
import Portal from './pages/Portal';

function App() {
  return <Portal />;
}
```

## 🎨 Customization

### Replace Mock Data with Real Data

The `Portal.tsx` component currently uses mock data. Replace these sections:

```tsx
// Replace this mock data
const user = {
  name: "Sarah Johnson",
  email: "sarah.johnson@email.com",
  memberSince: "January 2024",
};

// With your API call or state management
const { data: user } = useQuery('/api/user');
```

### Update Button Actions

Replace placeholder onClick handlers:

```tsx
// Replace this
onClick={() => window.location.href = 'https://virdix-backend-hayley51123.replit.app'}

// With your routing logic
onClick={() => navigate('/new-case')}
// or
onClick={handleCreateCase}
```

### Remove Wouter Dependency

The dashboard uses `wouter` for routing. To use with React Router or Next.js:

**React Router:**
```tsx
// Replace
import { Link } from "wouter";

// With
import { Link } from "react-router-dom";
```

**Next.js:**
```tsx
// Replace
import { Link } from "wouter";
<Link href="/contact">

// With
import Link from "next/link";
<Link href="/contact">
```

## 🎯 Features

- ✅ **Responsive Design** - Mobile-first, works on all devices
- ✅ **Dark Mode Support** - Full light/dark theme support
- ✅ **Accessible** - WCAG compliant with proper ARIA labels
- ✅ **Type-Safe** - Written in TypeScript
- ✅ **Production Ready** - Battle-tested components
- ✅ **Professional UI** - TurboTax-inspired warm greige/stone design

## 📊 Dashboard Sections

1. **Header** - Title, settings, and "New Case" CTA
2. **Active Cases** - Case cards with progress tracking
3. **Recent Documents** - Document list with download options
4. **Account Info** - User profile and sign-out
5. **Quick Actions** - Shortcuts for common tasks
6. **Support Card** - Help and contact options

## 🔧 Component APIs

### Button
```tsx
<Button variant="default | outline | ghost" size="sm | default | lg">
  Click me
</Button>
```

### Card
```tsx
<Card className="p-6">
  <CardContent>Content here</CardContent>
</Card>
```

### Badge
```tsx
<Badge variant="default | secondary | outline">
  Status
</Badge>
```

## 📝 TypeScript

All components are fully typed. If you need the type definitions:

```tsx
import type { ButtonProps } from "@/components/ui/button";
import type { CardProps } from "@/components/ui/card";
import type { BadgeProps } from "@/components/ui/badge";
```

## 🐛 Troubleshooting

**Issue: Components not styling correctly**
- Make sure you've imported `dashboard.css`
- Verify Tailwind config includes the color variables
- Check that `darkMode: ["class"]` is set in Tailwind config

**Issue: Import path errors**
- Set up path aliases in tsconfig.json and bundler config
- Or update import paths to use relative imports

**Issue: Icons not showing**
- Ensure `lucide-react` is installed
- Verify icons are imported: `import { Plus } from "lucide-react"`

## 📄 License

This dashboard package is extracted from the Virdix project for reuse in other Replit builds.

## 🤝 Support

For questions or issues with integration, refer to the original Virdix project documentation.

---

**Ready to integrate?** Just copy the files, install dependencies, and you're good to go! 🚀
