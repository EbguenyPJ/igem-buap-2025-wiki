import { flattenPages } from "@/utils/flattenPages";
import "bootstrap/dist/css/bootstrap.min.css";
import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Footer } from "../../components/Footer";
import { Header } from "../../components/Header";
import { Navbar } from "../../components/Navbar1";
import { NotFound } from "../../components/NotFound";
import "@/styles/globals.css";

const pages = flattenPages();

function App() {
  const location = useLocation();

  const currentPage = pages.find((page) => page.path === location.pathname);
  const pageTitle = currentPage ? currentPage.title : "Not Found";

  useEffect(() => {
    const team = import.meta.env.VITE_TEAM_NAME;
    const year = import.meta.env.VITE_TEAM_YEAR;

    document.title = `${pageTitle} | ${team} iGEM ${year}`;
  }, [pageTitle]);

  return (
    <>
      <Navbar />

      <Routes>
        {pages.map(({ path, title, lead, component: Component }) => (
          <Route
            key={path}
            path={path}
            element={
              <>
                <Header title={title} lead={lead || ""} />
                <div className="container">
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
              <Header title="Not Found" lead="This page does not exist." />
              <NotFound />
            </>
          }
        />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
