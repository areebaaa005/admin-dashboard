import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { 
  LayoutDashboard, Users, CreditCard, Settings, 
  LogOut, ChevronRight, Menu, X, Power
} from "lucide-react";

function Sidebar() {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [isLoggedOut, setIsLoggedOut] = useState(false);

  const menu = [
    { name: "Dashboard", path: "/", icon: <LayoutDashboard size={20} /> },
    { name: "Users", path: "/users", icon: <Users size={20} /> },
    { name: "Transactions", path: "/transactions", icon: <CreditCard size={20} /> },
    { name: "Settings", path: "/settings", icon: <Settings size={20} /> },
  ];

  const handleLogout = () => {
    if (window.confirm("Khatam shud? Are you sure you want to exit?")) {
      localStorage.clear();
      sessionStorage.clear();
      
      // Pehle close karne ki koshish
      window.open('', '_self', ''); 
      window.close();

      // Agar close na ho (jo ke ho raha hai), toh overlay dikha do
      setIsLoggedOut(true);
    }
  };

  // AGAR LOGOUT HO GAYA HAI TO YEH SCREEN DIKHAO
  if (isLoggedOut) {
    return (
      <div className="fixed inset-0 z-[9999] bg-[#0f172a] flex flex-col items-center justify-center text-center p-6">
        <div className="w-20 h-20 bg-red-500/20 text-red-500 rounded-full flex items-center justify-center mb-6 animate-pulse">
          <Power size={40} />
        </div>
        <h1 className="text-3xl font-bold text-white mb-2">Session Terminated</h1>
        <p className="text-gray-400 max-w-sm mb-8">
          Security protocols ki wajah se browser window automatic close nahi ho saki. 
          Baraye meharbani is tab ko manual close kar dein.
        </p>
        <button 
          onClick={() => window.location.href = 'https://www.google.com'}
          className="px-8 py-3 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all"
        >
          Go to Home
        </button>
      </div>
    );
  }

  return (
    <>
      <button
        className="fixed top-6 left-4 z-[60] md:hidden p-2 bg-blue-600 text-white rounded-lg shadow-lg"
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>

      {open && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[40] md:hidden" onClick={() => setOpen(false)} />
      )}

      <aside className={`fixed md:static z-[50] w-72 h-screen bg-[#0f172a] border-r border-gray-800 text-gray-300 p-6 flex flex-col transform transition-all duration-300 ease-in-out ${open ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}>
        <div className="flex items-center gap-3 mb-12 px-2">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-500/20">A</div>
          <h1 className="text-xl font-bold text-white tracking-tight">Admin<span className="text-blue-500">Hub</span></h1>
        </div>

        <div className="flex-1 space-y-2">
          <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-4 px-2">Main Menu</p>
          {menu.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link key={item.path} to={item.path} onClick={() => setOpen(false)} className={`group flex items-center justify-between p-3.5 rounded-xl transition-all duration-200 ${isActive ? "bg-blue-600/10 text-blue-500 font-semibold border-r-4 border-blue-600" : "hover:bg-gray-800/50 hover:text-white"}`}>
                <div className="flex items-center gap-3">
                  <span className={`${isActive ? "text-blue-500" : "text-gray-400 group-hover:text-white"}`}>{item.icon}</span>
                  <span className="text-[15px]">{item.name}</span>
                </div>
                {isActive && <ChevronRight size={16} className="text-blue-500" />}
              </Link>
            );
          })}
        </div>

        <div className="mt-auto pt-6 border-t border-gray-800">
          <button onClick={handleLogout} className="flex items-center gap-3 p-3 w-full rounded-xl text-gray-400 hover:bg-red-500/10 hover:text-red-500 transition-all duration-200">
            <LogOut size={20} />
            <span className="text-[15px] font-medium">Logout</span>
          </button>
          <div className="mt-6 p-4 bg-gray-800/40 rounded-2xl border border-gray-700/50">
            <p className="text-xs text-gray-500">Logged in as:</p>
            <p className="text-sm font-semibold text-white truncate">areeba@gmail.com</p>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;