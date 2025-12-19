
import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  ShieldCheck, 
  Lock, 
  ChevronDown, 
  ChevronUp, 
  Star, 
  AlertTriangle,
  TrendingDown,
  Zap,
  Timer
} from 'lucide-react';

// --- Componentes de Interface ---

const Button = ({ 
  children, 
  className = "", 
  onClick, 
  href 
}: { 
  children?: React.ReactNode, 
  className?: string, 
  onClick?: () => void,
  href?: string
}) => {
  const baseClasses = `bg-brand-accent hover:bg-brand-accentHover text-brand-dark font-black py-6 px-12 rounded-xl shadow-[0_20px_50px_rgba(250,204,21,0.3)] transform hover:scale-105 active:scale-95 transition-all duration-300 uppercase tracking-tighter text-2xl md:text-3xl w-full md:w-auto inline-flex items-center justify-center cursor-pointer border-b-8 border-brand-accentHover ${className}`;

  if (href) {
    const isAnchor = href.startsWith('#');
    const handleClick = (e: React.MouseEvent) => {
      if (onClick) onClick();
      if (isAnchor) {
        e.preventDefault();
        const targetId = href.substring(1);
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };

    return (
      <a href={href} className={baseClasses} onClick={handleClick}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={baseClasses}>
      {children}
    </button>
  );
};

const Section = ({ children, className = "", id = "" }: { children?: React.ReactNode, className?: string, id?: string }) => (
  <section id={id} className={`py-16 md:py-28 px-4 md:px-8 ${className}`}>
    <div className="max-w-5xl mx-auto">
      {children}
    </div>
  </section>
);

// --- Seções da Página ---

const Hero = () => {
  const [timeLeft, setTimeLeft] = useState(599); // 9:59 minutes

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <header className="relative bg-[#011611] text-white pt-12 pb-24 overflow-hidden border-b border-brand-primary/20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-brand-primary/20 to-transparent"></div>
      
      <div className="relative max-w-5xl mx-auto text-center px-4">
        <div className="inline-flex items-center gap-2 bg-red-600/10 border border-red-500/50 text-red-500 rounded-full px-6 py-2 text-xs md:text-sm font-black mb-10 animate-pulse uppercase tracking-[0.2em]">
          <AlertTriangle size={18} /> AVISO: A Indústria Farmacêutica tentou derrubar este vídeo
        </div>
        
        <h1 className="text-4xl md:text-7xl font-black leading-[0.9] mb-8 tracking-tighter uppercase italic">
          O FIM DA <span className="text-brand-primary underline decoration-brand-accent">ESCRAVIDÃO</span> MENTAL: EXTERMINE A ANSIEDADE EM 7 DIAS.
        </h1>
        
        <p className="text-xl md:text-3xl text-gray-300 mb-12 max-w-4xl mx-auto font-medium leading-tight">
          Chega de ser refém de crises de pânico e remédios que te dopam. Conheça o <span className="text-white font-black">Protocolo Blindagem</span> que está salvando milhares de brasileiros da "Indústria da Doença".
        </p>

        <div className="bg-black/40 border border-white/10 rounded-2xl p-6 mb-12 inline-block">
          <p className="text-sm uppercase tracking-widest text-brand-accent font-black mb-2 flex items-center justify-center gap-2">
            <Timer size={16} /> A oferta especial encerra em:
          </p>
          <span className="text-5xl font-mono font-black text-white">{formatTime(timeLeft)}</span>
        </div>

        <div className="flex flex-col items-center gap-8">
          <Button href="#checkout" className="animate-bounce-slow">
            SIM! QUERO MINHA LIBERDADE AGORA
          </Button>
          <div className="flex items-center gap-6 text-gray-500 text-xs font-black uppercase tracking-widest">
            <span className="flex items-center gap-1"><Lock size={14} /> 100% Criptografado</span>
            <span className="flex items-center gap-1"><Zap size={14} className="text-brand-accent" /> Acesso Imediato</span>
          </div>
        </div>
      </div>
    </header>
  );
};

const ProblemAgitation = () => (
  <Section className="bg-[#011611] text-white">
    <div className="bg-gradient-to-br from-gray-900 to-black border-2 border-brand-primary/30 rounded-[2rem] p-8 md:p-20 shadow-[0_0_80px_rgba(16,185,129,0.15)]">
      <h2 className="text-3xl md:text-5xl font-black text-center mb-12 leading-none uppercase">
        VOCÊ ESTÁ SENDO <span className="text-red-500">ENGANADO</span> PELO SISTEMA.
      </h2>
      
      <div className="grid md:grid-cols-2 gap-12 mb-16">
        <div className="space-y-8">
          <p className="text-xl text-gray-400 font-medium leading-relaxed">
            Eles não querem que você se cure. Eles querem que você seja um cliente fiel para o resto da vida, comprando remédios caros que apenas "abafam" os sintomas enquanto destroem seu fígado e sua libido.
          </p>
          <div className="flex items-start gap-5 p-6 bg-red-950/20 border-l-8 border-red-500 rounded-r-2xl">
             <TrendingDown className="w-12 h-12 text-red-500 shrink-0" />
             <p className="text-lg italic font-bold leading-tight">Enquanto você sofre com aperto no peito e insônia, os lucros das farmácias batem recordes. É hora de dar um basta nessa exploração.</p>
          </div>
        </div>
        <div className="bg-white/5 p-8 rounded-3xl border border-white/10">
          <h4 className="font-black text-brand-primary uppercase tracking-widest mb-6 text-xl">O que o Protocolo fará por você:</h4>
          {[
            "DESLIGAR o interruptor do medo no seu cérebro.",
            "ELIMINAR a insônia já na primeira noite de aplicação.",
            "RESETAR seu sistema nervoso central naturalmente.",
            "BLINDAGEM TOTAL contra gatilhos de estresse."
          ].map((item, idx) => (
            <div key={idx} className="flex items-center gap-4 mb-4">
              <CheckCircle2 className="w-6 h-6 text-brand-accent shrink-0" />
              <p className="text-lg md:text-xl font-black italic">{item}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="text-center pt-10 border-t border-white/10">
        <p className="text-3xl font-black text-brand-accent mb-4 uppercase italic">A DECISÃO É SUA:</p>
        <p className="text-gray-400 text-xl font-medium">Continuar sobrevivendo à base de comprimidos ou retomar sua vida em 7 dias?</p>
      </div>
    </div>
  </Section>
);

const Features = () => (
  <Section className="bg-white">
    <div className="text-center mb-20">
      <h2 className="text-4xl md:text-6xl font-black text-brand-dark mb-6 tracking-tighter uppercase italic">
        PARA QUEM É ESTA <span className="text-brand-primary">CURA</span>?
      </h2>
      <p className="text-gray-500 text-xl max-w-3xl mx-auto font-bold">O Método Blindagem foi desenhado para quem chegou no limite absoluto.</p>
    </div>
    
    <div className="grid md:grid-cols-2 gap-6">
      {[
        "Para quem acorda com o coração acelerado sem motivo aparente.",
        "Para quem sente que vai morrer a qualquer momento em uma crise.",
        "Para quem já tentou psicólogos e psiquiatras e nada resolveu.",
        "Para quem quer liberdade total direto no seu celular e em casa."
      ].map((text, idx) => (
        <div key={idx} className="bg-brand-light p-10 rounded-3xl border-2 border-transparent hover:border-brand-primary transition-all duration-300 group">
          <div className="w-16 h-16 bg-brand-primary text-white rounded-2xl flex items-center justify-center font-black text-3xl mb-8 shadow-lg group-hover:rotate-6 transition-transform">
            {idx + 1}
          </div>
          <p className="text-2xl font-black text-brand-dark leading-tight italic">
            {text}
          </p>
        </div>
      ))}
    </div>
  </Section>
);

const Offer = () => {
  const items = [
    { title: "Protocolo 'Shock-Calm' 7D", desc: "A sequência exata de ações diárias." },
    { title: "Alquimia Natural Anti-Crise", desc: "Suplementação natural proibida pela indústria." },
    { title: "Reprogramação Subliminar Noturna", desc: "Áudios que curam o subconsciente enquanto você dorme." },
    { title: "BÔNUS: Extermínio de Crises em 60s", desc: "O que fazer no meio de um ataque de pânico." }
  ];

  return (
    <Section id="checkout" className="bg-[#011611] text-white relative">
      <div className="max-w-xl mx-auto">
        <div className="bg-white text-brand-dark rounded-[3rem] overflow-hidden shadow-[0_0_100px_rgba(16,185,129,0.4)] border-[8px] border-brand-primary transform hover:scale-[1.01] transition-all">
          <div className="bg-brand-primary py-10 px-6 text-center">
            <h3 className="text-4xl font-black text-white uppercase italic tracking-tighter">OFERTA DE RESGATE</h3>
            <p className="text-green-100 text-sm font-bold mt-2 opacity-80 uppercase tracking-widest animate-pulse">Vagas limitadas para hoje</p>
          </div>
          
          <div className="p-10 md:p-14">
            <ul className="space-y-6 mb-12">
              {items.map((item, i) => (
                <li key={i} className="flex items-start gap-4">
                  <CheckCircle2 className="w-7 h-7 text-brand-primary shrink-0" />
                  <div>
                    <span className="block font-black text-xl leading-none">{item.title}</span>
                    <span className="text-sm text-gray-500 font-bold">{item.desc}</span>
                  </div>
                </li>
              ))}
            </ul>

            <div className="text-center mb-12 bg-gray-50 py-10 rounded-[2rem] border-2 border-dashed border-gray-200">
              <span className="block text-gray-400 line-through text-2xl font-bold opacity-50">R$ 497,00</span>
              <div className="flex justify-center items-center gap-2 mb-2">
                <span className="text-2xl font-black">Por apenas 12x de</span>
                <span className="text-7xl font-black text-brand-primary tracking-tighter">R$ 9,70</span>
              </div>
              <p className="text-xl font-black text-brand-dark">OU R$ 97,00 À VISTA</p>
            </div>

            <Button 
              className="w-full text-3xl italic" 
              href="https://pay.hotmart.com/S103416518L"
            >
              EU QUERO MINHA CURA AGORA!
            </Button>
            
            <p className="text-center text-[10px] text-gray-400 mt-8 uppercase font-black tracking-[0.2em] leading-relaxed">
              ACESSO VITALÍCIO DIRETO NO SEU CELULAR, TABLET OU COMPUTADOR. PAGAMENTO ÚNICO, SEM MENSALIDADES.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
};

const Guarantee = () => (
  <Section className="bg-gray-50">
    <div className="bg-white border-[6px] border-brand-primary p-12 md:p-20 rounded-[4rem] flex flex-col md:flex-row items-center gap-12 shadow-2xl relative overflow-hidden">
      <div className="shrink-0 relative">
        <div className="absolute inset-0 bg-brand-primary/20 blur-3xl rounded-full"></div>
        <ShieldCheck className="w-40 h-40 text-brand-primary relative z-10" />
      </div>
      <div className="text-center md:text-left">
        <h3 className="text-4xl md:text-5xl font-black text-brand-dark mb-8 tracking-tighter italic uppercase">RISCO ZERO: RESULTADO OU SEU DINHEIRO DE VOLTA</h3>
        <p className="text-gray-600 text-xl leading-relaxed font-bold">
          Eu confio tanto no meu protocolo que o risco é todo meu. Se em 7 dias você não sentir uma transformação BRUTAL, eu devolvo cada centavo. Sem burocracia, sem perguntas. Um único clique e você é reembolsado. O único risco que você corre é continuar como está.
        </p>
      </div>
    </div>
  </Section>
);

const Bio = () => (
  <Section className="bg-[#011611] text-white border-t border-white/5">
    <div className="flex flex-col md:flex-row items-center gap-20">
      <div className="w-full md:w-1/2">
        <div className="relative">
          <div className="absolute inset-0 bg-brand-primary transform translate-x-10 translate-y-10 rounded-[3rem] opacity-10"></div>
          <img 
            src="https://i.ibb.co/v6zsrqDs/Gemini-Generated-Image-oxl828oxl828oxl8.png" 
            alt="Amanda Gama" 
            className="relative rounded-[3rem] shadow-2xl w-full z-10 grayscale hover:grayscale-0 transition-all duration-1000"
          />
        </div>
      </div>
      <div className="w-full md:w-1/2">
        <p className="text-brand-primary font-black uppercase tracking-[0.5em] mb-4 text-sm italic">Sua Mentora</p>
        <h2 className="text-6xl font-black text-white mb-8 tracking-tighter italic">AMANDA GAMA.</h2>
        <div className="space-y-8 text-gray-400 text-xl leading-relaxed font-medium">
          <p>
            Terapeuta especialista em neurociência aplicada com uma única missão: <span className="text-white font-black underline decoration-brand-primary">destruir a ansiedade de quem não aguenta mais ser vítima.</span>
          </p>
          <p>
            Já resgatei mais de 2.600 pessoas do abismo emocional usando ciência e técnicas milenares ignoradas pelo sistema tradicional.
          </p>
          <div className="p-8 bg-brand-primary/10 border-l-8 border-brand-accent italic rounded-r-3xl text-white font-black text-2xl">
            "Não te ofereço uma melhora. Te ofereço o controle total sobre o seu cérebro."
          </div>
        </div>
      </div>
    </div>
  </Section>
);

const Footer = () => (
  <footer className="bg-black text-gray-600 py-24 px-4 text-center border-t border-white/5">
    <div className="max-w-4xl mx-auto">
      <p className="mb-6 text-white font-black text-4xl tracking-tighter italic uppercase">
        HOJE É O DIA DO SEU RESGATE.
      </p>
      <p className="mb-16 text-gray-500 text-xl max-w-2xl mx-auto font-bold">
        Não deixe o medo decidir por você mais uma vez. Clique no botão acima e tome o controle.
      </p>
      <div className="flex flex-wrap justify-center gap-10 mb-16 opacity-40 font-black uppercase tracking-[0.2em] text-[10px]">
        <a href="#" className="hover:text-white transition-colors">Termos</a>
        <a href="#" className="hover:text-white transition-colors">Privacidade</a>
        <a href="#" className="hover:text-white transition-colors">Políticas</a>
      </div>
      <div className="pt-16 border-t border-white/5 opacity-20 space-y-4">
        <p>© {new Date().getFullYear()} Amanda Gama Terapia. Todos os direitos reservados.</p>
        <p className="max-w-2xl mx-auto leading-relaxed text-[10px]">
          AVISO LEGAL: Os resultados variam de pessoa para pessoa. Este produto não substitui o tratamento médico profissional. Sempre consulte seu médico. Este site não é afiliado ao Facebook, Google ou Instagram.
        </p>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="font-sans antialiased text-gray-900 bg-[#011611] min-h-screen selection:bg-brand-primary selection:text-white">
      <Hero />
      <ProblemAgitation />
      <Features />
      <Offer />
      <Guarantee />
      <Bio />
      <Footer />
      
      {/* Botão Flutuante Mobile (Celular) */}
      <div className="fixed bottom-0 left-0 w-full bg-white border-t-8 border-brand-accent p-6 shadow-[0_-20px_60px_rgba(0,0,0,0.4)] z-50 md:hidden flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-[10px] text-gray-400 line-through font-black">R$ 497,00</span>
          <span className="text-2xl font-black text-brand-dark leading-none">12x R$ 9,70</span>
        </div>
        <a 
          href="#checkout"
          className="bg-brand-primary text-white font-black py-4 px-10 rounded-2xl uppercase text-lg animate-pulse shadow-xl cursor-pointer tracking-tighter italic"
        >
          QUERO MINHA CURA
        </a>
      </div>
    </div>
  );
}
