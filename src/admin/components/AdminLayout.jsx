import { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  HiViewGrid, HiCalendar, HiChat, HiDocumentText, HiLogout,
  HiMenu, HiX, HiUserCircle, HiPhotograph, HiClipboardList, HiCash,
  HiUsers, HiCube, HiChartBar, HiAdjustments, HiOfficeBuilding,
  HiHome, HiUserGroup, HiStar
} from 'react-icons/hi';

const navItems = [
  { label: 'Dashboard', path: '/admin', icon: HiViewGrid },
  { label: 'Reservations', path: '/admin/reservations', icon: HiCalendar },
  { label: 'Rooms', path: '/admin/rooms', icon: HiHome },
  { label: 'Room Categories', path: '/admin/room-categories', icon: HiCube },
  { label: 'Guests', path: '/admin/guests', icon: HiUsers },
  { label: 'Restaurant Orders', path: '/admin/restaurant-orders', icon: HiClipboardList },
  { label: 'Menu', path: '/admin/menu', icon: HiDocumentText },
  { label: 'Tables', path: '/admin/tables', icon: HiOfficeBuilding },
  { label: 'Payments', path: '/admin/payments', icon: HiCash },
  { label: 'Invoices', path: '/admin/invoices', icon: HiDocumentText },
  { label: 'Housekeeping', path: '/admin/housekeeping', icon: HiAdjustments },
  { label: 'Staff', path: '/admin/staff', icon: HiUserGroup },
  { label: 'Gallery', path: '/admin/gallery', icon: HiPhotograph },
  { label: 'Testimonials', path: '/admin/testimonials', icon: HiStar },
  { label: 'Reports', path: '/admin/reports', icon: HiChartBar },
  { label: 'Settings', path: '/admin/settings', icon: HiAdjustments },
];

const user = { name: 'Admin', role: 'owner', email: 'admin@palminn.com' };

export default function AdminLayout() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleLogout = () => {
    localStorage.removeItem('adminUser');
    toast.success('Logged out');
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen flex bg-gray-50">
      <aside className={`fixed md:static inset-y-0 left-0 z-30 bg-white border-r border-gray-200 flex flex-col transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-0 md:w-20'} ${sidebarOpen ? '' : 'overflow-hidden md:overflow-visible'}`}>
        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
          <Link to="/admin" className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-gold to-amber-500 flex items-center justify-center shadow-lg flex-shrink-0">
              <span className="text-white font-heading font-bold text-sm">PI</span>
            </div>
            <div className={`transition-opacity ${sidebarOpen ? 'opacity-100' : 'md:opacity-0'}`}>
              <p className="font-heading font-bold text-olive text-sm leading-tight">Palm Inn</p>
              <p className="text-[10px] text-gray-400 tracking-wider uppercase">Admin Panel</p>
            </div>
          </Link>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-gray-400 hover:text-gray-600 md:block hidden">
            {sidebarOpen ? <HiX size={18} /> : <HiMenu size={18} />}
          </button>
        </div>

        <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.path;
            return (
              <Link key={item.path} to={item.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive ? 'bg-gradient-to-r from-gold/10 to-gold/5 text-gold-dark shadow-sm' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-800'
                }`} title={item.label}
              >
                <Icon className={`text-lg flex-shrink-0 ${isActive ? 'text-gold' : ''}`} />
                <span className={`transition-opacity ${sidebarOpen ? 'opacity-100' : 'md:hidden'}`}>{item.label}</span>
                {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-gold" />}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-gray-100">
          <div className="flex items-center gap-3 px-3 py-2 mb-2">
            <HiUserCircle className="text-2xl text-gray-400" />
            <div className={`transition-opacity ${sidebarOpen ? 'opacity-100' : 'md:hidden'}`}>
              <p className="text-sm font-medium text-gray-700 leading-tight">{user.name}</p>
              <p className="text-[10px] text-gray-400 capitalize">{user.role}</p>
            </div>
          </div>
          <button onClick={handleLogout} className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition-all">
            <HiLogout className="text-xl" />
            <span className={`transition-opacity ${sidebarOpen ? 'opacity-100' : 'md:hidden'}`}>Logout</span>
          </button>
        </div>
      </aside>

      {sidebarOpen && <div className="fixed inset-0 bg-black/20 z-20 md:hidden" onClick={() => setSidebarOpen(false)} />}

      <main className="flex-1 min-w-0">
        <header className="bg-white border-b border-gray-200 px-4 md:px-6 py-3 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-gray-500 hover:text-gray-700 md:hidden">
              <HiMenu size={22} />
            </button>
            <h2 className="text-sm font-medium text-gray-500 hidden md:block">
              {navItems.find((n) => n.path === pathname)?.label || 'Dashboard'}
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-400 hidden sm:block">{user.email} · <span className="text-gold font-medium capitalize">{user.role}</span></span>
            <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center">
              <HiUserCircle className="text-xl text-gold" />
            </div>
          </div>
        </header>
        <div className="p-4 md:p-6 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
