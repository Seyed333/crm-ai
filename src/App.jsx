import { HashRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import AppShell from './layouts/AppShell';
import Dashboard from './pages/Dashboard';
import Inbox from './pages/Inbox';
import Customers from './pages/Customers';
import CustomerProfile from './pages/CustomerProfile';
import Pipeline from './pages/Pipeline';
import Tasks from './pages/Tasks';
import Automation from './pages/Automation';
import SLA from './pages/SLA';
import Reports from './pages/Reports';
import Tickets from './pages/Tickets';
import Integrations from './pages/Integrations';
import Settings from './pages/Settings';

export default function App() {
  return (
    <ThemeProvider>
      <HashRouter>
        <Routes>
          <Route element={<AppShell />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/inbox" element={<Inbox />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/customers/:id" element={<CustomerProfile />} />
            <Route path="/pipeline" element={<Pipeline />} />
            <Route path="/tasks" element={<Tasks />} />
            <Route path="/automation" element={<Automation />} />
            <Route path="/sla" element={<SLA />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/tickets" element={<Tickets />} />
            <Route path="/integrations" element={<Integrations />} />
            <Route path="/settings" element={<Settings />} />
          </Route>
        </Routes>
      </HashRouter>
    </ThemeProvider>
  );
}
