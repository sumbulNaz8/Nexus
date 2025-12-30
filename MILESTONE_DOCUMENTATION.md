# Nexus Hackathon - Milestone 1 Documentation

## 1. Project Setup and Local Development

### Running the Project Locally

To run the Nexus project locally, follow these steps:

1. **Prerequisites**: Ensure you have Node.js (v18+) and npm/yarn installed on your system.

2. **Clone the repository** (already assumed completed):
   ```bash
   git clone <repository-url>
   cd nexus
   ```

3. **Install dependencies**:
   ```bash
   npm install
   # or
   yarn install
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   # or
   yarn dev
   ```
   
5. **Open your browser** and navigate to `http://localhost:5173` (Vite's default port)

### Important Setup Notes

- The project uses **Vite** as the build tool for fast development.
- **Tailwind CSS** is configured for styling with custom color palettes.
- **React Router DOM** handles navigation between pages.
- The project includes mock data for authentication and user management.
- **ESLint** is configured for code quality checks.

---

## 2. Project Structure Analysis

### Folder Structure

```
Nexus/
├── public/
│   └── logo.svg
├── src/
│   ├── components/
│   │   ├── chat/
│   │   ├── collaboration/
│   │   ├── entrepreneur/
│   │   ├── investor/
│   │   ├── layout/
│   │   └── ui/
│   ├── context/
│   ├── data/
│   ├── pages/
│   │   ├── auth/
│   │   ├── chat/
│   │   ├── dashboard/
│   │   ├── deals/
│   │   ├── documents/
│   │   ├── entrepreneurs/
│   │   ├── help/
│   │   ├── investors/
│   │   ├── messages/
│   │   ├── notifications/
│   │   ├── profile/
│   │   └── settings/
│   ├── types/
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
└── eslint.config.js
```

### Main Components and Responsibilities

**Authentication System (`src/context/AuthContext.tsx`)**:
- Manages user authentication state
- Handles login, registration, logout, and password recovery
- Stores user data in localStorage
- Provides a global authentication context

**Layout Components (`src/components/layout/`)**:
- `DashboardLayout.tsx`: Main layout wrapper with Navbar and Sidebar
- `Navbar.tsx`: Top navigation bar with user profile and notifications
- `Sidebar.tsx`: Left sidebar with navigation options

**Page Components (`src/pages/`)**:
- `auth/`: Login and registration pages
- `dashboard/`: Entrepreneur and investor dashboards
- `profile/`: User profile management
- `investors/` & `entrepreneurs/`: Browse available profiles
- `messages/` & `chat/`: Communication features
- `documents/`: File management system
- `settings/`: User preferences and account settings

**UI Components (`src/components/ui/`)**:
- Reusable UI elements using Tailwind CSS
- Includes buttons, cards, forms, modals, and other common components

### Overall Architecture and Data Flow

**Technology Stack**:
- **React 18**: Component-based UI with hooks for state management
- **TypeScript**: Type safety and enhanced developer experience
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Vite**: Fast build tool and development server
- **React Router DOM**: Client-side routing
- **Lucide React**: Icon library for consistent UI visuals

**Data Flow**:
1. **Authentication Flow**: 
   - User logs in via `AuthContext`
   - Authentication state persists in localStorage
   - Protected routes handled by `DashboardLayout`

2. **State Management**:
   - Global state handled by React Context API (`AuthContext`)
   - Component-specific state managed with React hooks
   - Mock data stored in `src/data/` directory

3. **Component Organization**:
   - Pages handle route-specific logic
   - Components are organized by feature domain (layout, chat, entrepreneur, investor)
   - Reusable UI components in the `ui/` directory
   - Business logic abstracted into context providers

4. **Navigation**:
   - Centralized routing in `App.tsx`
   - Nested routes organized by functionality
   - Consistent layout applied via `DashboardLayout`

---

## 3. Proposed UI Theme

### Professional Color Palette

**Primary Colors** (for main interface elements):
- Primary 50: `#EFF6FF` (lightest blue)
- Primary 500: `#3B82F6` (main blue)
- Primary 700: `#1D4ED8` (dark blue)

**Secondary Colors** (for accents and highlights):
- Secondary 500: `#14B8A6` (teal green)
- Secondary 700: `#0F766E` (dark teal)

**Status Colors**:
- Success: `#22C55E` (green)
- Warning: `#F59E0B` (amber)
- Error: `#EF4444` (red)

**Neutral Colors**:
- Gray 50: `#F9FAFB` (lightest gray)
- Gray 200: `#E5E7EB` (light medium gray)
- Gray 500: `#6B7280` (medium gray)
- Gray 800: `#1F2937` (dark gray)
- Gray 900: `#111827` (darkest gray)

### Typography System

**Font Family**: Inter Variable (`Inter var`), a clean, modern sans-serif font

**Font Sizes**:
- Base: 16px
- Headings:
  - H1: 2.5rem (40px) - Main page titles
  - H2: 2rem (32px) - Section headers
  - H3: 1.5rem (24px) - Subsection headers
  - H4: 1.25rem (20px) - Card titles
  - H5: 1.125rem (18px) - Small section headers
  - H6: 1rem (16px) - Labels

**Text Styles**:
- Regular: 400 weight (body text)
- Medium: 500 weight (labels, subheadings)
- Semibold: 600 weight (important elements)
- Bold: 700 weight (headings)

### Responsive Grid/Layout System

**Grid System**:
- 12-column responsive grid using Tailwind's grid classes
- Mobile-first approach with breakpoints:
  - Mobile: up to 640px (sm)
  - Tablet: 640px to 1024px (md/lg)
  - Desktop: 1024px+ (lg/xl)

**Layout Principles**:
- **Header**: Fixed top navigation that remains visible
- **Sidebar**: Collapsible left sidebar on desktop, accessible via hamburger menu on mobile
- **Main Content**: Flexible space that fills remaining area
- **Responsive Behavior**:
  - Mobile: Single column layout with hamburger menu
  - Tablet: Sidebar becomes visible on larger screens
  - Desktop: Full sidebar and content layout

**Spacing System**:
- Use consistent spacing with Tailwind's scale: 1 (0.25rem) to 32 (8rem)
- Standard padding for containers: 1rem (p-4)
- Card spacing: 1.5rem (p-6)
- Gap between sections: 2rem (gap-8)

---

## 4. Enhanced UI Theme Proposal

### Visual Design System

**Color Application Guidelines**:
- Primary colors for main CTAs, active states, and highlighted elements
- Secondary colors for secondary buttons, links, and supporting UI elements
- Neutral colors for backgrounds, borders, and text hierarchy
- Status colors for alerts, success messages, warnings, and errors

**Component Styling Standards**:
- Cards: Rounded-lg (border radius 0.5rem), shadow-md (medium shadow), bg-white
- Buttons: 
  - Primary: bg-primary-600, hover:bg-primary-700, text-white, rounded-md, px-4, py-2
  - Secondary: bg-gray-200, hover:bg-gray-300, text-gray-800, rounded-md, px-4, py-2
- Inputs: Border-gray-300, rounded-md, px-3, py-2, focus:ring-primary-500
- Modals: Backdrop with semi-transparent overlay, rounded-xl corners, max-width constraints

**Iconography**:
- Using Lucide React library for consistent, lightweight icons
- Primary color for interactive icons, neutral colors for decorative icons
- Consistent sizes: 16px for small, 20px for medium, 24px for large

**Interactive Elements**:
- Hover states: Use opacity or subtle color shifts
- Active states: Pressed-down effect with darker color variant
- Focus states: Visible ring for accessibility compliance
- Loading states: Primary color spinners with consistent animation

### Responsive Design Patterns

**Breakpoint-Specific Adjustments**:
- Mobile (up to 640px): Single-column layout, bottom tab navigation, collapsible menus
- Tablet (640px-1024px): Two-column layouts for main content, expandable navigation
- Desktop (1024px+): Three-column layouts with sidebar, hover states enabled

**Adaptive Navigation**:
- Mobile: Hamburger menu with overlay navigation
- Tablet/Desktop: Sidebar with icon labels
- Consistent navigation structure across all breakpoints

### Accessibility Features

**Color Contrast**: All text meets WCAG AA standards with sufficient contrast ratios
**Focus Management**: Clear focus indicators for keyboard navigation
**Semantic HTML**: Proper heading hierarchy and landmark elements
**Screen Reader Support**: ARIA attributes where needed for dynamic content

---

## 5. How to Implement the Theme Consistently Across the App

### 1. Component-Based Approach

**Creating Reusable UI Components**:
Set up a robust system of reusable components in `src/components/ui/`:
- `Button.tsx`: Standardized button component with variants (primary, secondary, outline, ghost)
- `Card.tsx`: Consistent card component with header, body, and footer sections
- `Input.tsx`: Form input with consistent styling, focus states, and error handling
- `Modal.tsx`: Modal dialog with backdrop, title, content, and action areas
- `Avatar.tsx`: User avatars with fallback initials and various sizes
- `Badge.tsx`: Label component for displaying status, categories, or metadata

Example Button component structure:
```tsx
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
}

const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  size = 'md', 
  disabled = false, 
  children, 
  onClick 
}) => {
  const baseClasses = 'rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2';
  
  const variantClasses = {
    primary: 'bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500',
    secondary: 'bg-secondary-600 text-white hover:bg-secondary-700 focus:ring-secondary-500',
    outline: 'border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 focus:ring-primary-500',
    ghost: 'text-gray-700 hover:bg-gray-100 focus:ring-primary-500'
  };
  
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base'
  };
  
  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${
        disabled ? 'opacity-50 cursor-not-allowed' : ''
      }`}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
};
```

### 2. CSS Utility Classes Strategy

**Leveraging Tailwind CSS Effectively**:
- Use the defined color system consistently: `bg-primary-500`, `text-secondary-700`, `border-gray-300`
- Apply spacing consistently with Tailwind's spacing scale
- Follow the established typography scale using `text-*`, `font-*`, and `leading-*` classes
- Maintain consistent border-radius sizes: `rounded-md` (0.375rem), `rounded-lg` (0.5rem), `rounded-xl` (0.75rem)
- Use consistent shadow levels: `shadow-sm`, `shadow`, `shadow-md`, `shadow-lg`

### 3. Theming Best Practices

**Maintaining Consistency**:
- Create a style guide document referencing the color palette, typography, and component standards
- Use custom Tailwind plugins to enforce design system constraints
- Implement dark mode support using Tailwind's dark: prefix if needed
- Establish consistent hover, focus, and active states across all interactive elements

**Theme Configuration File**:
Create `src/lib/theme.ts` to centralize theme constants:
```ts
export const theme = {
  colors: {
    primary: {
      light: '#3B82F6',
      DEFAULT: '#2563EB',
      dark: '#1D4ED8'
    },
    secondary: {
      light: '#2DD4BF',
      DEFAULT: '#14B8A6',
      dark: '#0F766E'
    }
  },
  spacing: {
    xs: '0.5rem',
    sm: '1rem',
    md: '1.5rem',
    lg: '2rem',
    xl: '3rem'
  },
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px'
  }
};
```

### 4. Development Workflow

**Code Quality and Consistency**:
- Use ESLint and Prettier with project-specific configurations
- Implement component documentation using a tool like Storybook
- Perform regular visual regression testing
- Establish naming conventions for custom CSS classes and components
- Conduct design reviews before merging UI changes

### 5. Global Styles

**Consistent Application-Wide Styles**:
- Configure `src/index.css` with base styles that align with the theme
- Use Tailwind's `@layer` directive to add custom components and utilities
- Define global animations in the Tailwind config as done in the project
- Set consistent form element styles across the application

### 6. Responsive Design Implementation

**Mobile-First Approach**:
- Start styling with base mobile styles, then add responsive breakpoints
- Use Tailwind's responsive prefixes (sm:, md:, lg:, xl:) consistently
- Ensure touch targets meet accessibility standards (minimum 44px touch area)
- Implement progressive disclosure for complex interfaces on mobile devices

By following these guidelines and leveraging the existing Tailwind configuration in the project, you'll maintain a consistent, professional UI theme throughout the Nexus application that enhances user experience and maintains visual coherence across all features.