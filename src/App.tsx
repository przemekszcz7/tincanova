/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  Facebook, 
  Instagram, 
  ChevronRight, 
  Fish, 
  Star,
  Quote,
  ExternalLink,
  UtensilsCrossed,
  Music,
  Waves
} from 'lucide-react';
import { useState, useEffect } from 'react';

// --- Components ---

const WaveDivider = ({ fill, flip = false, position = 'bottom' }: { fill: string, flip?: boolean, position?: 'top' | 'bottom' }) => (
  <div className={`wave-divider ${position === 'top' ? 'top-[-1px]' : 'bottom-[-1px]'} ${flip ? 'scale-x-[-1]' : ''}`}>
    <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
      <path 
        d="M0 30L60 25C120 20 240 10 360 15C480 20 600 40 720 50C840 60 960 60 1080 50C1200 40 1320 20 1380 10L1440 0V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V30Z" 
        fill={fill} 
      />
    </svg>
  </div>
);

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 px-6 md:px-12 ${isScrolled ? 'py-4 bg-bg-dark/95 backdrop-blur-xl shadow-2xl' : 'py-8 bg-transparent'}`}
    >
      <div className="container mx-auto flex justify-between items-center">
        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-4 cursor-pointer"
        >
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center p-0.5 overflow-hidden shadow-lg border border-white/20">
            <img src="https://i.postimg.cc/0yGC30Jh/615940896-1537040058276480-2955132922159609641-n.jpg" alt="Logo" loading="lazy" className="w-full h-full object-cover rounded-full" />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-2xl font-bold tracking-tight text-white leading-none">Tinca Nova</span>
            <span className="font-mono text-[8px] uppercase tracking-[0.4em] text-gold mt-1">Smażalnia Ryb</span>
          </div>
        </motion.div>
        
        <div className="hidden md:flex items-center gap-12 font-sub text-xs uppercase tracking-[0.3em] text-white/70">
          {['ryby', 'opinie', 'desery'].map((item) => (
            <motion.a 
              key={item}
              href={`#${item}`} 
              whileHover={{ color: "#D4922A", y: -2 }}
              className="hover:text-gold transition-colors relative group"
            >
              {item === 'ryby' ? 'Nasze Ryby' : item}
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-px bg-gold transition-all group-hover:w-full"></span>
            </motion.a>
          ))}
          <motion.a 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#kontakt" 
            className="px-8 py-3 bg-gold hover:bg-gold-light text-text font-bold rounded-full transition-all shadow-lg shadow-gold/20"
          >
            Kontakt
          </motion.a>
        </div>

        <div className="md:hidden">
          <a href="#kontakt" className="w-10 h-10 flex items-center justify-center border border-white/20 rounded-full text-white bg-white/5 backdrop-blur-sm"><Phone size={18} /></a>
        </div>
      </div>
    </motion.nav>
  );
};

const SectionTitle = ({ label, title, light = false }: { label: string, title: string, light?: boolean }) => (
  <div className="mb-12">
    <motion.p 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      className={`section-label mb-4 ${light ? 'text-white/70' : 'text-blue'}`}
    >
      ~ {label}
    </motion.p>
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      className={`text-4xl md:text-6xl font-display font-semibold leading-tight ${light ? 'text-white' : 'text-text'}`}
    >
      {title}
    </motion.h2>
  </div>
);

// --- Sections ---

