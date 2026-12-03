import React, { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./store";
import Layout from "./components/layout/Layout";
import ErrorBoundary from "./components/common/ErrorBoundary";
import LoadingSkeleton from "./components/common/LoadingSkeleton";

const Home = lazy(() => import("./pages/Home"));
const ExamPage = lazy(() => import("./pages/ExamPage"));
const ResultPage = lazy(() => import("./pages/ResultPage"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Subjects = lazy(() => import("./pages/Subjects"));
const HumanBody = lazy(() => import("./pages/HumanBody"));
const Physics = lazy(() => import("./pages/Physics"));
const Chemistry = lazy(() => import("./pages/Chemistry"));
const ComputerScience = lazy(() => import("./pages/ComputerScience"));
const Practice = lazy(() => import("./pages/Practice"));
const History = lazy(() => import("./pages/History"));
const Leaderboard = lazy(() => import("./pages/Leaderboard"));
const Contact = lazy(() => import("./pages/Contact"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsOfService = lazy(() => import("./pages/TermsOfService"));
const NotFound = lazy(() => import("./pages/NotFound"));
const AuthCallback = lazy(() => import("./pages/AuthCallback"));
const AdminPage = lazy(() => import("./pages/AdminPage"));
import { AdminRoute } from "./components/auth/AdminRoute";
import { ProtectedRoute } from "./components/auth/ProtectedRoute";

export default function App() {
  return (
    <ErrorBoundary>
      <Provider store={store}>
        <BrowserRouter>
          <Suspense fallback={<LoadingSkeleton />}>
            <Routes>
              <Route path="/" element={<Layout />}>
                <Route index element={<Home />} />
                <Route
                  path="configure"
                  element={<Navigate to="/practice" replace />}
                />
                <Route path="exam/:quizId" element={<ExamPage />} />
                <Route path="result/:resultId" element={<ResultPage />} />
                <Route
                  path="dashboard"
                  element={
                    <ProtectedRoute>
                      <Dashboard />
                    </ProtectedRoute>
                  }
                />
                <Route path="subjects" element={<Subjects />} />
                <Route path="human-body" element={<HumanBody />} />
                <Route path="human-body/:organId" element={<HumanBody />} />
                <Route path="physics" element={<Physics />} />
                <Route path="physics/:topicId" element={<Physics />} />
                <Route path="chemistry" element={<Chemistry />} />
                <Route path="chemistry/:topicId" element={<Chemistry />} />
                <Route path="computer-science" element={<ComputerScience />} />
                <Route
                  path="computer-science/:topicId"
                  element={<ComputerScience />}
                />
                <Route path="practice" element={<Practice />} />
                <Route path="leaderboard" element={<Leaderboard />} />
                <Route
                  path="history"
                  element={
                    <ProtectedRoute>
                      <History />
                    </ProtectedRoute>
                  }
                />
                <Route path="contact" element={<Contact />} />
                <Route path="privacy" element={<PrivacyPolicy />} />
                <Route
                  path="privacy-policy"
                  element={<Navigate to="/privacy" replace />}
                />
                <Route path="terms" element={<TermsOfService />} />
                <Route
                  path="terms-of-service"
                  element={<Navigate to="/terms" replace />}
                />
                <Route path="auth/callback" element={<AuthCallback />} />
                <Route
                  path="admin"
                  element={
                    <AdminRoute>
                      <AdminPage />
                    </AdminRoute>
                  }
                />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </Suspense>
        </BrowserRouter>
      </Provider>
    </ErrorBoundary>
  );
}
