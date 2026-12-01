import { BrowserRouter, Route, Routes } from "react-router-dom";
import Cv from "./components/Cv/Cv.jsx";
import Home from "./components/Home/Home.jsx";
import Upload from "./components/Upload/Upload.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cv" element={<Cv />} />
        <Route path="/upload" element={<Upload />} />
      </Routes>
    </BrowserRouter>
  );
}
