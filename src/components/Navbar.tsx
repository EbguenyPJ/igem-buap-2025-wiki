import { IGemBUAPLogo } from "@/components/shared/IGemBUAPLogo";
import { SurFactoryLogo } from "@/components/shared/SurFactoryLogo";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { pages } from "@/pages";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const navItems = pages.map((item, pageIndex) => {
    if ("folder" in item && item.folder) {
      const folderItems = item.folder.map((subpage, subpageIndex) => {
        if (subpage.path) {
          return (
            <NavigationMenuLink key={subpageIndex} asChild className="w-full md:w-auto">
              <Link to={subpage.path} className="block w-full text-left">
                {subpage.name}
              </Link>
            </NavigationMenuLink>
          );
        }
      });
      return (
        <NavigationMenuItem key={pageIndex} className="w-full md:w-auto">
          <NavigationMenuTrigger className="w-full justify-between text-left font-normal md:w-max">
            {item.name}
          </NavigationMenuTrigger>
          <NavigationMenuContent>{folderItems}</NavigationMenuContent>
        </NavigationMenuItem>
      );
    } else if ("path" in item && item.path) {
      return (
        <NavigationMenuItem key={pageIndex} className="w-full font-normal md:w-auto">
          <NavigationMenuLink asChild className="w-full md:w-auto">
            <Link to={item.path} className="block w-full text-left">
              {item.name}
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
      );
    }
  });

  return (
    <header className="fixed z-10 w-full border-b border-gray-200 bg-white">
      <nav className="mx-auto w-full max-w-7xl p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center justify-between gap-x-3">
            <IGemBUAPLogo />
            <SurFactoryLogo />
          </div>
          {/* Desktop */}
          <div className="hidden lg:block">
            <NavigationMenu viewport={false}>
              <NavigationMenuList>{navItems}</NavigationMenuList>
            </NavigationMenu>
          </div>
          <button
            type="button"
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen(o => !o)}
            className="inline-flex size-10 items-center justify-center rounded-md border border-transparent text-gray-700 transition-colors hover:bg-gray-100 focus:bg-gray-100 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 lg:hidden"
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        {/* Mobile Panel */}
        <div
          id="mobile-nav"
          className={`overflow-hidden transition-[max-height,opacity] duration-300 md:hidden ${
            mobileOpen ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <NavigationMenu
            viewport={false}
            className="mt-2 max-w-full justify-start data-[state=open]:overflow-visible"
          >
            <NavigationMenuList className="flex w-full grow flex-col items-stretch gap-0">
              {navItems}
            </NavigationMenuList>
          </NavigationMenu>
        </div>
      </nav>
    </header>
  );
}
