import React, { useState } from 'react';
import { Outlet, NavLink, Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  FolderTree, 
  Award, 
  Mail, 
  Building, 
  LogOut, 
  ChevronRight, 
  Menu, 
  X, 
  ExternalLink,
  ShieldCheck,
  User,
  Plus,
  Settings
} from 'lucide-react';
import Logo from '../components/common/Logo';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { toast, Toaster } from 'sonner';

export default function AdminLayout() {
  const { user, profile, isAdmin, signOut, loading } = useAuth();
  const { enquiries } = useData();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const newEnquiriesCount = enquiries.filter(e => e.status === 'New').length;

  const handleLogout = async () => {
    try {
      await signOut();
      toast.success('Logged out successfully');
      navigate('/admin/login');
    } catch (err) {
      toast.error('Logout error: ' + err.message);
    }
  };

  const navItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Products', path: '/admin/products', icon: Package },
    { name: 'Categories', path: '/admin/categories', icon: FolderTree },
    { name: 'Certifications', path: '/admin/certifications', icon: Award },
    { 
      name: 'Enquiries', 
      path: '/admin/enquiries', 
      icon: Mail,
      badge: newEnquiriesCount > 0 ? newEnquiriesCount : null 
    },
    { name: 'Company Profile', path: '/admin/company-profile', icon: Building },
    { name: 'Settings', path: '/admin/settings', icon: Settings },
  ];

  // Derive page title from path
  const currentNav = navItems.find(item => location.pathname === item.path || (item.path !== '/admin/dashboard' && location.pathname.startsWith(item.path)));
  const pageTitle = currentNav?.name || 'Admin CMS';

  return (
    <div className="min-h-screen bg-brand-bg flex text-brand-text">
      
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-brand-border flex flex-col justify-between transition-transform duration-300 lg:static lg:translate-x-0 shadow-[1px_0_4px_rgba(41,39,37,0.03)] ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          {/* Sidebar Header */}
          <div className="h-20 flex items-center justify-between px-4 sm:px-5 border-b border-brand-border bg-gradient-to-b from-white to-brand-bg/30">
            <Logo size="sm" />
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:text-brand-text skeuo-btn-light"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Action Button */}
          <div className="p-4 border-b border-brand-border/60">
            <Link
              to="/admin/products/add"
              onClick={() => setSidebarOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl skeuo-btn-accent text-xs font-semibold active:scale-[0.98]"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Product</span>
            </Link>
          </div>

          {/* Nav List with tactile interaction */}
          <nav className="p-4 space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path || (item.path !== '/admin/dashboard' && location.pathname.startsWith(item.path));

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-[#F5ECE6] text-brand-accent font-bold border border-[#B96840]/30 shadow-[inset_0_1.5px_2px_rgba(185,104,64,0.08),0_1px_0_rgba(255,255,255,0.9)]'
                      : 'text-slate-600 hover:bg-brand-bgSecondary hover:text-brand-text border border-transparent hover:border-brand-border/70 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-brand-accent' : 'text-slate-400'}`} />
                    <span>{item.name}</span>
                  </div>

                  {item.badge && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#B96840] text-white shadow-xs">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer with user info & logout */}
        <div className="p-4 border-t border-brand-border space-y-3 bg-gradient-to-t from-brand-bg/40 to-white">
          <div className="flex items-center gap-3 p-2 rounded-xl bg-white border border-brand-border/70 skeuo-badge">
            <div className="w-8 h-8 rounded-full bg-[#292725] text-white flex items-center justify-center text-xs font-bold uppercase shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_1px_2px_rgba(41,39,37,0.15)]">
              {user?.email?.charAt(0) || 'A'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-brand-text truncate">
                {user?.email || 'Administrator'}
              </p>
              <p className="text-[10px] text-brand-muted font-medium capitalize">
                {isAdmin ? 'System Admin' : 'Editor'}
              </p>
            </div>
          </div>

          <div className="pt-2 border-t border-brand-border/60 flex items-center justify-between">
            <Link
              to="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 text-xs text-brand-muted hover:text-brand-accent transition-colors px-2 py-1 rounded-lg hover:bg-white"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Live Site</span>
            </Link>

            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-600 hover:text-rose-700 transition-colors p-1.5 rounded-lg hover:bg-rose-50 active:scale-95"
              title="Sign Out"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Navbar */}
        <header className="h-20 bg-white/95 backdrop-blur-md border-b border-brand-border px-4 sm:px-8 flex items-center justify-between sticky top-0 z-30 shadow-[0_1px_2px_rgba(41,39,37,0.02),inset_0_1px_0_rgba(255,255,255,0.95)]">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl text-brand-text skeuo-btn-light"
            >
              <Menu className="w-6 h-6" />
            </button>

            {/* Breadcrumb / Title */}
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-xs text-brand-muted truncate">
                <span className="hidden sm:inline">SS Technology CMS</span>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400 flex-shrink-0 hidden sm:inline" />
                <span className="text-brand-text font-semibold truncate">{pageTitle}</span>
              </div>
              <h2 className="text-base sm:text-xl font-extrabold text-brand-text truncate">
                {pageTitle}
              </h2>
            </div>
          </div>

          {/* Right Header Controls */}
          <div className="flex items-center gap-3">
            <Link
              to="/"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl skeuo-btn-light text-xs font-semibold active:scale-[0.98]"
            >
              <ExternalLink className="w-3.5 h-3.5 text-brand-accent" />
              <span>View Public Website</span>
            </Link>

            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl skeuo-btn-light hover:text-rose-600 text-xs font-semibold active:scale-[0.98]"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>

      <Toaster position="top-right" richColors closeButton />
    </div>
  );
}
