// import { Routes, Route, Navigate } from "react-router-dom";
// import ProtectedRoute from "./ProtectedRoute";
// import RegisterPage from "../../features/auth/pages/RegisterPage";
// import LoginPage from './../../features/auth/pages/LoginPage';
// import DashboardLayout from "../../components/layout/DashboardLayout";
// import DashboardHomePage from "../../pages/dashboard/DashboardHomePage";

// export default function AppRoutes() {
//   return (
//     <Routes>
//       {/* Public */}
//       <Route path="/login" element={<LoginPage />} />
//       <Route path="/register" element={<RegisterPage />} />

//       {/* Protected */}
//       <Route
//         path="/dashboard"
//         element={
//           // <ProtectedRoute>
//           <DashboardLayout />
//           // </ProtectedRoute>
//         }
//       >
//         <Route index element={<DashboardHomePage />} />

//       </Route>

//       {/* Default */}
//       <Route path="*" element={<Navigate to="/dashboard" replace />} />
//     </Routes>
//   );
// }

import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";

// Auth
import LoginPage from "../../features/auth/pages/LoginPage";
import RegisterPage from "../../features/auth/pages/RegisterPage";

// Layout
import DashboardLayout from "../../components/layout/DashboardLayout";

// Dashboard Pages
import DashboardHomePage from "../../pages/dashboard/DashboardHomePage";

// Tickets
import TicketListPage from "../../pages/tickets/TicketListPage";
import TicketDetailPage from "../../pages/tickets/TicketDetailPage";
import ChatListPage from "../../components/chat/ChatListPage";
// import { ChatDetailPage } from "../../features";

// Chat
// import ChatListPage from "../../pages/chat/ChatListPage";
// import ChatDetailPage from "../../pages/chat/ChatDetailPage";


// // Knowledge Base
// import KnowledgeBaseListPage from "../../pages/knowledge-base/KnowledgeBaseListPage";
// import DocumentUploadPage from "../../pages/knowledge-base/DocumentUploadPage";
import KnowledgeBaseListPage from "../../pages/knowledge/KnowledgeBaseListPage";
import DocumentUploadPage from "../../pages/knowledge/DocumentUploadPage";
// import FAQManagerPage from "../../pages/knowledge-base/FAQManagerPage";

// Analytics
import AnalyticsOverviewPage from "../../pages/analytics/AnalyticsOverviewPage";
import ChatInsightsPage from "../../pages/analytics/ChatInsightsPage";
import AISettingsPage from "../../pages/settings/AISettingsPage";
import EscalationRulesPage from "../../pages/settings/EscalationRulesPage";

// AI Settings
// import AISettingsPage from "../../pages/ai/AISettingsPage";
// import EscalationRulesPage from "../../pages/ai/EscalationRulesPage";


// Billing
import SubscriptionPage from "../../pages/billing/SubscriptionPage";
import PaymentHistoryPage from "../../pages/billing/PaymentHistoryPage";
import GeneralSettingsPage from "../../pages/settings/GeneralSettingsPage";
import ProfileSettingsPage from "../../pages/settings/ProfileSettingsPage";
import MembersPage from "../../pages/settings/MembersPage";



export default function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* PROTECTED AREA */}
      <Route
        path="/dashboard"
        element={
          // <ProtectedRoute>
          <DashboardLayout />
          // </ProtectedRoute>
        }
      >
        {/* Dashboard */}
        <Route index element={<DashboardHomePage />} />

        {/* Tickets */}
        <Route path="tickets" element={<TicketListPage />} />
        <Route path="tickets/:ticketId" element={<TicketDetailPage />} />

        {/* Chat */}
        <Route path="chat" element={<ChatListPage />} />
        <Route path="chat/:sessionId" element={<ChatListPage />} />
        {/* <Route path="chat/:sessionId" element={<ChatDetailPage />} /> */}

        {/* Knowledge Base */}
        <Route path="knowledge" element={<KnowledgeBaseListPage />} />
        <Route path="knowledge/upload" element={<DocumentUploadPage />} />
        {/* <Route path="knowledge/faq" element={<FAQManagerPage />} /> */}

        {/* Analytics */}
        <Route path="analytics" element={<AnalyticsOverviewPage />} />
        <Route path="analytics/chat" element={<ChatInsightsPage />} />

        {/* AI */}
        <Route path="ai/settings" element={<AISettingsPage />} />
        <Route path="ai/escalation" element={<EscalationRulesPage />} />

        {/* Billing */}
        <Route path="billing" element={<SubscriptionPage />} />
        <Route path="billing/history" element={<PaymentHistoryPage />} />

        <Route path="settings/general" element={<GeneralSettingsPage />} />
        <Route path="settings/profile" element={<ProfileSettingsPage />} />
        <Route path="settings/members" element={<MembersPage />} />
      </Route>

      {/* Default Redirect */}
      <Route path="*" element={<Navigate to="/dashboard" />} />
    </Routes>
  );
}

