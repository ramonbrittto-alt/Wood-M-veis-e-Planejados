import { CheckCircle2 } from 'lucide-react';

export default function About() {
  const benefits = [
    "Projetos 100% Personalizados",
    "Ferragens e Materiais Premium",
    "Entrega Pontual e Montagem Limpa",
    "Garantia Especial de Fábrica",
    "Atendimento Exclusivo em Feira de Santana",
    "Design Sofisticado e Funcional"
  ];

  return (
    <section id="sobre" className="py-24 bg-[#0F0F0F] border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          <div className="mb-12 lg:mb-0 relative">
            <div className="absolute -left-10 -top-10 w-64 h-64 bg-[#3D2B1F] mix-blend-screen filter blur-3xl opacity-40"></div>
            <img 
              src="/sobre.png" 
              alt="Marcenaria de alto padrão" 
              className="relative border border-white/5 shadow-2xl w-full object-cover h-[500px]"
            />
            <div className="absolute -bottom-6 -right-6 bg-[#161616] border border-white/5 text-white p-6 shadow-2xl hidden md:block">
              <p className="text-4xl font-serif text-[#C2A378] mb-1">10+</p>
              <p className="text-[10px] uppercase tracking-widest text-white/40">Anos de História</p>
            </div>
          </div>
          
          <div>
            <h2 className="text-[#C2A378] font-medium text-[10px] tracking-widest uppercase mb-4">Sobre a Wood</h2>
            <h3 className="text-3xl md:text-4xl font-serif italic text-white mb-6 leading-tight">
              A Essência do Design Encontra a Arquitetura Funcional
            </h3>
            <p className="text-white/50 text-sm leading-relaxed mb-8">
              Com sede em Feira de Santana, Bahia, a Wood Móveis Planejados é sinônimo de excelência na fabricação de mobiliário sob medida. Nós não apenas construímos móveis, nós materializamos sonhos e otimizamos o espaço onde você vive os melhores momentos da sua vida.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle2 className="h-4 w-4 text-[#C2A378] flex-shrink-0" />
                  <span className="text-white/70 text-sm">{benefit}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-10">
              <img 
                src="https://woodmoveiseplanejados.com.br/wp-content/uploads/2021/04/wood-logo-dark.png" 
                alt="Wood Logo" 
                className="h-10 opacity-20 grayscale"
                onError={(e) => e.currentTarget.style.display = 'none'}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
