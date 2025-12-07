import React, { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import BackgroundMusic from "./components/BackgroundMusic.jsx";
import PageWrapper from "./components/PageWrapper.jsx";

import Home from "./pages/Home.jsx";
import Blessings from "./pages/Blessings.jsx";
import Gallery from "./pages/Gallery.jsx";
import Prayer from "./pages/Prayer.jsx";
import Surprise from "./pages/Surprise.jsx";

const RoutedPages = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageWrapper>
              <Home />
            </PageWrapper>
          }
        />
        <Route
          path="/blessings"
          element={
            <PageWrapper>
              <Blessings />
            </PageWrapper>
          }
        />
        <Route
          path="/gallery"
          element={
            <PageWrapper>
              <Gallery />
            </PageWrapper>
          }
        />
        <Route
          path="/prayer"
          element={
            <PageWrapper>
              <Prayer />
            </PageWrapper>
          }
        />
        <Route
          path="/surprise"
          element={
            <PageWrapper>
              <Surprise />
            </PageWrapper>
          }
        />
      </Routes>
    </AnimatePresence>
  );
};

const App = () => {
  const location = useLocation();
  const isFullScreen = location.pathname === "/" || location.pathname === "/gallery" || location.pathname === "/surprise";

  useEffect(() => {
    const handleResize = () => {
      document.documentElement.style.setProperty(
        "--vh",
        window.innerHeight * 0.01 + "px"
      );
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="app-layout">
      {isFullScreen ? (
        <>
          {/* Home: full-page hero */}
          <RoutedPages />
        </>
      ) : (
        <>
          {/* Other pages inside padded content */}
          <main className="app-content">
            <RoutedPages />
          </main>
        </>
      )}

      <BackgroundMusic />
    </div>
  );
};
export default App;
