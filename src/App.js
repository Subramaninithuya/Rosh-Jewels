import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./Header";
import HeroSection from "./HeroSection";
import ProductSections from "./ProductSections"; 
import Footer from "./Footer"; // 1. Footer-ah import pannunga

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#fdfdfb]">
        {/* Header - Fixed across all pages */}
        <Header />
        
        <main>
          <Routes>
            {/* Home Page Route */}
            <Route 
              path="/" 
              element={
                <>
                  <HeroSection />
                  {/* Unga New Launches, Instagram, Wall of Love sections */}
                  <ProductSections />
                </>
              } 
            />
            
            {/* Future pages inga add pannikalam */}
            {/* <Route path="/about" element={<AboutPage />} /> */}
          </Routes>
        </main>

        {/* 2. Footer-ah inga add panniten - Idhu ella page-layum theriyeum */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;