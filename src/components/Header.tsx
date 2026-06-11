import { Menu, X, Instagram, Phone, Mail } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed w-full z-50 bg-[#0A0A0A]/95 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center gap-2">
            <img src="/logo_text.png" alt="Wood Móveis" className="h-12 w-auto object-contain" />
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <a href="#home" className="text-[11px] uppercase tracking-[0.2em] font-medium text-[#C2A378] border-b border-[#C2A378] pb-1 transition-colors">Início</a>
            <a href="#sobre" className="text-[11px] uppercase tracking-[0.2em] font-medium text-white/60 hover:text-white transition-colors">Sobre</a>
            <a href="#ambientes" className="text-[11px] uppercase tracking-[0.2em] font-medium text-white/60 hover:text-white transition-colors">Ambientes</a>
            <a href="#contato" className="text-[11px] uppercase tracking-[0.2em] font-medium text-white/60 hover:text-white transition-colors">Contato</a>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <a href="#contato" className="px-6 py-2 border border-[#C2A378] text-[#C2A378] text-[10px] uppercase tracking-widest font-semibold hover:bg-[#C2A378] hover:text-black transition-colors">
              Solicitar Orçamento
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white/60 hover:text-white focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-[#0A0A0A] border-t border-white/5">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#home" className="block px-3 py-2 text-[11px] uppercase tracking-[0.2em] font-medium text-[#C2A378] hover:text-white hover:bg-white/5">Início</a>
            <a href="#sobre" className="block px-3 py-2 text-[11px] uppercase tracking-[0.2em] font-medium text-white/60 hover:text-white hover:bg-white/5">Sobre</a>
            <a href="#ambientes" className="block px-3 py-2 text-[11px] uppercase tracking-[0.2em] font-medium text-white/60 hover:text-white hover:bg-white/5">Ambientes</a>
            <a href="#contato" className="block px-3 py-2 text-[11px] uppercase tracking-[0.2em] font-medium text-white/60 hover:text-white hover:bg-white/5">Contato</a>
            <div className="pt-4 pb-2 px-3">
              <a href="#contato" className="w-full flex items-center justify-center px-6 py-3 border border-[#C2A378] text-[#C2A378] text-[10px] uppercase tracking-widest font-semibold hover:bg-[#C2A378] hover:text-black transition-colors">
                Solicitar Orçamento
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
