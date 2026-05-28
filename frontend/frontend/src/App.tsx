import { Navigate, Route, Routes } from "react-router-dom";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { DashboardLayout } from "./layouts/DashboardLayout";
import { CarEntryPage } from "./pages/CarEntryPage";
import { CarExitPage } from "./pages/CarExitPage";
import { DashboardPage } from "./pages/DashboardPage";
import { EditParkingPage } from "./pages/EditParkingPage";
import { LoginPage } from "./pages/LoginPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { RegisterParkingPage } from "./pages/RegisterParkingPage";
import { ReportsPage } from "./pages/ReportsPage";
import { SignupPage } from "./pages/SignupPage";
import { ViewParkingPage } from "./pages/ViewParkingPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/login" element={<LoginPage />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/parkings" element={<ViewParkingPage />} />
          <Route path="/entries/new" element={<CarEntryPage />} />
          <Route path="/entries/exit" element={<CarExitPage />} />
          <Route path="/reports" element={<ReportsPage />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
        <Route element={<DashboardLayout />}>
          <Route path="/parkings/new" element={<RegisterParkingPage />} />
          <Route path="/parkings/:id/edit" element={<EditParkingPage />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
