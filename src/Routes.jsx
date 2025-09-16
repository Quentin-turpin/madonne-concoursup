import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
// Add your imports here
import CompetitionDetailsRegistration from "pages/competition-details-registration";
import AdminLogin from "pages/admin-login";
import AdminDashboard from "pages/admin-dashboard";
import CandidateCompetitionInterface from "pages/candidate-competition-interface";
import JuryCorrectionInterface from "pages/jury-correction-interface";
import CompetitionCreationWizard from "pages/competition-creation-wizard";
import ResultsDashboardAnalytics from "pages/results-dashboard-analytics";
import PublicCompetitionCatalog from "pages/public-competition-catalog";
import CandidateResultsPortal from "pages/candidate-results-portal";
import CandidateManagementDashboard from "pages/candidate-management-dashboard";
import AssessmentModuleConfiguration from "pages/assessment-module-configuration";
import NotFound from "pages/NotFound";

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your routes here */}
        <Route path="/" element={<AdminLogin />} />
        <Route path="/competition-details-registration" element={<CompetitionDetailsRegistration />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/candidate-competition-interface" element={<CandidateCompetitionInterface />} />
        <Route path="/jury-correction-interface" element={<JuryCorrectionInterface />} />
        <Route path="/competition-creation-wizard" element={<CompetitionCreationWizard />} />
        <Route path="/results-dashboard-analytics" element={<ResultsDashboardAnalytics />} />
        <Route path="/public-competition-catalog" element={<PublicCompetitionCatalog />} />
        <Route path="/candidate-results-portal" element={<CandidateResultsPortal />} />
        <Route path="/candidate-management-dashboard" element={<CandidateManagementDashboard />} />
        <Route path="/assessment-module-configuration" element={<AssessmentModuleConfiguration />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;