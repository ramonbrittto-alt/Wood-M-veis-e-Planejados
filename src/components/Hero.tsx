import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative pt-20 pb-32 lg:pt-48 lg:pb-64 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="/IMG_4140.jpg"
          alt="Sala com móveis planejados de alto padrão"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/90 to-black/50 z-10" />
      </div>
      
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center h-full">
        <div className="max-w-2xl">
          <span className="text-[#C2A378] font-medium text-xs tracking-[0.4em] uppercase mb-4 block">Exclusividade & Design</span>
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-serif italic text-white leading-[1.1] mb-6 mt-4 lg:mt-0">
            Móveis Planejados de <br/><span className="text-[#C2A378]">Alto Padrão</span> em Feira de Santana
          </h1>
          <p className="text-white/50 text-sm md:text-base leading-relaxed max-w-xl mb-10">
            Transformamos seu espaço com projetos exclusivos, materiais premium e acabamento impecável. 
            A excelência que sua casa merece.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#contato" className="inline-flex justify-center items-center px-8 py-4 bg-[#C2A378] text-black text-xs uppercase tracking-widest font-semibold hover:bg-white transition-colors">
              Fale com um Especialista
              <ArrowRight className="ml-2 h-4 w-4 border-l border-black/10 pl-2" />
            </a>
            <a href="#ambientes" className="inline-flex justify-center items-center px-8 py-4 border border-[#C2A378] text-[#C2A378] text-xs uppercase tracking-widest font-semibold hover:bg-[#C2A378] hover:text-black transition-colors">
              Ver Projetos
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
