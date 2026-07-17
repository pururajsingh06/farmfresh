import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProblemSolution from './components/ProblemSolution';
import Features from './components/Features';
import FarmerStories from './components/FarmerStories';
import ImpactStats from './components/ImpactStats';
import About from './components/About';
import Dashboard from './components/Dashboard';
import Footer from './components/Footer';

export default function App() {
  const [currentView, setCurrentView] = useState('home');
  const [activeSection, setActiveSection] = useState('home');

  // Active section detection during scroll
  useEffect(() => {
    if (currentView !== 'home') return;

    const handleScroll = () => {
      const sections = ['home', 'features', 'stories', 'about'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentView]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between font-sans selection:bg-emerald-500 selection:text-white">
      {/* Navigation Header */}
      <Navbar 
        currentView={currentView} 
        setCurrentView={setCurrentView} 
        activeSection={activeSection} 
      />

      {/* Main Content Area */}
      <main className="flex-grow">
        {currentView === 'home' ? (
          <>
            {/* Landing Hero */}
            <Hero setCurrentView={setCurrentView} />
            
            {/* Problems & Solutions Flow */}
            <ProblemSolution />
            
            {/* Features Listing */}
            <Features />
            
            {/* Meet the Farmers Profile Grid */}
            <FarmerStories />
            
            {/* Impact Metric Cards */}
            <ImpactStats />
            
            {/* About Narrative and Values */}
            <About />
          </>
        ) : (
          /* Farmer Portal Dashboard & Consumer Verification Simulator */
          <Dashboard />
        )}
      </main>

      {/* Footer Navigation */}
      <Footer 
        currentView={currentView} 
        setCurrentView={setCurrentView} 
      />
    </div>
  );
}
