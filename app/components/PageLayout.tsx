"use client";

import React, { ReactNode, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';
import { PageTransition } from './animations';

interface PageLayoutProps {
  children: ReactNode;
  navbarKey?: string;
}

const PageLayout: React.FC<PageLayoutProps> = ({ children, navbarKey = "navbar" }) => {
  // Force scroll to top on page load to ensure animations trigger properly
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    // reducedMotion="user": people who ask their OS for less motion get no
    // slides or transforms from framer-motion, only plain fades.
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-black">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Navbar key={navbarKey} />
        <main id="main" tabIndex={-1} className="flex-grow">
          <PageTransition>
            {children}
          </PageTransition>
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
};

export default PageLayout;
