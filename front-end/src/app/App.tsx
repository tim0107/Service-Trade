import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "../features/auth/routes/LoginPage";
import RegisterPage from "../features/auth/routes/RegisterPage.tsx";
import ProfilePage from "../features/auth/routes/ProfilePage";
import EditProfilePage from "../features/auth/routes/EditProfilePage";
import ChangePasswordPage from "../features/auth/routes/ChangePasswordPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/profile/edit" element={<EditProfilePage />} />
        <Route path="/profile/password" element={<ChangePasswordPage />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
