import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Programs from "./pages/Programs";
import Announcements from "./pages/Announcements";
import Store from "./pages/Store";
import Join from "./pages/Join";
function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/programs" element={<Programs />} />
        <Route path="/announcements" element={<Announcements />} />
        <Route path="/store" element={<Store />} />
        <Route path="/join" element={<Join />} />
      </Routes>
    </>
  );
}

export default App;