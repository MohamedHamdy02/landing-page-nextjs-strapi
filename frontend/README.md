# Law Office Website - Responsive Navbar

A clean, responsive navbar component for a law office website with full multilingual support (Arabic/English) and comprehensive functionality.

## Features

### 🎯 Core Requirements Implemented

1. **Header Navigation**
   - ✅ Responsive navbar with logo, links, and dropdown for "Services"
   - ✅ Services dropdown with brown background (4-column layout)
   - ✅ Mobile-responsive design with hamburger menu

2. **Search Functionality**
   - ✅ Search icon that opens a modal search input
   - ✅ Search queries redirect to search page with categorized results
   - ✅ Quick search suggestions for Team and Services

3. **Multilingual Support**
   - ✅ AR/EN language toggle with RTL support for Arabic
   - ✅ Complete RTL layout switching
   - ✅ Arabic font support

### 🎨 Design Features

- **Dark Brown Theme**: Matches the provided design screenshots
- **Smooth Animations**: Hover effects, dropdown animations, and transitions
- **Professional Styling**: Clean, modern interface with proper spacing
- **Accessibility**: Keyboard navigation, focus management, and screen reader support

### 📱 Responsive Design

- **Desktop**: Full navigation with hover dropdowns
- **Tablet**: Adaptive layout with touch-friendly interactions
- **Mobile**: Hamburger menu with collapsible sections

## Components Structure

```
src/components/Navbar/
├── Navbar.tsx           # Main navbar component
├── ServicesDropdown.tsx # Services dropdown menu
├── SearchModal.tsx      # Search modal with input
├── LanguageToggle.tsx   # Language switcher
└── index.ts            # Export file
```

## Usage

### Basic Implementation

```tsx
import { Navbar } from '@/components/Navbar';

function App() {
  const [language, setLanguage] = useState<'en' | 'ar'>('en');

  return (
    <Navbar 
      language={language} 
      onLanguageChange={setLanguage}
    />
  );
}
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `language` | `'en' \| 'ar'` | `'en'` | Current language |
| `onLanguageChange` | `(lang: 'en' \| 'ar') => void` | - | Language change handler |

## Services Dropdown

The Services dropdown includes four main categories:

1. **Legal Consultation Services**
   - Legal Consultation Services
   - Foreign Investment Services
   - Contracts
   - Notarization
   - Insurance

2. **Legal Defense**
   - Legal Representation and Defense in All Cases
   - Banks and Financial Institutions
   - Corporate Governance Services
   - Companies Liquidation
   - Internal Regulations for Companies

3. **Corporate Services**
   - Services for Companies and Institutions
   - Arbitration
   - Intellectual Property
   - Corporate Restructuring and Reorganization

4. **Business Services**
   - Establishing National and Foreign Companies
   - Commercial Agencies
   - Supporting Vision 2030
   - Estates

## Search Functionality

- **Modal Interface**: Clean search modal with backdrop
- **Keyboard Support**: Enter to search, Escape to close
- **Quick Suggestions**: Pre-defined search terms
- **Results Categorization**: Redirects to search page with Team and Services categories

## Language Support

### Arabic (RTL)
- Complete RTL layout support
- Arabic font integration
- Proper text alignment and spacing
- Cultural considerations in design

### English (LTR)
- Standard left-to-right layout
- Optimized typography
- Consistent spacing and alignment

## Styling

The navbar uses a custom brown color palette defined in `src/app/globals.css` using Tailwind CSS v4:

```css
@theme {
  --color-brown-50: #fdf8f6;
  --color-brown-100: #f2e8e5;
  --color-brown-200: #eaddd7;
  --color-brown-300: #e0cec7;
  --color-brown-400: #d2bab0;
  --color-brown-500: #bfa094;
  --color-brown-600: #a18072;
  --color-brown-700: #977669;
  --color-brown-800: #846358;
  --color-brown-900: #43302b;
}
```

## Development

### Prerequisites
- Node.js 18+
- pnpm (recommended) or npm
- Next.js 15+

### Installation

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build
```

### Dependencies

- **Next.js 15**: React framework
- **React 19**: UI library
- **TypeScript**: Type safety
- **Tailwind CSS 4**: Styling
- **Lucide React**: Icons

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Accessibility

- ✅ Keyboard navigation
- ✅ Screen reader support
- ✅ Focus management
- ✅ ARIA labels
- ✅ High contrast support
- ✅ RTL language support

## Performance

- ✅ Lazy loading of components
- ✅ Optimized animations
- ✅ Efficient state management
- ✅ Minimal bundle size

## License

MIT License - feel free to use this component in your projects.
