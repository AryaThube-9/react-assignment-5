import { createRoot } from 'react-dom/client'
import Home from './views/Home/Home.jsx'
import Contact from './views/Contact/Contact.jsx'
import Navbar from './component/Navbar/Navbar.jsx'
import Footer from './component/Footer/footer.jsx'
import { BrowserRouter, Routes, Route } from "react-router";

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  < Navbar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
    <Footer />
  </BrowserRouter>
)
