// frontend/src/App.tsx
import React from "react";
import { Routes, Route, Navigate, Link, useNavigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/DashboardPage";
import AdminPage from "./pages/AdminPage";
import { useAuth } from "./context/AuthContext";

const App: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-pink-50 via-slate-100 to-purple-50">
      <header className="bg-white/80 backdrop-blur shadow-sm px-4 md:px-8 py-3 flex justify-between items-center">
        <Link to="/" className="font-bold text-xl text-pink-700 tracking-tight">
          Sweet Shop
        </Link>
        <nav className="flex flex-wrap items-center gap-3 text-sm md:text-base">
          {user ? (
            <>
              <span className="text-slate-700">
                {user.name}{" "}
                <span className="text-xs text-slate-500">({user.role})</span>
              </span>
              <Link
                to="/"
                className="text-slate-700 hover:text-pink-700 transition"
              >
                Dashboard
              </Link>
              {user.role === "admin" && (
                <Link
                  to="/admin"
                  className="text-slate-700 hover:text-pink-700 transition"
                >
                  Admin
                </Link>
              )}
              <button
                onClick={handleLogout}
                className="bg-pink-600 hover:bg-pink-700 text-white px-3 py-1 rounded-full text-sm font-medium transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-slate-700 hover:text-pink-700 transition"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="text-slate-700 hover:text-pink-700 transition"
              >
                Register
              </Link>
            </>
          )}
        </nav>
      </header>

      <main className="px-4 md:px-8 py-6">
        <div className="max-w-5xl mx-auto">
          <Routes>
            <Route
              path="/"
              element={user ? <DashboardPage /> : <Navigate to="/login" />}
            />
            <Route
              path="/admin"
              element={
                user && user.role === "admin" ? (
                  <AdminPage />
                ) : (
                  <Navigate to="/" />
                )
              }
            />
            <Route
              path="/login"
              element={!user ? <LoginPage /> : <Navigate to="/" />}
            />
            <Route
              path="/register"
              element={!user ? <RegisterPage /> : <Navigate to="/" />}
            />
          </Routes>
        </div>
      </main>
    </div>
  );
};

export default App;
