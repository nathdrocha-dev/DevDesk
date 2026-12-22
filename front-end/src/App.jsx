import { BrowserRouter, Route, Routes } from "react-router-dom";
import Sidebar from "./components/Sidebar.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import PlaceholderPage from "./pages/PlaceholderPage.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Sidebar />

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/tickets" element={<PlaceholderPage title="My Tickets" />} />
        <Route
          path="/team"
          element={<PlaceholderPage title="Team Performance" />}
        />
        <Route
          path="/reports"
          element={<PlaceholderPage title="Reports" />}
        />
        <Route
          path="/analytics"
          element={<PlaceholderPage title="Analytics" />}
        />
        <Route
          path="/settings"
          element={<PlaceholderPage title="Settings" />}
        />
      </Routes>
    </BrowserRouter>
  );
}
