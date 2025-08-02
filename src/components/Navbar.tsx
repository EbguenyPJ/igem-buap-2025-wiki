import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "./../components/ui/navigation-menu";

import { IGemLogo } from "./../components/IGemLogo";
import { Toggle } from "./ui/toggle";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);

  const toggleSubmenu = (menu: string) => {
    setOpenSubmenu(openSubmenu === menu ? null : menu);
  };

  return (
    <header className="fixed z-10 w-full border-b border-gray-200 bg-white">
      <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-2 md:px-0">
        <IGemLogo />

        {/* Desktop Navigation */}
        <NavigationMenu viewport={false} className="hidden md:flex">
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link to="/">Home</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger>Attributions</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[200px] gap-4">
                  <li>
                    <NavigationMenuLink asChild>
                      <Link to="/advisors">Advisors</Link>
                    </NavigationMenuLink>
                    <NavigationMenuLink asChild>
                      <Link to="/collaborators">Collaborators</Link>
                    </NavigationMenuLink>
                    <NavigationMenuLink asChild>
                      <Link to="/sponsors">Sponsors</Link>
                    </NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger>Team</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[200px] gap-4">
                  <li>
                    <NavigationMenuLink asChild>
                      <Link to="/h-team">Human Practices</Link>
                    </NavigationMenuLink>
                    <NavigationMenuLink asChild>
                      <Link to="/p-team">Project</Link>
                    </NavigationMenuLink>
                    <NavigationMenuLink asChild>
                      <Link to="/dl-team">Dry Lab</Link>
                    </NavigationMenuLink>
                    <NavigationMenuLink asChild>
                      <Link to="/wl-team">Wet Lab</Link>
                    </NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger>Wetlab</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[200px] gap-4">
                  <li>
                    <NavigationMenuLink asChild>
                      <Link to="/protocol">Protocol</Link>
                    </NavigationMenuLink>
                    <NavigationMenuLink asChild>
                      <Link to="/parts">Parts</Link>
                    </NavigationMenuLink>
                    <NavigationMenuLink asChild>
                      <Link to="/engeniering">Engeniering</Link>
                    </NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger>DryLab</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[200px] gap-4">
                  <li>
                    <NavigationMenuLink asChild>
                      <Link to="/model">Model</Link>
                    </NavigationMenuLink>
                    <NavigationMenuLink asChild>
                      <Link to="/vector">Vector</Link>
                    </NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger>Human Practices</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[200px] gap-4">
                  <li>
                    <NavigationMenuLink asChild>
                      <Link to="/us">Us</Link>
                    </NavigationMenuLink>
                    <NavigationMenuLink asChild>
                      <Link to="/education">Education</Link>
                    </NavigationMenuLink>
                    <NavigationMenuLink asChild>
                      <Link to="/history">History</Link>
                    </NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        {/* Mobile Menu Button */}
        <Toggle
          onClick={() => setIsOpen(!isOpen)}
          className="cursor-pointer p-2 transition-transform duration-200 md:hidden"
        >
          {isOpen ? <X size={40} /> : <Menu size={40} />}
        </Toggle>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <nav className="mt-4 border-t border-gray-200 pb-4 md:hidden">
          <div className="flex flex-col space-y-2 pt-4">
            <Link
              to="/docs"
              className="rounded-md px-4 py-2 text-left hover:bg-gray-100"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>

            {/* Project Submenu */}
            <div>
              <button
                className="flex w-full items-center justify-between rounded-md px-4 py-2 text-left hover:bg-gray-100"
                onClick={() => toggleSubmenu("project")}
              >
                Project
                <ChevronDown
                  size={16}
                  className={`transform transition-transform ${
                    openSubmenu === "project" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openSubmenu === "project" && (
                <div className="mt-2 ml-4 space-y-1">
                  <Link
                    to="/attributions"
                    className="block rounded-md px-4 py-2 text-sm hover:bg-gray-100"
                    onClick={() => setIsOpen(false)}
                  >
                    Atribuciones
                  </Link>
                  <Link
                    to="/sponsors"
                    className="block rounded-md px-4 py-2 text-sm hover:bg-gray-100"
                    onClick={() => setIsOpen(false)}
                  >
                    Patrocionadores
                  </Link>
                </div>
              )}
            </div>

            <Link
              to="/team"
              className="rounded-md px-4 py-2 text-left hover:bg-gray-100"
              onClick={() => setIsOpen(false)}
            >
              Team
            </Link>

            <Link
              to="/wetlab"
              className="rounded-md px-4 py-2 text-left hover:bg-gray-100"
              onClick={() => setIsOpen(false)}
            >
              Wetlab
            </Link>

            {/* DryLab Submenu */}
            <div>
              <button
                className="flex w-full items-center justify-between rounded-md px-4 py-2 text-left hover:bg-gray-100"
                onClick={() => toggleSubmenu("drylab")}
              >
                DryLab
                <ChevronDown
                  size={16}
                  className={`transform transition-transform ${
                    openSubmenu === "drylab" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openSubmenu === "drylab" && (
                <div className="mt-2 ml-4 space-y-1">
                  <Link
                    to="/model"
                    className="block rounded-md px-4 py-2 text-sm hover:bg-gray-100"
                    onClick={() => setIsOpen(false)}
                  >
                    Model
                  </Link>
                  <Link
                    to="/vector"
                    className="block rounded-md px-4 py-2 text-sm hover:bg-gray-100"
                    onClick={() => setIsOpen(false)}
                  >
                    Vector
                  </Link>
                </div>
              )}
            </div>

            <Link
              to="/human-practices"
              className="rounded-md px-4 py-2 text-left hover:bg-gray-100"
              onClick={() => setIsOpen(false)}
            >
              Human Practices
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
