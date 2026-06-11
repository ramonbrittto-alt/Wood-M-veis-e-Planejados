export default function Portfolio() {
  const categories = [
    {
      title: "Cozinhas Modernas",
      description: "Beleza e praticidade para o coração da casa.",
      image: "/IMG_4939_2.jpg",
    },
    {
      title: "Salas de Estar",
      description: "Conforto e sofisticação para receber quem você ama.",
      image: "/28B91A4A-FE2E-47C3-9346-1F73951F6FA9_2.jpg",
    },
    {
      title: "Quartos Casal & Solteiro",
      description: "Ambientes projetados para o seu descanso absoluto.",
      image: "/quartos.png",
    },
    {
      title: "Banheiros Elegantes",
      description: "Aproveitamento inteligente de cada centímetro.",
      image: "/IMG_4898_2.jpg",
    },
    {
      title: "Closets",
      description: "Organização impecável com design exclusivo.",
      image: "/IMG_9147.jpg",
    },
    {
      title: "Home Office & Corporativo",
      description: "Produtividade e foco com a melhor ergonomia.",
      image: "/home_office.png",
    }
  ];

  return (
    <section id="ambientes" className="py-24 bg-[#0A0A0A] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-[#C2A378] font-medium text-[10px] tracking-widest uppercase mb-4">Nosso Portfólio</h2>
          <h3 className="text-3xl md:text-4xl font-serif italic text-white mb-6 leading-tight">
            Ambientes Projetados para Você
          </h3>
          <p className="text-white/50 text-sm leading-relaxed max-w-xl mx-auto">
            Inspire-se em nossas criações. Desenvolvemos cada projeto pensando na harmonia perfeita entre a sua rotina e um design arrebatador.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <div key={index} className="group cursor-pointer relative overflow-hidden border border-white/5 hover:border-[#C2A378]/40 transition-all duration-300 h-96">
              <div className="absolute inset-0 w-full h-full">
                <img 
                  src={category.image} 
                  alt={category.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out opacity-60 group-hover:opacity-100"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/40 to-transparent"></div>
              <div className="absolute top-6 left-6">
                <span className="text-[10px] text-[#C2A378] uppercase tracking-widest">0{index + 1}</span>
              </div>
              <div className="absolute bottom-6 left-6 right-6">
                <h4 className="text-2xl font-serif text-white mb-3">{category.title}</h4>
                <div className="w-8 h-px bg-[#C2A378] group-hover:w-full transition-all duration-500 mb-4"></div>
                <p className="text-white/50 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-in-out">
                  {category.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
           <a href="#contato" className="inline-flex justify-center items-center px-8 py-4 border border-[#C2A378] text-[#C2A378] text-xs uppercase tracking-widest font-semibold hover:bg-[#C2A378] hover:text-black transition-colors rounded-none">
              Quero Transformar meu Ambiente
            </a>
        </div>
      </div>
    </section>
  );
}
