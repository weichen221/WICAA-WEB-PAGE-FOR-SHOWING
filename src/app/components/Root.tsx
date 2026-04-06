import { Outlet, Link, useLocation } from "react-router";
import { Home, ClipboardList, BarChart3, Menu, X } from "lucide-react";
import { useState } from "react";
import logoImage from "../../assets/c6789ea0e958b8f2913ba3329bde83fec841ae94.png";

export default function Root() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { path: "/", label: "About", icon: Home },
    { path: "/survey", label: "Community Survey", icon: ClipboardList },
    { path: "/results", label: "Results", icon: BarChart3 },
  ];

  const isActive = (path: string) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#FFF8E7' }}>
      {/* Header */}
      <header className="shadow-sm sticky top-0 z-50" style={{ backgroundColor: 'white' }}>
        <div className="px-4 py-3 flex items-center justify-between">
          <img src={logoImage} alt="Community Savers" className="h-10" />
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 rounded-lg hover:bg-accent transition-colors"
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <X size={24} style={{ color: '#5C3D2E' }} />
            ) : (
              <Menu size={24} style={{ color: '#5C3D2E' }} />
            )}
          </button>
        </div>

        {/* Mobile Slide-out Menu */}
        <div
          className={`fixed inset-y-0 right-0 w-64 shadow-2xl transform transition-transform duration-300 ease-in-out ${
            menuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          style={{ top: '64px', backgroundColor: '#FFFBF0' }}
        >
          <nav className="p-4">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-all ${
                    active
                      ? 'font-semibold'
                      : 'opacity-70 hover:opacity-100'
                  }`}
                  style={{
                    backgroundColor: active ? '#F4B41A' : 'transparent',
                    color: '#5C3D2E',
                  }}
                >
                  <Icon size={20} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* External Link */}
          <div className="px-4 mt-6 pt-6 border-t border-gray-200">
            <a
              href="https://communitysavers.net/savers-groups/women-in-community-action-arbourthorne-wicaa/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm opacity-70 hover:opacity-100 transition-opacity"
              style={{ color: '#5C3D2E' }}
            >
              Visit Community Savers Website →
            </a>
          </div>
        </div>

        {/* Overlay */}
        {menuOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-30 z-40"
            style={{ top: '64px' }}
            onClick={() => setMenuOpen(false)}
          />
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Bottom Navigation */}
      <nav className="sticky bottom-0 z-40 shadow-[0_-2px_10px_rgba(0,0,0,0.05)]" style={{ backgroundColor: 'white', borderTop: '1px solid #F4B41A20' }}>
        <div className="flex justify-around items-center py-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all ${
                  active ? 'font-semibold' : 'opacity-60'
                }`}
                style={{
                  color: active ? '#F4B41A' : '#5C3D2E',
                }}
              >
                <Icon size={24} />
                <span className="text-xs">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