export default function App() {
  return (
    <div className="relative overflow-x-hidden selection:bg-gold/30 selection:text-text">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen min-h-[800px] flex items-center justify-center bg-bg-dark overflow-hidden">
        {/* Background Overlay with Parallax style */}
        <div className="absolute inset-0 z-0 scale-110">
          <motion.div 
            initial={{ scale: 1.05 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center opacity-30"
          ></motion.div>
          <div className="absolute inset-0 bg-gradient-to-b from-bg-dark/60 via-bg-dark/40 to-bg-dark"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex justify-center mb-8">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: 100 }}
                  transition={{ delay: 0.5, duration: 1 }}
                  className="h-px bg-gold/50 self-center"
                ></motion.div>
                <p className="font-mono text-white/50 uppercase tracking-[0.5em] px-6 text-xs">PSZÓW</p>
                <motion.div 
                   initial={{ width: 0 }}
                   animate={{ width: 100 }}
                   transition={{ delay: 0.5, duration: 1 }}
                   className="h-px bg-gold/50 self-center"
                ></motion.div>
              </div>

              <h1 className="font-display text-[clamp(2.5rem,10vw,8.5rem)] leading-[0.85] font-bold text-white mb-10 tracking-tight text-glow">
                Smażalnia Ryb<br/>
                <span className="text-gold italic font-medium decoration-gold/20 underline underline-offset-8 decoration-1">Tinca Nova</span>
              </h1>
              
              <p className="font-sub text-xl md:text-2xl text-white/75 max-w-3xl mx-auto mb-14 font-light leading-relaxed">
                Prawdziwy smak morza w sercu Śląska. Ryby smażone z pasją według receptur przekazywanych z pokolenia na pokolenie.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
                <motion.a 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="#kontakt" 
                  className="btn-premium bg-gold hover:bg-gold-light text-text shadow-xl shadow-gold/20 min-w-[240px]"
                >
                  Zarezerwuj stolik
                </motion.a>
                <motion.a 
                  whileHover={{ backgroundColor: "rgba(255,255,255,0.1)", scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="#ryby" 
                  className="btn-premium border border-white/20 text-white min-w-[240px] backdrop-blur-sm"
                >
                  Odkryj menu <ChevronRight size={20} />
                </motion.a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Animated Background Elements */}
        <div className="absolute top-1/4 -left-20 opacity-5 text-white pointer-events-none rotate-12">
          <Fish size={400} strokeWidth={0.2} />
        </div>
        <div className="absolute -bottom-20 -right-20 opacity-5 text-gold pointer-events-none -rotate-12">
          <Waves size={500} strokeWidth={0.2} />
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30"
        >
          <span className="font-mono text-[10px] tracking-[0.3em] uppercase">Scroll to explore</span>
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-12 bg-gradient-to-b from-gold/50 to-transparent"
          />
        </motion.div>

        <WaveDivider fill="#FCFFFF" />
      </section>

      {/* Nasze Ryby Section */}
      <section id="ryby" className="py-40 bg-bg relative">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <SectionTitle label="Menu" title="Dary morza i rzek" />
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="mb-14 md:text-right"
            >
              <p className="font-accent text-gold text-3xl mb-2">Polecane przez Szefa</p>
              <p className="text-text-muted max-w-xs md:ml-auto">Każdego poranka wybieramy najlepsze ryby od zaufanych dostawców.</p>
            </motion.div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              "https://i.postimg.cc/4NXfTJKk/531865293-1397318885581932-4946854463781781864-n-(1).jpg",
              "https://i.postimg.cc/gkGzPYwW/532531455-1397318902248597-692401188231585391-n-(1).jpg",
              "https://i.postimg.cc/xdjNjW6Q/525901141-1383563840290770-766519804517820311-n.jpg"
            ].map((img, idx) => (
              <motion.div 
                key={`fish-${idx}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group relative"
              >
                <div className="premium-card overflow-hidden h-full flex flex-col bg-white p-2 will-change-transform">
                  <div className="relative overflow-hidden rounded-[1.5rem]">
                    <img 
                      src={img} 
                      alt={`Ryba ${idx + 1}`} 
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto block transition-transform duration-1000 group-hover:scale-110" 
                    />
                    <div className="absolute inset-0 bg-blue/10 opacity-0 group-hover:opacity-100 transition-all"></div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <WaveDivider fill="#086CA8" />
      </section>

      {/* Opinie Section */}
      <section id="opinie" className="py-40 bg-bg-dark relative text-white overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 -left-1/4 w-[600px] h-[600px] bg-blue-pale/10 rounded-full blur-[120px]"></div>
          <div className="absolute -bottom-1/4 -right-1/4 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[120px]"></div>
          <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-24">
            <SectionTitle label="Referencje" title="Kulinarne Doznania Naszych Gości" light />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { text: "Pyszne rybki, świetne miejsce, super dziewczyny. Atmosfera, która sprawia, że czujesz się jak na wakacjach nad samym Bałtykiem.", author: "Zadowolony Klient" },
              { text: "Przepyszna rybka, świeża, idealnie doprawiona i te porcje... Słuszne i uczciwe ceny. Na pewno będziemy stałymi bywalcami.", author: "Zadowolony Klient" },
              { text: "Miejsce odkryte przypadkiem, a stało się naszą ulubioną przystanią. Sandacz z surówkami to po prostu poezja smaku. Polecam każdemu!", author: "Zadowolony Klient" }
            ].map((review, idx) => (
              <motion.div 
                key={`review-${idx}`}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="glass p-12 rounded-[2.5rem] relative group border-white/5 will-change-transform"
              >
                <div className="absolute -top-6 left-12 w-12 h-12 bg-gold flex items-center justify-center rounded-2xl shadow-lg shadow-gold/20">
                  <Quote size={24} className="text-white" />
                </div>
                
                <p className="text-xl leading-relaxed mb-10 italic text-white/90 font-light">
                  "{review.text}"
                </p>
                
                <div className="flex items-center gap-5 pt-8 border-t border-white/10">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-pale/20 to-transparent rounded-2xl flex items-center justify-center text-gold border border-white/10">
                    <Facebook size={28} />
                  </div>
                  <div>
                    <h4 className="font-sub font-semibold text-lg">{review.author}</h4>
                    <div className="flex gap-1 items-center">
                      <div className="flex text-gold">
                        {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="mt-20 flex justify-center"
          >
            <a 
              href="https://www.facebook.com/profile.php?id=100059115007326&sk=reviews" 
              target="_blank" 
              className="px-8 py-4 border border-white/10 hover:border-white/30 rounded-full transition-all flex items-center gap-3 text-white/60 hover:text-white"
            >
              <Facebook size={18} /> Zobacz więcej opinii na Facebook <ExternalLink size={16} />
            </a>
          </motion.div>
        </div>

        <WaveDivider fill="#FCFFFF" />
      </section>

      {/* Desery Section */}
      <section id="desery" className="py-40 bg-bg relative">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <SectionTitle label="Słodki Finał" title="Chwile Zapomnienia" />
            <p className="text-text-muted text-xl font-light leading-relaxed">
              Wierzymy, że idealna uczta kończy się odrobiną słodyczy. Nasze desery to hołd dla tradycji, podany w nowoczesnej, eleganckiej formie.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              "https://i.postimg.cc/0yNpW1Pv/691130213-1638959668084518-1180744211583662575-n.jpg",
              "https://i.postimg.cc/QdMp4ZhL/691795710-1638958784751273-6855772541136766396-n.jpg",
              "https://i.postimg.cc/2S54cNrD/694101057-1638959664751185-3177050144790498995-n.jpg"
            ].map((img, idx) => (
              <motion.div 
                key={`deser-${idx}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: idx * 0.1 }}
                className="rounded-[2.5rem] overflow-hidden shadow-2xl relative group bg-white p-2 will-change-transform"
              >
                <img 
                  src={img} 
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto block rounded-[2rem]" 
                  alt={`Deser ${idx + 1}`} 
                />
              </motion.div>
            ))}
          </div>
        </div>

        <WaveDivider fill="#F2F8FC" />
      </section>

      {/* Kontakt & Info Section */}
      <section id="kontakt" className="py-40 bg-bg-section relative">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <SectionTitle label="Zapraszamy" title="Znajdź Swoją Przystań" />
              
              <div className="space-y-10">
                <div className="premium-card p-8 flex items-start gap-8 hover:bg-bg-soft">
                  <div className="w-16 h-16 bg-blue rounded-2xl flex items-center justify-center text-white shrink-0 shadow-lg shadow-blue/20">
                    <MapPin size={32} />
                  </div>
                  <div>
                    <h4 className="font-sub font-semibold text-xl mb-1">Miejsce</h4>
                    <p className="text-text-muted text-lg">ul. Żużlowa 55i, 44-370 Pszów</p>
                    <a href="https://maps.google.com" target="_blank" className="text-blue text-sm font-semibold hover:underline mt-2 inline-block">Nawiguj do celu</a>
                  </div>
                </div>

                <div className="premium-card p-8 flex items-start gap-8 hover:bg-bg-soft">
                  <div className="w-16 h-16 bg-blue rounded-2xl flex items-center justify-center text-white shrink-0 shadow-lg shadow-blue/20">
                    <Phone size={32} />
                  </div>
                  <div>
                    <h4 className="font-sub font-semibold text-xl mb-1">Rezerwacje</h4>
                    <p className="text-blue text-3xl font-display font-bold tracking-wider">609 123 633</p>
                    <p className="text-text-muted text-sm mt-1">Zadzwoń, aby zarezerwować najlepszy stolik</p>
                  </div>
                </div>

                <div className="premium-card p-8 flex items-start gap-8 hover:bg-bg-soft">
                  <div className="w-16 h-16 bg-blue rounded-2xl flex items-center justify-center text-white shrink-0 shadow-lg shadow-blue/20">
                    <Clock size={32} />
                  </div>
                  <div className="flex-grow">
                    <h4 className="font-sub font-semibold text-xl mb-4">Godziny Otwarcia</h4>
                    <div className="space-y-3">
                       <div className="flex justify-between items-center bg-bg-dark/[0.03] p-3 rounded-xl">
                         <span className="text-text-muted font-medium">Poniedziałek</span>
                         <span className="px-3 py-1 bg-white text-gold font-bold text-xs uppercase rounded-full border border-gold/20 shadow-sm">Zamknięte</span>
                       </div>
                       <div className="flex justify-between items-center bg-white p-3 rounded-xl shadow-sm border border-border">
                         <span className="text-text font-medium">Wtorek — Niedziela</span>
                         <span className="font-mono font-bold text-blue">12:00 — 20:00</span>
                       </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 pt-6">
                    <a href="https://www.facebook.com/profile.php?id=100059115007326" className="flex-1 btn-premium bg-blue text-white hover:bg-blue-deep group">
                      <Facebook size={20} className="group-hover:scale-110 transition-transform" /> Facebook
                    </a>
                    <a href="https://www.tiktok.com/@smazalniaryb_tincanova" className="flex-1 btn-premium border border-blue/20 text-blue hover:bg-blue/5 group">
                      <Music size={20} className="group-hover:scale-110 transition-transform" /> TikTok
                    </a>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="h-full min-h-[600px] rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white relative group ring-1 ring-black/5"
            >
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2561.603792543724!2d18.354172577013152!3d50.05625301566783!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x471144b63c244f4b%3A0xe2cecb5b3ea78bf3!2zxbt1xbxsb3dhIDU1SSwgNDQtMzcwIFBzesOzdw!5e0!3m2!1spl!2spl!4v1779177988638!5m2!1spl!2spl" 
                className="w-full h-full grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000" 
                style={{ border: 0 }} 
                allowFullScreen={true}
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
              <div className="absolute top-6 left-6 p-4 glass rounded-2xl flex items-center gap-3">
                <div className="w-10 h-10 bg-blue rounded-full flex items-center justify-center text-white">
                  <MapPin size={20} />
                </div>
                <div>
                   <p className="text-[10px] uppercase tracking-widest text-white/60 font-mono">Location</p>
                   <p className="text-white font-semibold">Tinca Nova, Pszów</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-bg-dark text-white py-32 relative overflow-hidden">
        <WaveDivider fill="#054F7A" position="top" flip />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-16 text-center md:text-left">
            <div>
              <h2 className="font-display text-7xl font-bold mb-6 text-white tracking-tighter">Tinca Nova</h2>
              <p className="font-accent text-gold text-3xl mb-8">Z miłości do ryb i spokoju</p>
              <div className="flex justify-center md:justify-start gap-4">
                 {[Facebook, Music].map((Icon, i) => (
                   <a key={i} href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-blue transition-all">
                      <Icon size={20} />
                   </a>
                 ))}
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-x-16 gap-y-8">
              <div>
                <h5 className="font-mono text-xs uppercase tracking-[.3em] text-gold mb-6">Menu</h5>
                <ul className="space-y-4 text-white/60 font-light">
                  <li><a href="#ryby" className="hover:text-white transition-colors">Nasze Ryby</a></li>
                  <li><a href="#desery" className="hover:text-white transition-colors">Desery</a></li>
                </ul>
              </div>
              <div>
                <h5 className="font-mono text-xs uppercase tracking-[.3em] text-gold mb-6">Przystań</h5>
                <ul className="space-y-4 text-white/60 font-light">
                  <li><a href="#opinie" className="hover:text-white transition-colors">Opinie</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Galeria</a></li>
                  <li><a href="#kontakt" className="hover:text-white transition-colors">Kontakt</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Vouchery</a></li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="w-full h-px bg-white/5 mt-24 mb-12"></div>
          
          <div className="flex flex-col md:flex-row justify-center items-center gap-8 text-white/30 text-[10px] font-mono tracking-widest uppercase">
            <p>© 2026 Smażalnia Ryb Tinca Nova. Wszystkie prawa zastrzeżone.</p>
          </div>
        </div>

        {/* Decorative elements */}
      </footer>
    </div>
  );
}
