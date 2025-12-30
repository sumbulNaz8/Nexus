# Architecture Notes: Components, Pages, Layout, and State Flow

## Components

### Component Structure
- Located in `src/components/`
- Organized by feature domain: `chat`, `collaboration`, `entrepreneur`, `investor`, `layout`, `ui`

### UI Components (`src/components/ui/`)
- **Button**: Implements multiple variants (primary, secondary, etc.) using Tailwind classes
- **Card**: Container with Header, Body, and Footer variants with theme-consistent styling
- **Input**: Form input with label, validation, and adornment support
- **Badge**: Status indicators with multiple variants and sizes
- **Avatar**: User profile images with online status indicators

### Feature Components
- **Layout**: Navbar, Sidebar, DashboardLayout for consistent app structure
- **Chat**: ChatMessage, ChatUserList for messaging functionality
- **Entrepreneur/Investor**: Card components for displaying user profiles
- **Collaboration**: Request cards for partnership opportunities

## Pages

### Page Organization
- Located in `src/pages/`
- Organized by function: `auth`, `dashboard`, `profile`, `messages`, `chat`, `settings`, etc.

### Key Pages
- **Auth Pages**: `LoginPage`, `RegisterPage` for user authentication
- **Dashboard Pages**: `EntrepreneurDashboard`, `InvestorDashboard` with role-specific content
- **Profile Pages**: `EntrepreneurProfile`, `InvestorProfile` for user details
- **Feature Pages**: `InvestorsPage`, `EntrepreneursPage`, `MessagesPage`, `DocumentsPage`

### Routing Structure
- Uses React Router DOM for navigation
- Protected routes via `DashboardLayout`
- Nested routing for organized URL structure

## Layout

### Layout System
- **DashboardLayout**: Main application layout with Navbar and Sidebar
- **Responsive Design**: Mobile-first approach with breakpoints at 640px, 1024px
- **Consistent Structure**: Header, Sidebar, Main Content pattern throughout

### Navigation
- **Navbar**: Top navigation bar with user profile and notifications
- **Sidebar**: Left navigation with menu items that change based on user role
- **Mobile Adaptation**: Collapsible menu for smaller screens

## State Flow

### Global State Management
- **AuthContext**: Handles authentication state, user data, and session management
- **Context API**: Used for global state that needs to be accessible across components

### Data Flow Pattern
1. **Authentication Flow**:
   - User logs in via `AuthContext`
   - Authentication state persists in localStorage
   - Protected routes handled by `DashboardLayout`

2. **Component State**:
   - Local state managed with React hooks (`useState`, `useEffect`)
   - Form state handled within individual components

3. **Data Management**:
   - Mock data stored in `src/data/` directory
   - API calls simulated with setTimeout for realistic loading states
   - Data fetching happens at the page level and is passed to components

4. **Type Safety**:
   - TypeScript interfaces defined in `src/types/`
   - Strong typing for all components and state objects

### State Flow Components
- **AuthContext**: Centralizes user authentication state
- **Custom Hooks**: `useAuth` for accessing authentication state
- **Local State**: Individual components manage their own UI state
- **Data Fetching**: Performed in pages and passed down to child components