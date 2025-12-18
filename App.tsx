import React, { useState } from 'react';
import { 
  CheckCircle2, 
  ShieldCheck, 
  Play, 
  Lock, 
  ChevronDown, 
  ChevronUp, 
  Star, 
  AlertTriangle,
  ArrowRight
} from 'lucide-react';

// --- Components ---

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
  const baseClasses = `bg-brand-accent hover:bg-brand-accentHover text-brand-dark font-black py-4 px-8 rounded-full shadow-[0_0_20px_rgba(251,191,36,0.6)] transform hover:scale-105 transition-all duration-200 uppercase tracking-wide text-lg md:text-xl w-full md:w-auto inline-flex items-center justify-center cursor-pointer ${className}`;

  if (href) {
    const isAnchor = href.startsWith('#');

    const handleClick = (e: React.MouseEvent) => {
      if (onClick) onClick();
      
      // If it's an anchor link (internal), prevent default navigation and scroll smoothly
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
    <button 
      onClick={onClick}
      className={baseClasses}
    >
      {children}
    </button>
  );
};

const Section = ({ children, className = "", id = "" }: { children?: React.ReactNode, className?: string, id?: string }) => (
  <section id={id} className={`py-16 md:py-24 px-4 md:px-8 ${className}`}>
    <div className="max-w-5xl mx-auto">
      {children}
    </div>
  </section>
);

const Card = ({ children, className = "" }: { children?: React.ReactNode, className?: string }) => (
  <div className={`bg-white p-6 rounded-xl shadow-xl border border-brand-light ${className}`}>
    {children}
  </div>
);

// --- Sections ---

const Hero = () => (
  <header className="relative bg-brand-dark text-white pt-12 pb-24 overflow-hidden">
    <div className="absolute inset-0 bg-[url('https://picsum.photos/1920/1080?blur=10')] opacity-10 bg-cover bg-center"></div>
    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-brand-dark"></div>
    
    <div className="relative max-w-4xl mx-auto text-center px-4">
      <div className="inline-block bg-brand-primary/20 border border-brand-primary text-brand-accent rounded-full px-4 py-1 text-sm font-bold mb-6 animate-pulse">
        ⚠️ ATENÇÃO: Método Exclusivo e Limitado
      </div>
      
      <h1 className="text-4xl md:text-6xl font-black leading-tight mb-6">
        A CURA DEFINITIVA DA <span className="text-brand-primary bg-white px-2">ANSIEDADE</span> EM APENAS 7 DIAS.
      </h1>
      
      <p className="text-lg md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto font-medium">
        Descobre o protocolo clínico-natural que está a <span className="text-brand-accent font-bold">eliminar os sintomas físicos e emocionais</span> da ansiedade sem comprimidos, sem consultas intermináveis, sem perder anos preso ao mesmo problema.
      </p>

      <div className="flex flex-col items-center gap-4">
        {/* Anchor link handled by Button component logic */}
        <Button href="#checkout">
          Quero Curar a Minha Ansiedade Agora
        </Button>
        <p className="text-xs text-gray-400 flex items-center gap-1">
          <Lock className="w-3 h-3" /> Acesso Imediato e Seguro
        </p>
      </div>
    </div>
  </header>
);

