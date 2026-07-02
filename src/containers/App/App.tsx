import { Route, Routes } from "react-router-dom";
import { getPathMapping, stringToSlug } from "../../utils";
import { useEffect, useState } from "react";
import { Header } from "../../components/Header";
import { NotFound } from "../../components/NotFound";
import { Footer } from "../../components/Footer";
import { Navbar } from "@/components/Navbar";
import { NavbarMobile } from "@/components/NavbarMobile";
import { PatternBackground } from "@/components/visuals/PatternBackground";
import ScrollToTop from "@/components/ScrollToTop";
import { TochtliChat } from "@/components/TochtliChat";

const App = () => {
  const pathMapping = getPathMapping();
  const currentPath =
    location.pathname.split(`${stringToSlug(import.meta.env.VITE_TEAM_NAME)}`).pop() || "/";

  // Set Page Title
  const title = currentPath in pathMapping ? pathMapping[currentPath].title : "Not Found";

  // State for responsive navbar
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    document.title = `${title || ""} | ${import.meta.env.VITE_TEAM_NAME} - iGEM ${import.meta.env.VITE_TEAM_YEAR}`;
  }, [title]);

  // Check if screen is mobile
  useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < 1024); // lg breakpoint
    };

    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);

    return () => window.removeEventListener('resize', checkIsMobile);
  }, []);

  return (
    <div className="relative flex w-full flex-col items-center">
      <ScrollToTop />
      <PatternBackground className="opacity-20" />
      {/* Navigation */}
      {isMobile ? <NavbarMobile /> : <Navbar />}

      {/* Content */}
      <div className="mt-20 w-full">
        <Routes>
          {Object.entries(pathMapping).map(([path, { component: Component }]) => (
            <Route
              key={path}
              path={path}
              element={
                <>
                  <div className="">
                    <Component />
                  </div>
                </>
              }
            />
          ))}
          <Route
            path="*"
            element={
              <>
                <Header title="Not Found" />
                <NotFound />
              </>
            }
          />
        </Routes>
      </div>

      <Footer />

      {/* Chatbot flotante Tochtli (RAG) */}
      <TochtliChat />
    </div>
  );
};

export default App;
