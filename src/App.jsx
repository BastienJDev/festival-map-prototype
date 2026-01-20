import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import MapPage from './pages/MapPage';
import StaffPage from './pages/StaffPage';
import AnalyticsPage from './pages/AnalyticsPage';
import PlaceholderPage from './pages/PlaceholderPage';
import './App.css';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);
  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <Router>
      <div className={`app ${sidebarOpen ? '' : 'sidebar-collapsed'}`}>
        <Sidebar
          isOpen={sidebarOpen}
          mobileOpen={mobileMenuOpen}
          onToggle={toggleSidebar}
          onMobileClose={closeMobileMenu}
        />
        <main className="main-content">
          <Header onMenuClick={toggleMobileMenu} sidebarOpen={sidebarOpen} />
          <div className="page-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/map" element={<MapPage />} />
              <Route path="/staff" element={<StaffPage />} />
              <Route path="/alerts" element={<PlaceholderPage title="Alertes" />} />
              <Route path="/analytics" element={<AnalyticsPage />} />
              <Route path="/messages" element={<PlaceholderPage title="Messages" />} />
              <Route path="/settings" element={<PlaceholderPage title="Configuration" />} />
            </Routes>
          </div>
        </main>

        {/* Mobile overlay */}
        {mobileMenuOpen && (
          <div className="mobile-overlay" onClick={closeMobileMenu} />
        )}
      </div>
    </Router>
  );
}

export default App;
