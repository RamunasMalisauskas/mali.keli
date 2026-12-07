import { BrowserRouter, Route, Routes } from "react-router-dom";
import About from "./components/About/About.jsx";
import Cv from "./components/Cv/Cv.jsx";
import Home from "./components/Home/Home.jsx";
import Terms from "./components/Terms/Terms.jsx";
import Upload from "./components/Upload/Upload.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/cv" element={<Cv />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/upload" element={<Upload />} />
      </Routes>
    </BrowserRouter>
  );
}
