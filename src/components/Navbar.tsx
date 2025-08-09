import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Link } from "react-router-dom";
import { IGemLogo } from "@/components/shared/IGemLogo";
import { pages } from "@/pages";

export function Navbar() {
  const navItems = pages.map((item, pageIndex) => {
    if ("folder" in item && item.folder) {
      const folderItems = item.folder.map((subpage, subpageIndex) => {
        if (subpage.path) {
          return (
            <NavigationMenuLink key={subpageIndex} asChild>
              <Link to={subpage.path}>{subpage.name}</Link>
            </NavigationMenuLink>
          );
        }
      });
      return (
        <NavigationMenuItem key={pageIndex}>
          <NavigationMenuTrigger className="font-normal">{item.name}</NavigationMenuTrigger>
          <NavigationMenuContent>{folderItems}</NavigationMenuContent>
        </NavigationMenuItem>
      );
    } else if ("path" in item && item.path) {
      return (
        <NavigationMenuItem key={pageIndex} className="font-normal">
          <NavigationMenuLink asChild>
            <Link to={item.path}>{item.name}</Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
      );
    }
  });

  return (
    <header className="fixed z-10 w-full border-b border-gray-200 bg-white">
      <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-2 md:px-0">
        <IGemLogo />
        <NavigationMenu viewport={false}>
          <NavigationMenuList>{navItems}</NavigationMenuList>
        </NavigationMenu>
      </nav>
    </header>
  );
}
