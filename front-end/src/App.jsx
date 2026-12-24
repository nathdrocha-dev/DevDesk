import { BrowserRouter, Route, Routes } from "react-router-dom";
import Sidebar from "./components/Sidebar.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import PlaceholderPage from "./pages/PlaceholderPage.jsx";
import Tickets from "./pages/Tickets.jsx";
import NewTicket from "./pages/NewTicket.jsx";
import TicketDetails from "./pages/TicketDetails.jsx";
import { TicketsProvider } from "./context/TicketsContext.jsx";

export default function App() {
  return (
    <TicketsProvider>
      <BrowserRouter>
        <Sidebar />

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/tickets" element={<Tickets />} />
          <Route path="/tickets/new" element={<NewTicket />} />
          <Route path="/tickets/:id" element={<TicketDetails />} />
          <Route
            path="/team"
            element={<PlaceholderPage title="Equipe" />}
          />
          <Route
            path="/reports"
            element={<PlaceholderPage title="Relatórios" />}
          />
          <Route
            path="/analytics"
            element={<PlaceholderPage title="Análises" />}
          />
          <Route
            path="/settings"
            element={<PlaceholderPage title="Configurações" />}
          />
        </Routes>
      </BrowserRouter>
    </TicketsProvider>
  );
}
