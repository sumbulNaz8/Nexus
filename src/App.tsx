import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { WalkthroughProvider } from './context/WalkthroughContext';

// Layouts
import { DashboardLayout } from './components/layout/DashboardLayout';

// Auth Pages
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';

// Dashboard Pages
import { EntrepreneurDashboard } from './pages/dashboard/EntrepreneurDashboard';
import { InvestorDashboard } from './pages/dashboard/InvestorDashboard';

// Security Dashboard Pages
import { InvestorDashboard as SecurityInvestorDashboard } from './components/security/InvestorDashboard';
import { EntrepreneurDashboard as SecurityEntrepreneurDashboard } from './components/security/EntrepreneurDashboard';

// Profile Pages
import { EntrepreneurProfile } from './pages/profile/EntrepreneurProfile';
import { InvestorProfile } from './pages/profile/InvestorProfile';

// Feature Pages
import { InvestorsPage } from './pages/investors/InvestorsPage';
import { EntrepreneursPage } from './pages/entrepreneurs/EntrepreneursPage';
import { MessagesPage } from './pages/messages/MessagesPage';
import { NotificationsPage } from './pages/notifications/NotificationsPage';
import { DocumentsPage } from './pages/documents/DocumentsPage';
import { DocumentChamberPage } from './pages/documents/DocumentChamberPage';
import { PaymentPage } from './pages/PaymentPage';
import { SettingsPage } from './pages/settings/SettingsPage';
import { HelpPage } from './pages/help/HelpPage';
import { DealsPage } from './pages/deals/DealsPage';

// Chat Pages
import { ChatPage } from './pages/chat/ChatPage';

// Video Call Pages
import { VideoCallPage } from './pages/VideoCallPage';

// Calendar Page
import { CalendarPage } from './pages/calendar/CalendarPage';

function App() {
  return (
    <AuthProvider>
      <WalkthroughProvider totalSteps={5}>
        <Router>
          <div className="min-h-screen bg-gradient-to-b from-[#0F4C3A] to-[#1E6F5C]">
            <Routes>
              {/* Authentication Routes */}
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />

              {/* Dashboard Routes */}
              <Route path="/dashboard" element={<DashboardLayout />}>
                <Route path="entrepreneur" element={<SecurityEntrepreneurDashboard />} />
                <Route path="investor" element={<SecurityInvestorDashboard />} />
              </Route>

              {/* Profile Routes */}
              <Route path="/profile" element={<DashboardLayout />}>
                <Route path="entrepreneur/:id" element={<EntrepreneurProfile />} />
                <Route path="investor/:id" element={<InvestorProfile />} />
              </Route>

              {/* Feature Routes */}
              <Route path="/investors" element={<DashboardLayout />}>
                <Route index element={<InvestorsPage />} />
              </Route>

              <Route path="/entrepreneurs" element={<DashboardLayout />}>
                <Route index element={<EntrepreneursPage />} />
              </Route>

              <Route path="/messages" element={<DashboardLayout />}>
                <Route index element={<MessagesPage />} />
              </Route>

              <Route path="/notifications" element={<DashboardLayout />}>
                <Route index element={<NotificationsPage />} />
              </Route>

              <Route path="/documents" element={<DashboardLayout />}>
                <Route index element={<DocumentsPage />} />
                <Route path="chamber" element={<DocumentChamberPage />} />
              </Route>

              <Route path="/settings" element={<DashboardLayout />}>
                <Route index element={<SettingsPage />} />
              </Route>

              <Route path="/help" element={<DashboardLayout />}>
                <Route index element={<HelpPage />} />
              </Route>

              <Route path="/deals" element={<DashboardLayout />}>
                <Route index element={<DealsPage />} />
              </Route>

              {/* Payment Routes */}
              <Route path="/payment" element={<DashboardLayout />}>
                <Route index element={<PaymentPage />} />
              </Route>

              {/* Chat Routes */}
              <Route path="/chat" element={<DashboardLayout />}>
                <Route index element={<ChatPage />} />
                <Route path=":userId" element={<ChatPage />} />
              </Route>

              {/* Video Call Routes */}
              <Route path="/video-call" element={<DashboardLayout />}>
                <Route index element={<VideoCallPage />} />
                <Route path=":callId" element={<VideoCallPage />} />
              </Route>

              {/* Calendar Routes */}
              <Route path="/calendar" element={<DashboardLayout />}>
                <Route index element={<CalendarPage />} />
              </Route>

              {/* Redirect root to login */}
              <Route path="/" element={<Navigate to="/login" replace />} />

              {/* Catch all other routes and redirect to login */}
              <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
          </div>
        </Router>
      </WalkthroughProvider>
    </AuthProvider>
  );
}

export default App;