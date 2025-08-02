import { Navbar } from "./../../components/Navbar";
import "./../../styles/globals.css";
import { useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import { Footer } from "./../../components/Footer";
import { NotFound } from "./../../components/NotFound";
import { getPathMapping, stringToSlug } from "./../../utils";

const App = () => {
  const pathMapping = getPathMapping();
  const currentPath =
    location.pathname.split(`${stringToSlug(import.meta.env.VITE_TEAM_NAME)}`).pop() || "/";

  // Set Page Title
  const title = currentPath in pathMapping ? pathMapping[currentPath].title : "Not Found";

  useEffect(() => {
    document.title = `${title || ""} | ${import.meta.env.VITE_TEAM_NAME} - iGEM ${import.meta.env.VITE_TEAM_YEAR}`;
  }, [title]);

  return (
    <div className="flex min-h-dvh flex-col">
      {/* Navigation */}
      <Navbar />

      <Routes>
        {Object.entries(pathMapping).map(([path, { component: Component }]) => (
          <Route
            key={path}
            path={path}
            element={
              <div className="relative min-h-dvh w-full grow">
                {/* <PatternBackground /> */}
                <main className="z-10 mx-auto w-full max-w-7xl px-4 md:px-0">
                  <Component />
                </main>
              </div>
            }
          />
        ))}
        <Route
          path="*"
          element={
            <>
              <NotFound />
            </>
          }
        />
      </Routes>

      {/* Footer */}
      {/* MUST mention license AND have a link to team wiki's repository on gitlab.igem.org */}
      <Footer />
    </div>
  );
};

export default App;
