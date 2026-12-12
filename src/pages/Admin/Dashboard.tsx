import React from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard,
  Briefcase,
  Settings,
  MessageSquare,
  CreditCard,
  Phone,
  HelpCircle,
  LogOut,
  ChevronRight,
  ExternalLink,
  Menu,
  X,
  Sliders
} from 'lucide-react';
import ManageProjects from './ManageProjects';
import ManageServices from './ManageServices';
import ManageTestimonials from './ManageTestimonials';
import ManagePricing from './ManagePricing';
import ManageContact from './ManageContact';
import ManageFAQ from './ManageFAQ';
import ManageSettings from './ManageSettings';
import { usePortfolio } from '../../context/PortfolioContext';

const SidebarItem = ({ to, icon: Icon, label, active, onClick }: { to: string, icon: any, label: string, active: boolean, onClick?: () => void }) => (
  <Link
    to={to}
    onClick={onClick}
    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
      active
        ? 'bg-brand text-white shadow-md shadow-brand/20'
        : 'text-ink-muted hover:bg-sand hover:text-ink'
    }`}
  >
    <Icon className="w-5 h-5" />
    <span className="font-semibold text-sm">{label}</span>
    {active && <ChevronRight className="w-4 h-4 ml-auto" />}
  </Link>
);

const AdminDashboard = () => {
  const { logout } = useAuth();
  const { projects, services, testimonials, isLoading } = usePortfolio();
  const navigate = useNavigate();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-canvas flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-brand/20 border-t-brand rounded-full animate-spin" />
          <p className="text-ink-muted font-medium">Connecting to Firebase...</p>
        </div>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <div className="min-h-screen bg-canvas flex flex-col md:flex-row">
      {/* Mobile Header */}
      <div className="md:hidden bg-surface border-b border-border-warm p-4 flex items-center justify-between sticky top-0 z-50">
        <h2 className="text-xl font-bold text-ink font-heading">Admin Panel</h2>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="text-ink p-2 hover:bg-sand rounded-lg">
          {isSidebarOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`
        fixed inset-0 z-40 md:relative md:z-0 w-64 bg-surface border-r border-border-warm p-6 flex flex-col transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="mb-8 hidden md:block">
          <h2 className="text-xl font-extrabold text-ink font-heading">Admin Panel</h2>
          <p className="text-xs text-ink-subtle font-medium">Portfolio Management</p>
        </div>

        <nav className="space-y-1.5 flex-grow">
          <SidebarItem
            to="/admin"
            icon={LayoutDashboard}
            label="Dashboard"
            active={location.pathname === '/admin'}
            onClick={closeSidebar}
          />
          <SidebarItem
            to="/admin/projects"
            icon={Briefcase}
            label="Projects"
            active={location.pathname === '/admin/projects'}
            onClick={closeSidebar}
          />
          <SidebarItem
            to="/admin/services"
            icon={Sliders}
            label="Services"
            active={location.pathname === '/admin/services'}
            onClick={closeSidebar}
          />
          <SidebarItem
            to="/admin/testimonials"
            icon={MessageSquare}
            label="Testimonials"
            active={location.pathname === '/admin/testimonials'}
            onClick={closeSidebar}
          />
          <SidebarItem
            to="/admin/pricing"
            icon={CreditCard}
            label="Pricing"
            active={location.pathname === '/admin/pricing'}
            onClick={closeSidebar}
          />
          <SidebarItem
            to="/admin/faq"
            icon={HelpCircle}
            label="FAQ"
            active={location.pathname === '/admin/faq'}
            onClick={closeSidebar}
          />
          <SidebarItem
            to="/admin/contact"
            icon={Phone}
            label="Contact"
            active={location.pathname === '/admin/contact'}
            onClick={closeSidebar}
          />
          <SidebarItem
            to="/admin/settings"
            icon={Settings}
            label="Settings"
            active={location.pathname === '/admin/settings'}
            onClick={closeSidebar}
          />

          <div className="pt-4 mt-4 border-t border-border-warm">
            <Link
              to="/"
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-ink-muted hover:bg-sand hover:text-ink transition-all"
            >
              <ExternalLink className="w-5 h-5" />
              <span className="font-semibold text-sm">View Site</span>
            </Link>
          </div>
        </nav>

        <button
          onClick={handleLogout}
          className="mt-auto flex items-center gap-3 px-4 py-3 rounded-xl text-ink-muted hover:bg-red-50 hover:text-red-600 transition-all cursor-pointer"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-semibold text-sm">Logout</span>
        </button>
      </aside>

      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-ink/30 backdrop-blur-xs z-30 md:hidden"
          onClick={closeSidebar}
        />
      )}

      {/* Main Content */}
      <main className="flex-grow overflow-auto">
        <div className="p-6 md:p-8 max-w-6xl mx-auto">
          <Routes>
            <Route path="/" element={
              <div className="space-y-8 animate-fade-in">
                <div>
                  <h1 className="text-3xl md:text-4xl font-extrabold text-ink mb-2 font-heading">Welcome back, Admin!</h1>
                  <p className="text-ink-muted">Here's what's happening with your portfolio today.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="card-surface p-6 rounded-2xl">
                    <div className="flex items-center gap-3 mb-4 text-brand">
                      <Briefcase className="w-5 h-5" />
                      <h3 className="font-bold text-ink">Projects</h3>
                    </div>
                    <div className="text-3xl font-extrabold text-ink font-heading tabular-nums">{projects.length}</div>
                    <p className="text-xs text-ink-subtle mt-2">All projects live</p>
                  </div>
                  <div className="card-surface p-6 rounded-2xl">
                    <div className="flex items-center gap-3 mb-4 text-emerald-600">
                      <Sliders className="w-5 h-5" />
                      <h3 className="font-bold text-ink">Services</h3>
                    </div>
                    <div className="text-3xl font-extrabold text-ink font-heading tabular-nums">{services.length}</div>
                    <p className="text-xs text-ink-subtle mt-2">Active offerings</p>
                  </div>
                  <div className="card-surface p-6 rounded-2xl">
                    <div className="flex items-center gap-3 mb-4 text-amber-warm">
                      <MessageSquare className="w-5 h-5" />
                      <h3 className="font-bold text-ink">Testimonials</h3>
                    </div>
                    <div className="text-3xl font-extrabold text-ink font-heading tabular-nums">{testimonials.length}</div>
                    <p className="text-xs text-ink-subtle mt-2">Verified reviews</p>
                  </div>
                </div>
              </div>
            } />
            <Route path="/projects" element={<ManageProjects />} />
            <Route path="/services" element={<ManageServices />} />
            <Route path="/testimonials" element={<ManageTestimonials />} />
            <Route path="/pricing" element={<ManagePricing />} />
            <Route path="/faq" element={<ManageFAQ />} />
            <Route path="/contact" element={<ManageContact />} />
            <Route path="/settings" element={<ManageSettings />} />
          </Routes>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
