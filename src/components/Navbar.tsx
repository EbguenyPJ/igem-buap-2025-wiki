import { Link } from "react-router-dom";
import {
  NavigationMenu,
  NavigationMenuLink,
} from "./ui/navigation-menu";
const Navbar = () => {
  return (
    <div className="hidden sm:flex justify-between p-4 items-center sticky top-0 bg-white border-b-2 self-stretch z-10" >

    <p>IGEM BUAP</p>
      <NavigationMenu className="flex gap-6">
        <NavigationMenuLink asChild>
          <Link to="/">Home</Link>
        </NavigationMenuLink>

        <NavigationMenuLink asChild>
          <Link to="/project">Project</Link>
        </NavigationMenuLink>

        <NavigationMenuLink asChild>
          <Link to="/team">Team</Link>
        </NavigationMenuLink>

        <NavigationMenuLink asChild>
          <Link to="/wetlab">Wetlab</Link>
        </NavigationMenuLink>

        <NavigationMenuLink asChild>
          <Link to="/model">Model</Link>
        </NavigationMenuLink>

        <NavigationMenuLink asChild>
          <Link to="/human-practices">Human Practices</Link>
        </NavigationMenuLink>
      </NavigationMenu>
    </div>
  );
};

export default Navbar;
