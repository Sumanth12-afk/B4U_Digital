import { useState, useCallback } from 'react';
import { PageWrapper } from './systems/scroll/PageWrapper';
import { ScrollStack } from './systems/scroll/ScrollStack';
import { NavStateProvider } from './components/nav/NavStateProvider';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { StaggeredMenu } from './components/nav/StaggeredMenu';
import { CardNav } from './components/nav/CardNav';
import { Hero } from './components/sections/Hero';
import { Services } from './components/sections/Services';
import { Work } from './components/sections/Work';
import { Testimonials } from './components/sections/Testimonials';
import { About } from './components/sections/About';
import { Contact } from './components/sections/Contact';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCardNavOpen, setIsCardNavOpen] = useState(false);

  const handleMenuToggle = useCallback(() => {
    setIsMenuOpen((prev) => !prev);
    // If CardNav is open, close it first
    setIsCardNavOpen(false);
  }, []);

  const handleMenuClose = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  const handleCardNavToggle = useCallback(() => {
    setIsCardNavOpen((prev) => !prev);
  }, []);

  const handleCardNavClose = useCallback(() => {
    setIsCardNavOpen(false);
  }, []);

  return (
    <PageWrapper>
      <NavStateProvider>
        <a href="#main-content" className="skip-to-content">
          Skip to content
        </a>

        <Header
          isMenuOpen={isMenuOpen}
          onMenuToggle={handleMenuToggle}
          isCardNavOpen={isCardNavOpen}
          onCardNavToggle={handleCardNavToggle}
        />

        <CardNav isOpen={isCardNavOpen} onClose={handleCardNavClose} />
        <StaggeredMenu isOpen={isMenuOpen} onClose={handleMenuClose} />

        <main id="main-content">
          {/* Hero is outside ScrollStack — it is the base layer */}
          <Hero />

          {/* Stacking sections */}
          <ScrollStack>
            <Services />
            <Work />
            <Testimonials />
            <About />
          </ScrollStack>

          {/* Contact is outside ScrollStack — normal flow release */}
          <Contact />
        </main>

        <Footer />
      </NavStateProvider>
    </PageWrapper>
  );
}

export default App;
