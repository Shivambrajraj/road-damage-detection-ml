import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();
  // State to track if the mobile menu is open or closed
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // A quick helper function to close the menu when a link is clicked
  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <nav className="bg-slate-800 text-white shadow-md relative z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <div className="font-bold text-xl tracking-wider shrink-0">
            <Link to="/" onClick={closeMenu}>RoadGuard AI</Link>
          </div>
          
          {/* Desktop Menu (Hidden on mobile) */}
          <div className="hidden md:flex space-x-6 items-center">
            <Link to="/" className="hover:text-blue-400 transition-colors">Home</Link>
            
            {user ? (
              <>
                <Link to="/upload" className="hover:text-blue-400 transition-colors">Report Damage</Link>
                <Link to="/dashboard" className="hover:text-blue-400 transition-colors">Dashboard</Link>
                <button 
                  onClick={logout} 
                  className="bg-red-500 hover:bg-red-600 px-4 py-1 rounded text-sm font-semibold transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:text-blue-400 transition-colors">Login</Link>
                <Link to="/register" className="bg-blue-600 hover:bg-blue-700 px-4 py-1 rounded text-sm font-semibold transition-colors">
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button (Hamburger) */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-300 hover:text-white focus:outline-none text-2xl"
            >
              {isMobileMenuOpen ? "✕" : "☰"}
            </button>
          </div>
          
        </div>
      </div>

      {/* Mobile Menu Dropdown (Visible only if isMobileMenuOpen is true) */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-slate-700 shadow-lg absolute w-full left-0 top-16">
          <div className="px-4 pt-2 pb-4 space-y-2 flex flex-col">
            <Link to="/" onClick={closeMenu} className="block px-3 py-2 rounded-md text-base font-medium hover:bg-slate-600 hover:text-white">Home</Link>
            
            {user ? (
              <>
                <Link to="/upload" onClick={closeMenu} className="block px-3 py-2 rounded-md text-base font-medium hover:bg-slate-600 hover:text-white">Report Damage</Link>
                <Link to="/dashboard" onClick={closeMenu} className="block px-3 py-2 rounded-md text-base font-medium hover:bg-slate-600 hover:text-white">Dashboard</Link>
                <button 
                  onClick={() => { logout(); closeMenu(); }} 
                  className="w-full text-left block px-3 py-2 rounded-md text-base font-medium text-red-400 hover:bg-slate-600 hover:text-red-300"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={closeMenu} className="block px-3 py-2 rounded-md text-base font-medium hover:bg-slate-600 hover:text-white">Login</Link>
                <Link to="/register" onClick={closeMenu} className="block px-3 py-2 rounded-md text-base font-medium text-blue-400 hover:bg-slate-600 hover:text-blue-300">Sign Up</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;