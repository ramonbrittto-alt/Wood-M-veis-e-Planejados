/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#E5E5E5] font-sans flex flex-col">
      <Header />
      <main className="flex-1 flex flex-col">
        <Hero />
        <About />
        <Portfolio />
      </main>
      <Footer />
    </div>
  );
}
