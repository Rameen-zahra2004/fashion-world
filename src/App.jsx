import { Route, Routes } from "react-router-dom";
import Navbar from "./Navbar";
import Home from "./Home";
import Contact from "./Contact";
import Brand from "./Brand";
import Page from "./Pagenot";
import "tailwindcss";
import Maria from "./MariaB";
import Alkaram from "./Alkaramstudio";
import Sana from "./Sanasafinaz";
import Asimjofa from "./Asimjofa";
import Beechtree from "./Beechtree";
import Sapphire from "./Sapphire";
import Khaadi from "./Khaadi";

function App() {
  return (
    <Routes>
      {/* ✅ Navbar wraps all pages */}
      <Route path="/" element={<Navbar />}>
        <Route index element={<Home />} />
        <Route path="contact" element={<Contact />} />
        {/*  Brand route and nested pages */}
        <Route path="brand" element={<Brand />} />
      </Route>
      <Route path="/brand/mariaB" element={<Maria />} />
      <Route path="/brand/alkaramstudio" element={<Alkaram />} />
      <Route path="/brand/sanasafinaz" element={<Sana />} />
      <Route path="/brand/asimjofa" element={<Asimjofa />} />
      <Route path="/brand/beechtree" element={<Beechtree />} />
      <Route path="/brand/sapphire" element={<Sapphire />} />
      <Route path="/brand/khaadi" element={<Khaadi />} />
      {/* Optional: 404 page */}
      <Route path="*" element={<Page />} />
    </Routes>
  );
}

export default App;
