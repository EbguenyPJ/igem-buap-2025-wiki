import { IGemBUAPLogo } from "@/components/shared/IGemBUAPLogo";
import { pages } from "@/pages";
import { Menu, X, ChevronDown, ChevronUp } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

export function NavbarMobile() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedItems, setExpandedItems] = useState<Set<number>>(new Set());
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setExpandedItems(new Set());
  }, [location.pathname]);

  const toggleExpanded = (index: number) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedItems(newExpanded);
  };

  const navItems = pages.map((item, pageIndex) => {
    if ("folder" in item && item.folder) {
      const isExpanded = expandedItems.has(pageIndex);
      const folderItems = item.folder.map((subpage, subpageIndex) => {
        if (subpage.path) {
          return (
            <Link 
              key={subpageIndex} 
              to={subpage.path} 
              className="block w-full text-left py-3 px-6 hover:bg-gray-100 transition-colors text-sm"
              onClick={() => setMobileOpen(false)}
            >
              {subpage.name}
            </Link>
          );
        }
      });
      
      return (
        <div key={pageIndex} className="w-full">
          <button
            onClick={() => toggleExpanded(pageIndex)}
            className="w-full flex items-center justify-between text-left font-normal py-4 px-4 hover:bg-gray-50 rounded-md transition-colors"
          >
            <span>{item.name}</span>
            {isExpanded ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </button>
          {isExpanded && (
            <div className="bg-gray-50 ml-4 my-2 rounded-md overflow-hidden transition-all duration-300">
              {folderItems}
            </div>
          )}
        </div>
      );
    } else if ("path" in item && item.path) {
      return (
        <Link 
          key={pageIndex} 
          to={item.path} 
          className="block w-full text-left py-4 px-4 hover:bg-gray-50 rounded-md transition-colors"
          onClick={() => setMobileOpen(false)}
        >
          {item.name}
        </Link>
      );
    }
  });

  return (
    <header className="fixed z-50 w-full border-b border-gray-200 bg-white/95 backdrop-blur-md">
      <nav className="mx-auto w-full max-w-7xl px-4 relative z-50">
        {/* Layout Mobile: Logo izquierda, Botón derecha */}
        <div className="flex h-20 items-center justify-between">
          {/* Logo a la izquierda */}
          <div className="flex-shrink-0">
            <IGemBUAPLogo />
          </div>

          {/* Botón de menú a la derecha */}
          <div className="flex-shrink-0">
            <button
              type="button"
              aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              onClick={() => setMobileOpen(o => !o)}
              className="inline-flex size-10 items-center justify-center rounded-md border border-transparent text-gray-700 transition-colors hover:bg-gray-100 focus:bg-gray-100 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {/* Panel Móvil */}
        <div
          id="mobile-nav"
          className={`overflow-y-auto transition-all duration-500 ease-in-out relative z-40 ${
            mobileOpen ? "max-h-[95vh] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="px-4 py-6 bg-white border-t border-gray-100 shadow-lg relative z-40">
            <div className="flex w-full grow flex-col items-stretch gap-2">
              {navItems}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
