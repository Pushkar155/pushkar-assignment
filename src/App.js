import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import DashboardLayout from "./components/layout/DashboardLayout";
import KnowledgeBasePage from "./features/knowledgeBase/pages/KnowledgeBasePage";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./features/login/pages/Login";
import "antd/dist/reset.css";

function App() {
  return (
    <div className="App">
      <Toaster position="top-center" reverseOrder={false} />

      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route
            path="/"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <KnowledgeBasePage />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
