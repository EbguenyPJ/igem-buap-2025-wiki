import { Link } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";
const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isHumanPracticesOpen, setIsHumanPracticesOpen] = useState(false);

  return (
    <>
      {/* Desktop Navbar */}
      <div className="hidden sm:flex justify-between p-4 items-center fixed top-0 left-0 right-0 bg-white border-b-2 z-50 text-lg">
        <p className="font-poppins font-semibold">IGEM BUAP</p>
        <div className="flex items-center gap-6 font-poppins font-semibold">
          <nav className="flex gap-6">
            <Link to="/" className="hover:text-[#292B60]/80 transition-colors">Home</Link>
            <Link to="/project" className="hover:text-[#292B60]/80 transition-colors">Project</Link>
            <Link to="/team" className="hover:text-[#292B60]/80 transition-colors">Team</Link>
            <Link to="/wetlab" className="hover:text-[#292B60]/80 transition-colors">Wetlab</Link>
            <Link to="/model" className="hover:text-[#292B60]/80 transition-colors">Model</Link>
          </nav>

          {/* Human Practices with dropdown - outside NavigationMenu */}
          <div className="relative group">
            <Link 
              to="/human-practices" 
              className="font-poppins font-semibold hover:text-[#292B60]/80 transition-colors flex items-center gap-1"
            >
              Human Practices
              <ChevronDown className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180" />
            </Link>
            <div className="absolute top-full right-0 mt-2 min-w-[150px] p-3 bg-white rounded-lg shadow-lg border opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <div className="space-y-2">
                <Link 
                  to="/human-practices/educacion" 
                  className="block px-3 py-2 text-[#292B60] hover:bg-[#B8C8E8]/20 rounded-md transition-colors text-sm font-medium"
                >
                  Educación
                </Link>
                
                <Link 
                  to="/human-practices/historia" 
                  className="block px-3 py-2 text-[#292B60] hover:bg-[#B8C8E8]/20 rounded-md transition-colors text-sm font-medium"
                >
                  Historia
                </Link>
                
                <Link 
                  to="/human-practices/nosotros" 
                  className="block px-3 py-2 text-[#292B60] hover:bg-[#B8C8E8]/20 rounded-md transition-colors text-sm font-medium"
                >
                  Nosotros
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navbar */}
      <div className="sm:hidden fixed top-0 left-0 right-0 bg-white border-b-2 z-50">
        <div className="flex justify-between items-center p-4">
          <p className="font-poppins font-semibold text-lg">IGEM BUAP</p>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-md hover:bg-gray-100 transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-white border-t shadow-lg z-50 max-h-screen overflow-y-auto">
            <div className="px-4 py-2 space-y-1">
              <Link 
                to="/" 
                className="block px-3 py-2 text-base font-poppins font-semibold text-gray-700 hover:text-[#292B60] hover:bg-gray-50 rounded-md transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link 
                to="/project" 
                className="block px-3 py-2 text-base font-poppins font-semibold text-gray-700 hover:text-[#292B60] hover:bg-gray-50 rounded-md transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Project
              </Link>
              <Link 
                to="/team" 
                className="block px-3 py-2 text-base font-poppins font-semibold text-gray-700 hover:text-[#292B60] hover:bg-gray-50 rounded-md transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Team
              </Link>
              <Link 
                to="/wetlab" 
                className="block px-3 py-2 text-base font-poppins font-semibold text-gray-700 hover:text-[#292B60] hover:bg-gray-50 rounded-md transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Wetlab
              </Link>
              <Link 
                to="/model" 
                className="block px-3 py-2 text-base font-poppins font-semibold text-gray-700 hover:text-[#292B60] hover:bg-gray-50 rounded-md transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Model
              </Link>

              {/* Human Practices Section */}
              <div>
                <button
                  onClick={() => setIsHumanPracticesOpen(!isHumanPracticesOpen)}
                  className="w-full flex items-center justify-between px-3 py-2 text-base font-poppins font-semibold text-gray-700 hover:text-[#292B60] hover:bg-gray-50 rounded-md transition-colors"
                >
                  Human Practices
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isHumanPracticesOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {isHumanPracticesOpen && (
                  <div className="ml-4 mt-1 space-y-1">
                    <Link 
                      to="/human-practices" 
                      className="block px-3 py-2 text-sm font-medium text-[#292B60] hover:bg-[#B8C8E8]/20 rounded-md transition-colors"
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        setIsHumanPracticesOpen(false);
                      }}
                    >
                      Overview
                    </Link>
                    <Link 
                      to="/human-practices/educacion" 
                      className="block px-3 py-2 text-sm font-medium text-[#292B60] hover:bg-[#B8C8E8]/20 rounded-md transition-colors"
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        setIsHumanPracticesOpen(false);
                      }}
                    >
                      Educación
                    </Link>
                    <Link 
                      to="/human-practices/historia" 
                      className="block px-3 py-2 text-sm font-medium text-[#292B60] hover:bg-[#B8C8E8]/20 rounded-md transition-colors"
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        setIsHumanPracticesOpen(false);
                      }}
                    >
                      Historia
                    </Link>
                    <Link 
                      to="/human-practices/nosotros" 
                      className="block px-3 py-2 text-sm font-medium text-[#292B60] hover:bg-[#B8C8E8]/20 rounded-md transition-colors"
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        setIsHumanPracticesOpen(false);
                      }}
                    >
                      Nosotros
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Navbar;
