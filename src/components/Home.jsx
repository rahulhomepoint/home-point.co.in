import React from "react";
import Hero from "./Hero/Hero";
import Zone from "./Home/zone/Zone";
import Launches from "./Home/launches/Launches";
import About from "./Home/About/About";
import Developers from "./Home/Developers/Developers";
// import Reviews from "./Home/Reviews/Reviews";
import Contact from "./Home/Contact/Contact";
import ErrorBoundary from "./utils/Status/ErrorBoundary";


export default function Home() {
  return (
    <>
      <ErrorBoundary name="Hero">
        <Hero />
      </ErrorBoundary>
      <ErrorBoundary name="Zone">
        <Zone />
      </ErrorBoundary>
      <ErrorBoundary name="Launches">
        <Launches />
      </ErrorBoundary>
      <ErrorBoundary name="About">
        <About />
      </ErrorBoundary>
      <ErrorBoundary name="Developers">
        <Developers />
      </ErrorBoundary>
      {/* <Reviews /> */}
      <ErrorBoundary name="Contact">
        <Contact />
      </ErrorBoundary>
    </>
  );
}
