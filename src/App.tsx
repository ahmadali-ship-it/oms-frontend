import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { MainLayout } from "./components/layout";

import PrivateRoute from "./components/auth/PrivateRoute";
import AdminRoute from "./components/auth/AdminRoute";
import DashboardRouter from "./components/auth/DashboardRouter";

import Login from "./pages/Login";
import EmployeeDirectory from "./pages/EmployeeDirectory";
import EmployeeDetails from "./pages/EmployeeDetails";
import EmployeeForm from "./pages/EmployeeForm";
import MyProfile from "./pages/MyProfile";
import NotFound from "./pages/NotFound";

const App = () => (
  <BrowserRouter>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <Routes>
          {/* Public: Login page */}
          <Route path="/login" element={<Login />} />
          
          {/* Protected: All logged-in users */}
          <Route
            element={
              <PrivateRoute>
                <MainLayout />
              </PrivateRoute>
            }
          >
            {/* Dashboard - shows different content for admin vs employee */}
            <Route path="/dashboard" element={<DashboardRouter />} />
            
            {/* Employee Directory - everyone can view */}
            <Route path="/employees" element={<EmployeeDirectory />} />
            
            {/* Employee Details - everyone can view */}
            <Route path="/employees/:id" element={<EmployeeDetails />} />
            
            {/* My Profile - everyone can edit their own */}
            <Route path="/profile" element={<MyProfile />} />
            
            {/* Admin Only: Create new employee */}
            <Route
              path="/employees/new"
              element={
                <AdminRoute>
                  <EmployeeForm />
                </AdminRoute>
              }
            />
            
            {/* Admin Only: Edit any employee */}
            <Route
  path="/employees/:id/edit"
  element={<EmployeeForm />}
/>

          </Route>
          
          {/* Redirect root to dashboard */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          
          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </TooltipProvider>
    </AuthProvider>
  </BrowserRouter>
);

export default App;
