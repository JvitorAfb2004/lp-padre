import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, 
  ShoppingBag, 
  PlayCircle, 
  Cross, 
  Menu, 
  X, 
  Instagram, 
  Youtube, 
  Mail,
  ArrowRight,
  Play,
  Star,
  CheckCircle2,
  Plus,
  Minus,
  ChevronDown,
  Send,
  Smartphone
} from 'lucide-react';

/* --- FONTS INJECTION --- */
const FontStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700&family=Poppins:wght@300;400;500;600&display=swap');
    
    body {
      font-family: 'Poppins', sans-serif;
    }
    h1, h2, h3, h4, h5, h6, .font-title {
      font-family: 'Montserrat', sans-serif;
    }
    
    /* Smooth Scroll Behavior */
    html {
      scroll-behavior: smooth;
    }
  `}</style>
);

/* --- ASSETS --- */
const IMAGES = {
  heroBg: "https://images.unsplash.com/photo-1510936111840-65e151ad71bb?q=80&w=2090&auto=format&fit=crop",
  priestPortrait: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop", 
  videoThumbnail: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?q=80&w=2070&auto=format&fit=crop", 
  courses: "https://images.unsplash.com/photo-1507692049790-de58293a4697?q=80&w=2070&auto=format&fit=crop",
  store: "https://images.unsplash.com/photo-1620401490278-2d6eb7543c70?q=80&w=2070&auto=format&fit=crop",
  blog: "https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=1973&auto=format&fit=crop",
  modalImage: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop",
  // Nova imagem para a seção do Telegram (Celular/App)
  community: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1974&auto=format&fit=crop" 
};

/* --- COMPONENTS --- */

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-[#0f0f0f]/90 backdrop-blur-md py-4 shadow-xl border-b border-white/5' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3"
        >
          {/* Logo Minimalista */}
          <div className="w-10 h-10 bg-amber-600 rounded-sm flex items-center justify-center shadow-lg shadow-amber-600/20">
            <span className="font-title font-bold text-white text-xl">P</span>
          </div>
          <span className="text-lg font-bold text-white tracking-wide uppercase font-title">Pe. Antônio</span>
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-10 items-center">
          {['Sobre', 'Cursos', 'Loja', 'Blog'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-gray-300 hover:text-amber-500 transition-colors font-medium text-sm uppercase tracking-wider">
              {item}
            </a>
          ))}
          <button className="px-6 py-2.5 bg-transparent border border-amber-600 text-amber-500 rounded hover:bg-amber-600 hover:text-white transition-all duration-300 font-semibold text-sm uppercase tracking-wide">
            Área de Membros
          </button>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white">
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0f0f0f] border-b border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {['Sobre', 'Cursos', 'Loja', 'Blog'].map((item) => (
                <a key={item} onClick={() => setIsOpen(false)} href={`#${item.toLowerCase()}`} className="text-gray-300 hover:text-amber-500 py-3 border-b border-white/5 font-medium">
                  {item}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 bg-[#0a0a0a] overflow-hidden">
      
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-amber-600/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/3 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-16 items-center relative z-10">
        
        {/* Left Column: Text */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-xs font-semibold text-gray-300 uppercase tracking-widest">Inscrições Abertas</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6 font-title">
            Fé que ilumina, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">Verdade que liberta.</span>
          </h1>
          
          <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-lg">
            Junte-se a mais de 20 mil alunos na Comunidade Padre Antônio e aprofunde sua espiritualidade com teologia sólida e oração constante.
          </p>

          <div className="flex flex-wrap gap-4">
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 bg-amber-600 text-white font-bold rounded shadow-lg shadow-amber-600/25 hover:bg-amber-700 transition-all uppercase tracking-wide text-sm"
            >
              Quero ser Membro
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 bg-transparent border border-white/20 text-white font-bold rounded hover:bg-white/5 transition-all uppercase tracking-wide text-sm flex items-center gap-2"
            >
              Conhecer Cursos
            </motion.button>
          </div>

          <div className="mt-12 flex items-center gap-4 text-sm text-gray-500 font-medium">
            <div className="flex -space-x-3">
              {[1,2,3,4].map(i => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-[#0a0a0a] bg-gray-700 overflow-hidden">
                   <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="aluno" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <p>Junte-se a 20.000+ alunos</p>
          </div>
        </motion.div>

        {/* Right Column: Video Player Style */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          {/* Decorative Border/Backdrop */}
          <div className="absolute -inset-4 border border-white/10 rounded-2xl z-0 transform rotate-2"></div>
          <div className="absolute -inset-4 border border-amber-600/20 rounded-2xl z-0 transform -rotate-1"></div>

          {/* Video Container */}
          <div className="relative rounded-xl overflow-hidden shadow-2xl bg-black aspect-video group cursor-pointer border border-white/10">
            <img 
              src={IMAGES.videoThumbnail} 
              alt="Última Homilia" 
              className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity duration-500"
            />
            
            {/* Play Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 bg-amber-600/90 rounded-full flex items-center justify-center backdrop-blur-sm shadow-[0_0_30px_rgba(217,119,6,0.4)] group-hover:scale-110 transition-transform duration-300">
                <Play className="w-8 h-8 text-white fill-current ml-1" />
              </div>
            </div>

            {/* Video Info Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 to-transparent">
              <p className="text-amber-400 text-xs font-bold uppercase tracking-wider mb-1">Vídeo em Destaque</p>
              <h3 className="text-white text-xl font-bold font-title">A Importância da Vida de Oração</h3>
            </div>
          </div>
        </motion.div>
      </div>

       {/* Scroll Indicator - NEW */}
       <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 2, duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        onClick={() => document.getElementById('sobre').scrollIntoView()}
      >
        <span className="text-[10px] uppercase tracking-widest text-gray-500">Descubra Mais</span>
        <ChevronDown className="w-4 h-4 text-amber-600" />
      </motion.div>
    </section>
  );
};

const SectionHeading = ({ children, subtitle, centered = false }) => (
  <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
    {subtitle && <span className="text-amber-500 font-bold uppercase tracking-widest text-xs mb-2 block">{subtitle}</span>}
    <h2 className="text-3xl md:text-4xl font-bold text-white font-title relative inline-block">
      {children}
      <span className={`absolute -bottom-3 ${centered ? 'left-1/2 -translate-x-1/2' : 'left-0'} w-1/3 h-1 bg-amber-600 rounded-full`}></span>
    </h2>
  </div>
);

const BioSection = () => {
  return (
    <section id="sobre" className="py-24 bg-[#0f0f0f] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-12 items-center">
        
        {/* Imagem (Esquerda - Ocupa 5 colunas) */}
        <div className="md:col-span-5 relative">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative z-10 rounded-sm overflow-hidden border-l-4 border-amber-600 shadow-2xl"
          >
            <img src={IMAGES.priestPortrait} alt="Padre Antônio" className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-700" />
          </motion.div>
          {/* Quote flutuante */}
          <div className="absolute -bottom-6 -right-6 bg-[#1a1a1a] p-6 max-w-xs shadow-xl border border-white/5 z-20 hidden md:block">
            <p className="text-gray-300 italic text-sm font-serif">"A santidade não é um luxo de alguns, mas um dever simples para você e para mim."</p>
          </div>
        </div>

        {/* Texto (Direita - Ocupa 7 colunas) */}
        <div className="md:col-span-7">
          <SectionHeading subtitle="Sobre o Sacerdote">Quem é Padre Antônio?</SectionHeading>
          
          <div className="space-y-6 text-gray-400 leading-relaxed text-lg">
            <p>
              Ordenado em 2010, Padre Antônio Silva tem dedicado seu ministério à formação de leigos conscientes e à celebração reverente dos sacramentos.
            </p>
            <p>
              Mestre em Teologia Dogmática, ele traduz conceitos complexos da fé em uma linguagem acessível e transformadora. Sua missão online começou timidamente em 2018 e hoje alcança milhões de almas sedentas pela Verdade.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-6">
             <div className="bg-[#151515] p-6 rounded border border-white/5 hover:border-amber-600/30 transition-colors">
                <h4 className="text-3xl font-bold text-white font-title mb-1">15 Anos</h4>
                <p className="text-sm text-gray-500 uppercase font-medium">de Sacerdócio</p>
             </div>
             <div className="bg-[#151515] p-6 rounded border border-white/5 hover:border-amber-600/30 transition-colors">
                <h4 className="text-3xl font-bold text-white font-title mb-1">50.000+</h4>
                <p className="text-sm text-gray-500 uppercase font-medium">Vidas Impactadas</p>
             </div>
          </div>
        </div>

      </div>
    </section>
  );
};

const FeaturesSection = () => {
  return (
    <section className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white font-title mb-6">Tudo o que você precisa para sua caminhada</h2>
          <p className="text-gray-400">Nossa plataforma foi desenhada para ser seu refúgio espiritual diário, oferecendo conteúdo, produtos e comunidade.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <motion.div 
            whileHover={{ y: -10 }}
            className="bg-[#111] p-8 rounded-lg border border-white/5 hover:border-amber-600/50 transition-all group"
          >
            <div className="w-14 h-14 bg-amber-600/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-amber-600 transition-colors">
              <PlayCircle className="text-amber-600 w-7 h-7 group-hover:text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3 font-title">Cursos de Formação</h3>
            <p className="text-gray-400 mb-6 text-sm leading-relaxed">
              Acesse aulas exclusivas sobre Sagrada Escritura, Catecismo e História da Igreja. Conteúdo denso explicado de forma simples.
            </p>
            <a href="#" className="text-amber-500 font-bold text-sm uppercase tracking-wide flex items-center gap-2 group-hover:gap-3 transition-all">
              Conhecer Cursos <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>

          {/* Card 2 */}
          <motion.div 
            whileHover={{ y: -10 }}
            className="bg-[#111] p-8 rounded-lg border border-white/5 hover:border-amber-600/50 transition-all group"
          >
            <div className="w-14 h-14 bg-amber-600/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-amber-600 transition-colors">
              <ShoppingBag className="text-amber-600 w-7 h-7 group-hover:text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3 font-title">Loja Oficial</h3>
            <p className="text-gray-400 mb-6 text-sm leading-relaxed">
              Adquira livros recomendados pelo Padre, terços personalizados e artigos religiosos de alta qualidade para seu lar.
            </p>
            <a href="#" className="text-amber-500 font-bold text-sm uppercase tracking-wide flex items-center gap-2 group-hover:gap-3 transition-all">
              Visitar Loja <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>

          {/* Card 3 */}
          <motion.div 
            whileHover={{ y: -10 }}
            className="bg-[#111] p-8 rounded-lg border border-white/5 hover:border-amber-600/50 transition-all group"
          >
            <div className="w-14 h-14 bg-amber-600/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-amber-600 transition-colors">
              <BookOpen className="text-amber-600 w-7 h-7 group-hover:text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3 font-title">Blog e Reflexões</h3>
            <p className="text-gray-400 mb-6 text-sm leading-relaxed">
              Textos semanais abordando temas atuais sob a ótica da fé católica, além das homilias dominicais transcritas.
            </p>
            <a href="#" className="text-amber-500 font-bold text-sm uppercase tracking-wide flex items-center gap-2 group-hover:gap-3 transition-all">
              Ler Artigos <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const BenefitsSection = () => {
  const benefits = [
    "Acesso ilimitado a mais de 20 cursos",
    "Lives mensais de direção espiritual",
    "Material de apoio em PDF para download",
    "Grupo exclusivo no Telegram",
    "Desconto de 15% na Loja Oficial",
    "Certificado de conclusão dos cursos"
  ];

  return (
    <section className="py-24 bg-[#0f0f0f] relative overflow-hidden">
      {/* Texture Background */}
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(#d97706 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center relative z-10">
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
        >
          <SectionHeading subtitle="Junte-se a nós">Por que ser um Membro?</SectionHeading>
          <p className="text-gray-400 text-lg mb-8 leading-relaxed">
            A vida espiritual exige constância. Nossa comunidade oferece o ambiente seguro e os recursos necessários para que sua fé não apenas sobreviva, mas floresça.
          </p>
          
          <div className="grid sm:grid-cols-2 gap-4">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-amber-600 shrink-0" />
                <span className="text-gray-300 text-sm font-medium">{benefit}</span>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <button className="bg-amber-600 hover:bg-amber-700 text-white px-10 py-4 rounded font-bold shadow-lg shadow-amber-600/20 transition-all uppercase tracking-wide text-sm w-full sm:w-auto">
              Tornar-se Membro Agora
            </button>
          </div>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           className="relative"
        >
           <div className="absolute -inset-4 bg-gradient-to-tr from-amber-600/20 to-transparent rounded-lg blur-2xl"></div>
           <img 
            src="https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=1974&auto=format&fit=crop" 
            alt="Comunidade reunida" 
            className="relative rounded-lg shadow-2xl border border-white/10 w-full object-cover h-[500px]"
           />
           {/* Card Flutuante */}
           <div className="absolute bottom-8 left-8 bg-[#1a1a1a]/90 backdrop-blur-md p-6 rounded border border-amber-500/30 max-w-xs shadow-xl">
              <div className="flex items-center gap-2 mb-2 text-amber-500">
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
              </div>
              <p className="text-white font-bold font-title">"O melhor investimento que fiz para minha família."</p>
           </div>
        </motion.div>
      </div>
    </section>
  );
};

const TestimonialCard = ({ name, role, text, image }) => (
  <div className="bg-[#111] p-8 rounded border border-white/5 relative group hover:border-amber-600/30 transition-colors">
    <div className="absolute top-8 right-8 text-amber-600/20">
       <span className="text-6xl font-serif">"</span>
    </div>
    <div className="flex items-center gap-4 mb-6">
      <img src={image} alt={name} className="w-14 h-14 rounded-full object-cover border-2 border-amber-600/50" />
      <div>
        <h4 className="text-white font-bold font-title">{name}</h4>
        <p className="text-amber-600 text-xs uppercase tracking-wide font-semibold">{role}</p>
      </div>
    </div>
    <p className="text-gray-400 text-sm leading-relaxed relative z-10">
      {text}
    </p>
    <div className="flex gap-1 mt-6 text-amber-500">
      {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
    </div>
  </div>
);

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Maria Helena",
      role: "Aluna há 2 anos",
      text: "Eu sempre ia à missa, mas não entendia a profundidade do que acontecia ali. As aulas do Padre Antônio abriram meus olhos para a beleza da liturgia.",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1888&auto=format&fit=crop"
    },
    {
      name: "Carlos Eduardo",
      role: "Membro da Comunidade",
      text: "O material sobre as virtudes mudou a forma como educo meus filhos. É um conteúdo que toda família católica deveria ter acesso.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1887&auto=format&fit=crop"
    },
    {
      name: "Ana Paula",
      role: "Aluna do Curso de Bíblia",
      text: "A didática do Padre é impressionante. Ele consegue explicar teologia profunda de um jeito que toca o coração e faz a gente querer ser santo.",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop"
    }
  ];

  return (
    <section className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading subtitle="Depoimentos" centered>O impacto na vida dos alunos</SectionHeading>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
            >
              <TestimonialCard {...t} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-white/10 last:border-0">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex justify-between items-center text-left focus:outline-none group"
      >
        <span className={`text-lg font-medium font-title transition-colors ${isOpen ? 'text-amber-500' : 'text-gray-200 group-hover:text-amber-500'}`}>
          {question}
        </span>
        <div className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
           <ChevronDown className={`w-5 h-5 ${isOpen ? 'text-amber-500' : 'text-gray-500'}`} />
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-gray-400 leading-relaxed pr-8">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQSection = () => {
  const faqs = [
    {
      question: "Os cursos têm certificado?",
      answer: "Sim! Ao concluir todas as aulas de qualquer curso da plataforma, você pode emitir um certificado digital personalizado diretamente na sua área de membros."
    },
    {
      question: "Como funciona o acesso à comunidade?",
      answer: "A assinatura é anual ou mensal. Enquanto sua assinatura estiver ativa, você tem acesso irrestrito a todo o conteúdo, incluindo cursos passados e lançamentos futuros."
    },
    {
      question: "Serve para quem está começando na fé?",
      answer: "Com certeza. Temos trilhas de aprendizado específicas para iniciantes, começando pelos fundamentos do Catecismo e introdução à Bíblia."
    },
    {
      question: "Posso cancelar quando quiser?",
      answer: "Sim. Você tem garantia incondicional de 7 dias. Após esse período, pode cancelar a renovação automática a qualquer momento direto no painel."
    }
  ];

  return (
    <section className="py-24 bg-[#0f0f0f]">
      <div className="max-w-3xl mx-auto px-6">
        <SectionHeading subtitle="Dúvidas" centered>Perguntas Frequentes</SectionHeading>
        <div className="bg-[#151515] rounded-lg border border-white/5 p-8 shadow-2xl">
          {faqs.map((faq, idx) => (
            <FAQItem key={idx} {...faq} />
          ))}
        </div>
      </div>
    </section>
  );
};

/* --- NOVO COMPONENTE DE NEWSLETTER (MODAL) --- */
const NewsletterModal = ({ isOpen, onClose }) => {
  // Efeito para bloquear o scroll da página quando o modal estiver aberto
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    // Cleanup ao desmontar
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div 
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-[#111] border border-amber-600/30 w-full max-w-4xl grid md:grid-cols-2 rounded-lg overflow-hidden shadow-2xl relative"
        >
          {/* Close Button */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 z-10 text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Left Side: Image */}
          <div className="relative hidden md:block">
            <img 
              src={IMAGES.modalImage} 
              alt="Oração" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#111]"></div>
          </div>

          {/* Right Side: Form */}
          <div className="p-8 md:p-12 flex flex-col justify-center">
            <span className="text-amber-500 font-bold uppercase tracking-widest text-xs mb-3">Evangelho Diário</span>
            <h3 className="text-2xl font-bold text-white font-title mb-4">Comece seu dia na Presença de Deus</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Junte-se a 15.000+ católicos que recebem a meditação do Evangelho feita pelo Padre Antônio, todos os dias, gratuitamente.
            </p>

            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onClose(); }}>
              <div>
                <input 
                  type="text" 
                  placeholder="Seu primeiro nome" 
                  className="w-full bg-[#1a1a1a] border border-white/10 text-white px-4 py-3 rounded text-sm focus:outline-none focus:border-amber-600 transition-colors"
                />
              </div>
              <div>
                <input 
                  type="email" 
                  placeholder="Seu melhor e-mail" 
                  className="w-full bg-[#1a1a1a] border border-white/10 text-white px-4 py-3 rounded text-sm focus:outline-none focus:border-amber-600 transition-colors"
                />
              </div>
              <button className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 rounded text-sm uppercase tracking-wide transition-all shadow-lg shadow-amber-600/20">
                Quero Receber
              </button>
            </form>
            <p className="text-gray-600 text-xs mt-4 text-center">
              Respeitamos sua privacidade. Cancele a qualquer momento.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

/* --- NEWSLETTER SECTION (STATIC) --- */
const NewsletterSection = () => {
  return (
    <section className="py-20 bg-[#0f0f0f] relative overflow-hidden border-t border-white/5">
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <div className="mb-8">
          <span className="text-amber-500 font-bold uppercase tracking-widest text-xs mb-2 block">Não perca nada</span>
          <h2 className="text-3xl font-bold text-white font-title mb-4">Inscreva-se na nossa Newsletter</h2>
          <p className="text-gray-400 max-w-lg mx-auto">
            Receba novidades da loja, avisos de novos cursos e as homilias da semana direto na sua caixa de entrada.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
          <div className="relative flex-1">
            <input 
              type="email" 
              placeholder="Digite seu melhor e-mail" 
              className="w-full bg-[#1a1a1a] border border-white/10 text-white px-6 py-4 rounded focus:outline-none focus:border-amber-600 transition-colors"
            />
            <Mail className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
          </div>
          <button className="bg-white text-black hover:bg-amber-500 hover:text-white px-8 py-4 rounded font-bold transition-all flex items-center justify-center gap-2">
            Receber <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  )
}

const CTASection = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img src={IMAGES.heroBg} alt="Background" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[#0a0a0a]/90"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-5xl font-bold text-white font-title mb-6">
            Não caminhe sozinho na sua fé.
          </h2>
          <p className="text-gray-300 text-lg mb-8 leading-relaxed">
            Faça parte da nossa comunidade exclusiva no Telegram e receba conteúdos diários, avisos de lives e materiais de apoio para sua oração.
          </p>
          <ul className="space-y-3 mb-8">
            {['Áudios exclusivos de direção espiritual', 'Acesso antecipado aos cursos', 'Descontos especiais na loja'].map((item, idx) => (
              <li key={idx} className="flex items-center text-gray-400">
                <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-3"></div>
                {item}
              </li>
            ))}
          </ul>
          <button className="bg-amber-600 hover:bg-amber-700 text-white px-10 py-4 rounded font-bold shadow-lg transition-all uppercase tracking-wide text-sm">
            Entrar no Grupo VIP
          </button>
        </div>
        
        {/* Right Side: Image Mockup */}
        <div className="relative hidden md:block">
            {/* Abstract glow */}
            <div className="absolute -inset-4 bg-amber-600/20 rounded-full blur-2xl"></div>
            
            {/* Main Image */}
            <img 
              src={IMAGES.community} 
              alt="Comunidade no Telegram" 
              className="relative w-80 h-96 object-cover rounded-2xl shadow-2xl border border-white/10 rotate-3 hover:rotate-0 transition-all duration-500"
            />
            
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-[#1a1a1a] p-4 rounded-lg border border-amber-500/30 shadow-xl flex items-center gap-3 animate-bounce" style={{ animationDuration: '3s' }}>
               <div className="w-12 h-12 bg-amber-600/20 rounded-full flex items-center justify-center border border-amber-600/50">
                 <Send className="w-6 h-6 text-amber-500 ml-1" />
               </div>
               <div>
                 <p className="text-white font-bold text-sm">Grupo VIP</p>
                 <p className="text-xs text-gray-400">Telegram</p>
               </div>
            </div>
         </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#050505] pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 bg-amber-600 rounded-sm flex items-center justify-center">
               <span className="font-title font-bold text-white">P</span>
            </div>
            <span className="text-xl font-bold text-white font-title">Pe. Antônio Silva</span>
          </div>
          <p className="text-gray-500 font-normal max-w-sm mb-6 leading-relaxed">
            Restaurando a sacralidade no dia a dia. Uma iniciativa para evangelizar através da beleza e da verdade.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 bg-[#1a1a1a] rounded flex items-center justify-center text-gray-400 hover:bg-amber-600 hover:text-white transition-all">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 bg-[#1a1a1a] rounded flex items-center justify-center text-gray-400 hover:bg-amber-600 hover:text-white transition-all">
              <Youtube className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 bg-[#1a1a1a] rounded flex items-center justify-center text-gray-400 hover:bg-amber-600 hover:text-white transition-all">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold font-title mb-6 uppercase text-sm tracking-wider">Navegação</h4>
          <ul className="space-y-4">
            {['Início', 'Sobre o Padre', 'Agenda', 'Contato'].map(item => (
              <li key={item}>
                <a href="#" className="text-gray-500 hover:text-amber-500 transition-colors text-sm font-medium">{item}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold font-title mb-6 uppercase text-sm tracking-wider">Legal</h4>
          <ul className="space-y-4">
            {['Política de Privacidade', 'Termos de Uso', 'Trocas e Devoluções'].map(item => (
              <li key={item}>
                <a href="#" className="text-gray-500 hover:text-amber-500 transition-colors text-sm font-medium">{item}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-gray-600 text-xs gap-4 font-medium">
        <p>© 2025 Padre Antônio Silva. Todos os direitos reservados.</p>
        
        <div className="flex flex-col md:flex-row gap-1 items-center">
            <span className="opacity-50">Desenvolvido por</span>
            <a href="https://joaovitorafb.site/" target="_blank" rel="noopener noreferrer" className="text-amber-600 hover:text-amber-500 font-bold transition-colors">
                J.VITOR
            </a>
        </div>
      </div>
    </footer>
  );
};

/* --- MAIN APP --- */

export default function App() {
  const [showNewsletterModal, setShowNewsletterModal] = useState(false);

  useEffect(() => {
    // Timer para mostrar o modal após 3 segundos
    const timer = setTimeout(() => {
      setShowNewsletterModal(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-[#0a0a0a] min-h-screen text-gray-200 selection:bg-amber-600 selection:text-white">
      <FontStyles />
      <Navbar />
      
      {/* Modal Automático */}
      <NewsletterModal 
        isOpen={showNewsletterModal} 
        onClose={() => setShowNewsletterModal(false)} 
      />

      <Hero />
      <BioSection />
      <FeaturesSection />
      <BenefitsSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
      <NewsletterSection />
      <Footer />
    </div>
  );
}