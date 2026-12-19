import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Chatbot from "./components/Chatbot/Chatbot";
import { Routes, Route, useLocation, Link } from "react-router-dom";
import ErrorBoundary from "./components/utils/Status/ErrorBoundary";
import Home from "./components/Home";
import Contact from "./components/Contact";
import AboutUs from "./components/About/AboutUs";
import Projects from "./components/Projects/Projects";
import ProjectsList from "./components/Projects/ProjectsList";
import ZonesList from "./components/Zones/ZonesList";
import LPDemo from "./components/LPDemo";
import Terms from "./components/Footer/Terms";
import Privacy from "./components/Footer/Privacy";
import Career from "./components/Career/Career";

function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
      <h1 className="august value text-5xl">404</h1>
      <p className="text-gray-500">The page you are looking for does not exist.</p>
      <Link to="/" className="btn CTA rounded-lg text-sm">
        Back to home
      </Link>
    </div>
  );
}

function App() {
  const location = useLocation();
  return (
    <>
      <Navbar />
      <ErrorBoundary key={location.pathname} name="Route" title="This page couldn't be displayed">
      <Routes>
        <Route path={"/"} element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/projects" element={<ProjectsList />} />
        <Route path="/projects/:id" element={<Projects />} />
        <Route path="/zones" element={<ZonesList />} />
        <Route path="/zones/:id" element={<ProjectsList />} />
        <Route path="/lpdemo" element={<LPDemo />} />
        <Route path="/career" element={<Career />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      </ErrorBoundary>
      <Footer />
      <Chatbot />
    </>
  );
}

export default App;
