import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home";
import Animals from "./pages/Animals";
import AnimalDetail from "./pages/AnimalDetail";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Community from "./pages/Community";
import CommunityDetail from "./pages/CommunityDetail";
import Publish from "./pages/Publish";
import Adoption from "./pages/Adoption";
import MyRequests from "./pages/MyRequests";

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/animaux" element={<Animals />} />
            <Route path="/animaux/:id" element={<AnimalDetail />} />
            <Route path="/communaute" element={<Community />} />
            <Route path="/communaute/:id" element={<CommunityDetail />} />
            <Route path="/publier" element={<Publish />} />
            <Route path="/adoption/:id" element={<Adoption />} />
            <Route path="/mes-demandes" element={<MyRequests />} />
            <Route path="/a-propos" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
