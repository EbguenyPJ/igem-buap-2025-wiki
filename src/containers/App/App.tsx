import "@/styles/globals.css";
import { flattenPages } from "@/utils/flattenPages";
import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Navbar } from "@/components/Navbar";
import { NotFound } from "@/components/NotFound";
import patternPoblano from "@/assets/images/pattern-poblano.webp";

const pages = flattenPages();

function App() {
  const location = useLocation();

  const currentPage = pages.find(page => page.path === location.pathname);
  const pageTitle = currentPage ? currentPage.title : "Not Found";

  useEffect(() => {
    const team = import.meta.env.VITE_TEAM_NAME;
    const year = import.meta.env.VITE_TEAM_YEAR;

    document.title = `${pageTitle} | ${team} iGEM ${year}`;
  }, [pageTitle]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <div
        className="pointer-events-none fixed inset-0 -z-10 w-full bg-no-repeat opacity-15"
        style={{
          backgroundImage: `url(${patternPoblano})`,
          backgroundSize: "100% 100%",
          top: "80px",
        }}
      />

      <Routes>
        {pages.map(({ path, component: Component }) => (
          <Route
            key={path}
            path={path}
            element={
              <>
                <main className="mx-auto mt-30 w-full max-w-5xl">
                  {/* <Header title={name} /> */}
                  <Component />
                </main>
              </>
            }
          />
        ))}

        <Route
          path="*"
          element={
            <>
              <Header title="Not Found" lead="This page does not exist." />
              <NotFound />
            </>
          }
        />
      </Routes>

      {/* <Footer /> */}
    </div>
  );
}

export default App;
