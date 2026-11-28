import { useTheme } from './hooks/useTheme';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Specializations } from './components/Specializations';
import { ConditionsTreatments } from './components/ConditionsTreatments';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { MobileActionBar } from './components/MobileActionBar';

export function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen flex flex-col bg-page text-ink page-fade-in">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main id="main-content" className="flex-1">
        <Hero />
        <About />
        <Specializations />
        <ConditionsTreatments />
        <Achievements />
        <Contact />
      </main>
      <Footer />
      <MobileActionBar />
    </div>
  );
}

export default App;
