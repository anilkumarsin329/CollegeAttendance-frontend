import { Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import AdminDashboard from "./pages/admin/Dashboard";
import Students from "./pages/admin/Students";
import Teachers from "./pages/admin/Teachers";
import Subjects from "./pages/admin/Subjects";
import Reports from "./pages/admin/Reports";
import TeacherDashboard from "./pages/teacher/Dashboard";
import MarkAttendance from "./pages/teacher/MarkAttendance";
import ViewAttendance from "./pages/teacher/ViewAttendance";
import StudentDashboard from "./pages/student/Dashboard";
import MyAttendance from "./pages/student/MyAttendance";

import QuickLogin from "./pages/admin/QuickLogin";

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/admin/dashboard" element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/students" element={<ProtectedRoute role="admin"><Students /></ProtectedRoute>} />
        <Route path="/admin/teachers" element={<ProtectedRoute role="admin"><Teachers /></ProtectedRoute>} />
        <Route path="/admin/subjects" element={<ProtectedRoute role="admin"><Subjects /></ProtectedRoute>} />
        <Route path="/admin/reports" element={<ProtectedRoute role="admin"><Reports /></ProtectedRoute>} />
        <Route path="/admin/quick-login" element={<ProtectedRoute role="admin"><QuickLogin /></ProtectedRoute>} />

        <Route path="/teacher/dashboard" element={<ProtectedRoute role="teacher"><TeacherDashboard /></ProtectedRoute>} />
        <Route path="/teacher/mark-attendance" element={<ProtectedRoute role="teacher"><MarkAttendance /></ProtectedRoute>} />
        <Route path="/teacher/view-attendance" element={<ProtectedRoute role="teacher"><ViewAttendance /></ProtectedRoute>} />

        <Route path="/student/dashboard" element={<ProtectedRoute role="student"><StudentDashboard /></ProtectedRoute>} />
        <Route path="/student/attendance" element={<ProtectedRoute role="student"><MyAttendance /></ProtectedRoute>} />

        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;
