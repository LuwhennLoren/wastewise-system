import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Areas from "./pages/Areas";
import WasteRecords from "./pages/WasteRecords";
import Collections from "./pages/Collections";

import AdminLayout from "./layouts/AdminLayout";
import ProtectedRoute from "./components/ProtectedRoute";

import Encoder_WasteEntry from "./pages/Encoder_WasteEntry";
import EncoderHome from "./pages/EncoderHome";

function App() {
  const role = localStorage.getItem("role");
  const token = localStorage.getItem("token");
  return (
    <BrowserRouter>
      <Routes>

        {/* LOGIN (NO PROTECTION) */}
        <Route path="/login" element={<Login />} />

        {/* PROTECTED SYSTEM */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <Dashboard />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/areas"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <Areas />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/waste"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <WasteRecords />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/collections"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <Collections />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/encoder-home"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <EncoderHome />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/encoder-waste-entry"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <Encoder_WasteEntry />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;