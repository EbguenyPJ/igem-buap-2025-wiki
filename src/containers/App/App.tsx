import { Route, Routes } from "react-router-dom";
import { getPathMapping, stringToSlug } from "../../utils";
import { useEffect } from "react";
import { Header } from "../../components/Header";
import { NotFound } from "../../components/NotFound";
import { Footer } from "../../components/Footer";
import { Navbar } from "@/components/Navbar";
import { PatternBackground } from "@/components/visuals/PatternBackground";

const App = () => {
  const pathMapping = getPathMapping();
  const currentPath =
    location.pathname
      .split(`${stringToSlug(import.meta.env.VITE_TEAM_NAME)}`)
      .pop() || "/";

  // Set Page Title
  const title =
    currentPath in pathMapping ? pathMapping[currentPath].title : "Not Found";

  useEffect(() => {
    document.title = `${title || ""} | ${import.meta.env.VITE_TEAM_NAME} - iGEM ${import.meta.env.VITE_TEAM_YEAR}`;
  }, [title]);

  return (
    <div className="relative flex flex-col items-center w-full">
      <PatternBackground className="opacity-20" />
      {/* Navigation */}
      <Navbar />

      {/* Content */}
      <div className="w-full mt-12 sm:mt-16">
        <Routes>
        {Object.entries(pathMapping).map(
          ([path, { component: Component }]) => (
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
          )
        )}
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

      {/* Footer */}
      {/* MUST mention license AND have a link to team wiki's repository on gitlab.igem.org */}
      <Footer />
    </div>
  );
};

export default App;
