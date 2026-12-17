import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./components/Home/Home.jsx";

const About = lazy(() => import("./components/About/About.jsx"));
const Cv = lazy(() => import("./components/Cv/Cv.jsx"));
const Terms = lazy(() => import("./components/Terms/Terms.jsx"));
const Upload = lazy(() => import("./components/Upload/Upload.jsx"));

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/cv" element={<Cv />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/upload" element={<Upload />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