const ProblemAgitation = () => (
  <Section className="bg-brand-dark text-white -mt-10 pt-0">
    <div className="bg-gray-900 border border-gray-700 rounded-2xl p-8 md:p-12 shadow-2xl">
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-10 text-brand-light">
        7 ÁUDIOS. 7 DIAS. A TUA CURA.
      </h2>
      
      <div className="space-y-6">
        {[
          "Respirar para acalmar o corpo e a mente instantaneamente.",
          "Relaxar tensões físicas crónicas que alimentam a tua ansiedade.",
          "Reprogramar pensamentos tóxicos com neurociência aplicada.",
          "Criar um 'refúgio interno' blindado contra qualquer crise."
        ].map((item, idx) => (
          <div key={idx} className="flex items-start gap-4">
            <div className="bg-brand-primary rounded-full p-1 mt-1 shrink-0">
              <CheckCircle2 className="w-5 h-5 text-white" />
            </div>
            <p className="text-lg md:text-xl font-medium">{item}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 text-center">
        <p className="text-brand-accent font-bold text-xl mb-2">
          🍃 A ansiedade não define quem tu és.
        </p>
        <p className="text-white text-lg">
          Este é o primeiro dia da tua liberdade emocional absoluta.
        </p>
      </div>
    </div>
  </Section>
);

const TargetAudience = () => (
  <Section className="bg-brand-light">
    <h2 className="text-3xl md:text-4xl font-black text-center text-brand-dark mb-12">
      PARA QUEM É ESTE ULTIMATO À ANSIEDADE?
    </h2>
    
    <div className="grid md:grid-cols-2 gap-6">
      {[
        "Para quem está farto de ser refém de medicamentos e quer retomar o controlo total da sua vida.",
        "Para quem já gastou rios de dinheiro em terapias que não trouxeram resultados práticos.",
        "Para quem sofre com insónias, palpitações, medo irracional e crises inesperadas.",
        "Para quem exige soluções rápidas, baseadas em ciência e não em promessas vazias."
      ].map((text, idx) => (
        <div key={idx} className="bg-white p-6 rounded-lg border-l-8 border-brand-primary shadow-sm hover:shadow-md transition-shadow">
          <p className="text-lg font-semibold text-gray-800 leading-snug">
            {text}
          </p>
        </div>
      ))}
    </div>
  </Section>
);

const HowItWorks = () => {
  const offerItems = [
    {
      title: "7 Guias de Chás Terapêuticos Anti-Ansiedade",
      desc: "Cada guia explica: para que serve, quando usar, como preparar e como combinar para máximos resultados."
    },
    {
      title: "7 Protocolos Diários Anti-Ansiedade (10 min/dia)",
      desc: "Passo a passo simples para reprogramar o sistema nervoso e eliminar sintomas físicos e emocionais."
    },
    {
      title: "7 Cartões SOS Anti-Crise (Imprimíveis)",
      desc: "Ferramentas rápidas para acalmar mente e corpo em minutos, mesmo em momentos de pânico."
    },
    {
      title: "Caderno de Auto-Avaliação da Ansiedade (Bónus)",
      desc: "Para medires o teu progresso e perceberes o que realmente funciona contigo."
    },
    {
      title: "Mapa Semanal de Rotinas Calmantes (Bónus)",
      desc: ""
    }
  ];

  return (
    <Section id="offer" className="bg-brand-dark text-white relative">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-green-900/40 to-transparent"></div>
      
      <div className="max-w-md mx-auto relative z-10">
        <div id="checkout" className="bg-white text-gray-900 rounded-3xl overflow-hidden shadow-[0_0_40px_rgba(5,150,105,0.4)] border-4 border-brand-primary transform hover:-translate-y-2 transition-transform duration-300 scroll-mt-12">
          <div className="bg-brand-primary p-6 text-center">
            <h3 className="text-2xl font-black text-white uppercase tracking-wider">Oferta Relâmpago</h3>
            <p className="text-green-100 text-sm mt-1">Acesso Vitalício</p>
          </div>
          
          <div className="p-8">
            <h4 className="text-xl font-bold text-center mb-6 text-brand-dark">🔥 O QUE VAIS RECEBER AGORA:</h4>
            <ul className="space-y-4 mb-8 text-left">
              {offerItems.map((item, i) => (
                <li key={i} className="flex flex-col gap-1">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-brand-primary shrink-0 mt-1" />
                    <span className="font-bold text-gray-900 text-sm md:text-base">{item.title}</span>
                  </div>
                  {item.desc && (
                    <p className="text-xs md:text-sm text-gray-600 ml-7 leading-relaxed">{item.desc}</p>
                  )}
                </li>
              ))}
            </ul>

            <div className="text-center mb-8">
              <span className="block text-gray-400 line-through text-lg font-bold">47€</span>
              <div className="flex justify-center items-start gap-1">
                <span className="text-6xl font-black text-brand-dark">17€</span>
                <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">HOJE</span>
              </div>
              <p className="text-xs text-gray-500 mt-2">Pagamento único. Sem mensalidades.</p>
            </div>

            <div className="flex justify-center w-full">
              <Button 
                className="w-full md:w-auto px-8 py-3 text-base md:text-lg" 
                href="https://pay.hotmart.com/S103416518L"
              >
                QUERO A MINHA CURA
              </Button>
            </div>
            
          </div>
        </div>
      </div>
    </Section>
  );
};

const Guarantee = () => (
  <Section className="bg-green-50">
    <div className="bg-white border-2 border-brand-primary/20 p-8 md:p-12 rounded-2xl flex flex-col md:flex-row items-center gap-8 shadow-lg">
      <div className="shrink-0">
        <ShieldCheck className="w-24 h-24 text-brand-primary" />
      </div>
      <div>
        <h3 className="text-2xl font-black text-brand-dark mb-4">GARANTIA INCONDICIONAL DE 7 DIAS</h3>
        <p className="text-gray-700 text-lg leading-relaxed">
          O risco é todo meu. Se em 7 dias não sentires uma transformação brutal na tua calma e bem-estar, devolvo 100% do teu dinheiro. Sem perguntas, sem letras pequenas. Envia um email e fazemos o reembolso.
        </p>
      </div>
    </div>
  </Section>
);

const Testimonials = () => {
  const reviews = [
    {
      name: "Lara",
      title: "A minha vida mudou completamente",
      text: "Eu voltei a dormir bem, a viver intensamente... voltei a ser aquela mulher que queria ser: feliz e contente. Cá em casa tudo flui melhor.",
      img: "https://picsum.photos/100/100?random=1"
    },
    {
      name: "Catarina",
      title: "Uma mudança de 180 graus",
      text: "Sentia dores constantes nas costas e um aperto no peito. Tentei conquistar isto durante 7 anos sem sucesso. Hoje, não sinto mais nada disso.",
      img: "https://picsum.photos/100/100?random=2"
    },
    {
      name: "Diana",
      title: "O melhor investimento da minha vida",
      text: "Não conseguia respirar, a garganta apertava. Cerca de três semanas depois, os sintomas físicos desapareceram. Voltei até a escrever.",
      img: "https://picsum.photos/100/100?random=3"
    }
  ];

  return (
    <Section className="bg-white">
      <div className="text-center mb-12">
        <p className="text-brand-primary font-bold tracking-widest uppercase mb-2">Histórias Reais</p>
        <h2 className="text-3xl md:text-4xl font-black text-brand-dark">ELAS LIBERTARAM-SE. AGORA É A TUA VEZ.</h2>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {reviews.map((review, i) => (
          <div key={i} className="bg-gray-50 p-6 rounded-xl relative hover:shadow-lg transition-all">
            <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
              <div className="w-16 h-16 rounded-full border-4 border-white overflow-hidden shadow-md">
                <img src={review.img} alt={review.name} className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="mt-8 text-center">
              <div className="flex justify-center gap-1 mb-4 text-brand-accent">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <h4 className="font-bold text-lg mb-2">"{review.title}"</h4>
              <p className="text-gray-600 text-sm mb-4 italic">"{review.text}"</p>
              <p className="font-black text-brand-dark">- {review.name}</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-12 text-center">
        <Button href="https://pay.hotmart.com/S103416518L">
          Quero Fazer Parte dos Resultados
        </Button>
      </div>
    </Section>
  );
};

const Bio = () => (
  <Section className="bg-white border-t border-gray-100">
    <div className="flex flex-col md:flex-row items-center gap-12">
      <div className="w-full md:w-1/2">
        <div className="relative">
          <div className="absolute inset-0 bg-brand-primary transform translate-x-4 translate-y-4 rounded-xl"></div>
          <img 
            src="https://i.ibb.co/v6zsrqDs/Gemini-Generated-Image-oxl828oxl828oxl8.png" 
            alt="Terapeuta Amanda Gama" 
            className="relative rounded-xl shadow-lg w-full z-10"
          />
        </div>
      </div>
      <div className="w-full md:w-1/2">
        <p className="text-brand-primary font-bold uppercase tracking-widest mb-2">A TUA MENTORA</p>
        <h2 className="text-4xl font-black text-brand-dark mb-6">Olá, eu sou a Amanda Gama.</h2>
        <div className="space-y-4 text-gray-700 leading-relaxed">
          <p>
            Sou terapeuta integrativa e já ajudei mais de 2.600 famílias a libertarem-se da ansiedade, do stress crónico e de dores físicas persistentes.
          </p>
          <p>
            Deixei uma carreira na área da engenharia para seguir o meu verdadeiro propósito: curar pessoas. Hoje uno ciência, conhecimento terapêutico e prática clínica para gerar resultados reais e duradouros.
          </p>
          <p className="font-semibold border-l-4 border-brand-accent pl-4 italic">
            "Com mais de 32 formações nacionais e internacionais, o meu foco é ajudar-te a recuperares a tua saúde física e emocional de forma rápida, natural e eficaz."
          </p>
        </div>
      </div>
    </div>
  </Section>
);

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    { q: "Preciso de ter experiência com terapias?", a: "Absolutamente não. O método é guiado passo-a-passo. Só precisas de ouvir." },
    { q: "Posso fazer mesmo que esteja a tomar medicação?", a: "Sim. Este método é natural e complementar. Nunca pares a medicação sem consultar o teu médico, mas este curso vai acelerar a tua recuperação." },
    { q: "Tenho pouco tempo. Consigo fazer?", a: "O método foi desenhado para pessoas ocupadas. 10 minutos por dia é tudo o que exigimos para veres resultados." },
    { q: "Como recebo o conteúdo?", a: "Imediatamente após o pagamento, recebes um email com os teus dados de acesso à nossa plataforma exclusiva." },
    { q: "É mesmo só 17€?", a: "Sim. É uma oferta de lançamento para ajudar o máximo de pessoas possível. O preço vai aumentar em breve." },
  ];

  return (
    <Section className="bg-brand-dark text-white">
      <h2 className="text-3xl font-black text-center mb-12 flex items-center justify-center gap-3">
        <span className="text-brand-accent">?</span> Perguntas Frequentes
      </h2>
      <div className="max-w-2xl mx-auto space-y-4">
        {faqs.map((item, i) => (
          <div key={i} className="border border-gray-700 rounded-lg bg-gray-900/50 overflow-hidden">
            <button 
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full p-4 text-left font-bold flex justify-between items-center hover:bg-gray-800 transition-colors"
            >
              <span className="text-sm md:text-base">{i + 1}. {item.q}</span>
              {openIndex === i ? <ChevronUp className="shrink-0 text-brand-primary" /> : <ChevronDown className="shrink-0 text-gray-400" />}
            </button>
            {openIndex === i && (
              <div className="p-4 bg-gray-800 text-gray-300 text-sm md:text-base border-t border-gray-700 animate-fadeIn">
                {item.a}
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="text-center mt-8 text-sm text-gray-400">
        Precisas de ajuda? <a href="#" className="text-brand-primary hover:underline">Fale com a equipa no WhatsApp</a>
      </div>
    </Section>
  );
};

const StickyCTA = () => {
  const handleScrollToCheckout = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById('checkout');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed bottom-0 left-0 w-full bg-white border-t-4 border-brand-accent p-4 shadow-2xl z-50 md:hidden flex items-center justify-between">
      <div className="flex flex-col">
        <span className="text-xs text-gray-500 line-through">47€</span>
        <span className="text-2xl font-black text-brand-dark">17€</span>
      </div>
      <a 
        href="#checkout"
        onClick={handleScrollToCheckout}
        className="bg-green-600 text-white font-bold py-2 px-6 rounded-full uppercase text-sm animate-pulse shadow-lg cursor-pointer"
      >
        Curar Ansiedade
      </a>
    </div>
  );
};

const Footer = () => (
  <footer className="bg-black text-gray-600 py-12 px-4 text-center text-xs md:text-sm">
    <div className="max-w-4xl mx-auto">
      <p className="mb-4 text-white font-bold text-lg">
        A ansiedade não define quem tu és.
      </p>
      <p className="mb-8">
        Este pode ser o primeiro dia da tua liberdade emocional.
      </p>
      <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-center gap-4">
        <a href="#" className="hover:text-white">Termos de Uso</a>
        <a href="#" className="hover:text-white">Política de Privacidade</a>
        <a href="#" className="hover:text-white">Contacto</a>
      </div>
      <p className="mt-8 opacity-50">
        © {new Date().getFullYear()} Amanda Gama Terapia. Todos os direitos reservados.
        <br />
        Este site não faz parte do site do Facebook ou Facebook Inc.
      </p>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="font-sans antialiased text-gray-900 bg-white min-h-screen pb-20 md:pb-0">
      <Hero />
      <ProblemAgitation />
      <TargetAudience />
      <HowItWorks />
      <Guarantee />
      <Testimonials />
      <Bio />
      <FAQ />
      <Footer />
      <StickyCTA />
    </div>
  );
}