import { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Calendar, Users, LayoutDashboard, LogOut, Award, User, Menu, X, Home } from 'lucide-react';
import BrandLogo from '../components/BrandLogo';

const DashboardLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const closeMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const navLinkClass = (isActive) =>
    `flex items-center space-x-3 p-3 rounded-xl transition-all group ${
      isActive
        ? 'bg-primary-500/15 text-primary-400 font-semibold border-l-4 border-primary-400'
        : 'text-gray-300 hover:text-white hover:bg-dark-800'
    }`;

  const iconClass = (isActive) =>
    isActive ? 'text-primary-400' : 'text-gray-400 group-hover:text-primary-400';

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Mobile Menu Backdrop */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
          onClick={closeMenu}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:static inset-y-0 left-0 z-50 w-64 bg-dark-900 text-white flex flex-col transform transition-transform duration-300 ease-in-out shadow-xl ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="p-5 border-b border-dark-800 flex items-center justify-between gap-2">
          <Link to="/" onClick={closeMenu} className="min-w-0">
            <BrandLogo
              variant="dark"
              subtitle="Event & EDC Portal"
              showSubtitle={true}
              size="sm"
            />
          </Link>
          <button onClick={closeMenu} className="md:hidden text-gray-400 hover:text-white p-1">
            <X size={22} />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
          <Link to="/" onClick={closeMenu} className={navLinkClass(location.pathname === '/')}>
            <Home size={19} className={iconClass(location.pathname === '/')} />
            <span>Go to Website</span>
          </Link>

          <Link
            to="/dashboard"
            onClick={closeMenu}
            className={navLinkClass(location.pathname === '/dashboard')}
          >
            <LayoutDashboard size={19} className={iconClass(location.pathname === '/dashboard')} />
            <span>Dashboard</span>
          </Link>

          <Link
            to="/dashboard/events"
            onClick={closeMenu}
            className={navLinkClass(location.pathname.startsWith('/dashboard/events'))}
          >
            <Calendar size={19} className={iconClass(location.pathname.startsWith('/dashboard/events'))} />
            <span>Browse Events</span>
          </Link>

          {user?.role === 'STUDENT' && (
            <Link
              to="/dashboard/certificates"
              onClick={closeMenu}
              className={navLinkClass(location.pathname.startsWith('/dashboard/certificates'))}
            >
              <Award size={19} className={iconClass(location.pathname.startsWith('/dashboard/certificates'))} />
              <span>Certificates</span>
            </Link>
          )}

          {(user?.role === 'COMMITTEE_HEAD' || user?.role === 'SUPER_ADMIN') && (
            <Link
              to="/dashboard/manage"
              onClick={closeMenu}
              className={navLinkClass(location.pathname.startsWith('/dashboard/manage'))}
            >
              <Users size={19} className={iconClass(location.pathname.startsWith('/dashboard/manage'))} />
              <span>Manage Events</span>
            </Link>
          )}

          <div className="pt-3 mt-3 border-t border-dark-800">
            <Link
              to="/dashboard/profile"
              onClick={closeMenu}
              className={navLinkClass(location.pathname.startsWith('/dashboard/profile'))}
            >
              <div className="w-6 h-6 rounded-full bg-primary-500/20 text-primary-400 flex items-center justify-center shrink-0">
                <User size={14} />
              </div>
              <span>My Profile</span>
            </Link>
          </div>
        </nav>

        <div className="p-4 border-t border-dark-800">
          <button
            onClick={handleLogout}
            className="flex items-center space-x-3 p-3 w-full rounded-xl hover:bg-red-500/10 text-gray-400 hover:text-red-400 transition-colors"
          >
            <LogOut size={19} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center px-4 md:px-8 shadow-sm shrink-0">
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="mr-4 md:hidden text-gray-500 hover:text-gray-700"
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
          <div className="flex-1 flex justify-between items-center min-w-0">
            <div className="min-w-0">
              <h1 className="font-display text-lg md:text-xl font-bold text-gray-900 truncate">
                Welcome, {user?.name || 'User'}
              </h1>
              <p className="text-xs text-gray-500 hidden sm:block">
                CampusSync — Campus Event &amp; EDC Management Portal
              </p>
            </div>
            <div className="flex items-center space-x-4 shrink-0 ml-4">
              <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-gradient-to-tr from-primary-100 to-primary-200 text-primary-700 font-bold flex items-center justify-center shadow-inner text-sm md:text-base border border-primary-200">
                {user?.name?.charAt(0)?.toUpperCase() || 'U'}
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <div className="flex-1 overflow-y-auto bg-gray-50 flex flex-col">
          <div className="p-4 md:p-8 flex-1">
            <Outlet />
          </div>
          <footer className="py-4 text-center text-sm text-gray-400 border-t border-gray-200/60 shrink-0 mt-auto">
            &copy; {new Date().getFullYear()} Arpit Website &amp; App Studio
          </footer>
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
