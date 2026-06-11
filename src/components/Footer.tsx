import { Phone, Mail, MapPin, Instagram, Facebook, ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contato" className="bg-[#080808] text-white pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <img src="/logo_text.png" alt="Wood Móveis" className="h-12 w-auto object-contain" />
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              Uma nova experiência em móveis planejados de alto padrão para Feira de Santana e região. 
              Beleza, durabilidade e sofisticação em cada detalhe do seu projeto.
            </p>
            <div className="flex space-x-4">
              <a href="https://instagram.com/woodmoveiseplanejados" target="_blank" rel="noreferrer" className="flex items-center justify-center h-10 w-10 bg-[#161616] border border-white/5 text-[#C2A378] hover:bg-[#C2A378] hover:text-black transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="flex items-center justify-center h-10 w-10 bg-[#161616] border border-white/5 text-[#C2A378] hover:bg-[#C2A378] hover:text-black transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-[#C2A378] text-[10px] uppercase tracking-widest font-medium mb-6">Links Rápidos</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="text-white/50 text-[11px] uppercase tracking-[0.2em] font-medium hover:text-white transition-colors">Início</a></li>
              <li><a href="#sobre" className="text-white/50 text-[11px] uppercase tracking-[0.2em] font-medium hover:text-white transition-colors">Sobre a Wood</a></li>
              <li><a href="#ambientes" className="text-white/50 text-[11px] uppercase tracking-[0.2em] font-medium hover:text-white transition-colors">Portfólio / Ambientes</a></li>
              <li><a href="#" className="text-white/50 text-[11px] uppercase tracking-[0.2em] font-medium hover:text-white transition-colors">Parceria com Arquitetos</a></li>
              <li><a href="#contato" className="text-white/50 text-[11px] uppercase tracking-[0.2em] font-medium hover:text-white transition-colors">Agendar Visita</a></li>
            </ul>
          </div>
          
          <div className="lg:col-span-2">
            <h4 className="text-[#C2A378] text-[10px] uppercase tracking-widest font-medium mb-6">Fale com um Especialista</h4>
            <div className="bg-[#161616] border border-white/5 p-6">
              <div className="space-y-5 mb-6">
                <div className="flex items-start space-x-4">
                  <MapPin className="h-5 w-5 text-[#C2A378] mt-0.5 flex-shrink-0" />
                  <p className="text-white/70 text-sm">
                    Rua Turquia, 74, Ponto Central
                    <br/>
                    Feira de Santana - BA
                    <br/>
                    Atendimento com hora marcada
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <Phone className="h-5 w-5 text-[#C2A378] flex-shrink-0" />
                  <p className="text-white/70 text-sm">Faça seu orçamento pelo WhatsApp</p>
                </div>
                <div className="flex items-center space-x-4">
                  <Mail className="h-5 w-5 text-[#C2A378] flex-shrink-0" />
                  <p className="text-white/70 text-sm">woodmoveisprojetados@gmail.com</p>
                </div>
              </div>
              
              <a 
                href="https://wa.me/5575991945289?text=Ol%C3%A1%21%20Vim%20do%20site%20e%20gostaria%20de%20fazer%20um%20or%C3%A7amento%20com%20a%20Wood%20M%C3%B3veis%20e%20Planejados." 
                target="_blank" 
                rel="noreferrer"
                className="w-full inline-flex justify-center items-center px-6 py-4 bg-[#C2A378] text-black text-xs uppercase tracking-widest font-semibold hover:bg-white transition-colors"
              >
                Chamar no WhatsApp
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 text-center md:flex justify-between items-center">
          <p className="text-[10px] text-white/30 uppercase tracking-[0.2em]">
            &copy; {new Date().getFullYear()} Wood Móveis Planejados &bull; Todos os direitos reservados.
          </p>
          <div className="mt-4 md:mt-0">
             <p className="text-[10px] text-white/30 uppercase tracking-[0.2em]">
               CNPJ: 00.000.000/0000-00
             </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
