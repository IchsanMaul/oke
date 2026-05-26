import { motion, AnimatePresence } from "motion/react";
import { Menu, Music2, Mail, Quote, Link2, Calendar, MapPin, Home, User, Heart, Leaf, Volume2, VolumeX } from "lucide-react";
import { useEffect, useState, ReactNode, useRef } from "react";
import priaImg from "./pria.png";
import wanitaImg from "./wanita.png";

const MempelaiCard = ({ name, parents, image }: { name: string; parents: string; image: string; role: string }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.5 }}
    className="flex flex-col items-center text-center"
  >
    <div className="relative w-48 h-48 md:w-56 md:h-56 mb-6">
      <div className="absolute inset-0 rounded-full border-2 border-gold m-2 z-10" />
      <div className="w-full h-full rounded-full overflow-hidden border-4 border-white shadow-ambient">
        <img src={image} alt={name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
      </div>
    </div>
    <h4 className="text-2xl md:text-3xl font-bold font-serif text-primary mb-2">{name}</h4>
    <p className="text-zinc-600 mb-4">{parents}</p>
  </motion.div>
);

const EventCard = ({ title, date, time, location, icon: Icon, mapUrl }: { title: string; date: string; time: string; location: string; icon: any; mapUrl?: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    className="bg-white p-8 rounded-3xl shadow-ambient border border-sage-light/10 flex flex-col items-center text-center h-full"
  >
    <div className="w-16 h-16 rounded-full bg-sage-light/10 flex items-center justify-center text-primary mb-6">
      <Icon size={32} />
    </div>
    <h4 className="text-2xl font-bold font-serif text-primary mb-4">{title}</h4>
    <div className="space-y-2 mb-8 text-zinc-700">
      <p className="font-semibold">{date}</p>
      <p>{time}</p>
      <p className="text-zinc-500 mt-2 text-sm md:text-base leading-relaxed">{location}</p>
    </div>
    {mapUrl && (
      <a 
        href={mapUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto border border-primary text-primary px-6 py-2 rounded-full font-semibold hover:bg-primary hover:text-white transition-all flex items-center gap-2 group"
      >
        <MapPin size={18} className="group-hover:animate-bounce" />
        Lihat Lokasi
      </a>
    )}
  </motion.div>
);

const Section = ({ id, children, className = "" }: { id: string; children: ReactNode; className?: string }) => (
  <section id={id} className={`scroll-mt-20 ${className}`}>
    {children}
  </section>
);

export default function App() {
  const [isOpen, setIsOpen] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(id);
    }
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.error("Audio playback error:", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  useEffect(() => {
    // Attempt to play on mount
    if (audioRef.current) {
      audioRef.current.play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(e => {
          console.log("Autoplay was blocked by browser. Music will play upon first user interaction.", e);
        });
    }

    // One-time listener to start the music upon first user interaction
    const startMusicOnInteraction = () => {
      if (audioRef.current && audioRef.current.paused) {
        audioRef.current.play()
          .then(() => {
            setIsPlaying(true);
          })
          .catch(e => {
            console.error("Audio play failed on interaction:", e);
          });
      }
      cleanupInteractionListeners();
    };

    const cleanupInteractionListeners = () => {
      window.removeEventListener("click", startMusicOnInteraction);
      window.removeEventListener("scroll", startMusicOnInteraction);
      window.removeEventListener("touchstart", startMusicOnInteraction);
    };

    window.addEventListener("click", startMusicOnInteraction);
    window.addEventListener("scroll", startMusicOnInteraction);
    window.addEventListener("touchstart", startMusicOnInteraction);

    return () => {
      cleanupInteractionListeners();
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = ["home", "mempelai", "acara"];
      const current = sections.find(id => {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen selection:bg-primary/20">
      <div className="fixed inset-0 pattern-bg pointer-events-none z-0" />
      
      {/* Audio Element */}
      <audio 
        ref={audioRef} 
        src="/tes.mp3" 
        loop
      />



      {/* Desktop Navigation */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 hidden md:flex justify-between items-center px-12 py-4 ${isScrolled ? 'bg-background/80 backdrop-blur-md shadow-sm border-stone-200' : 'bg-transparent'}`}>
        <div className="flex gap-8">
          <button onClick={() => scrollTo("home")} className={`font-semibold transition-colors ${activeSection === "home" ? "text-primary" : "text-zinc-500 hover:text-primary"}`}>Home</button>
          <button onClick={() => scrollTo("mempelai")} className={`font-semibold transition-colors ${activeSection === "mempelai" ? "text-primary" : "text-zinc-500 hover:text-primary"}`}>Mempelai</button>
          <button onClick={() => scrollTo("acara")} className={`font-semibold transition-colors ${activeSection === "acara" ? "text-primary" : "text-zinc-500 hover:text-primary"}`}>Acara</button>
        </div>
        <h1 className="font-serif text-2xl text-primary italic font-bold absolute left-1/2 -translate-x-1/2">Wenggi & Agi</h1>
        <button 
          onClick={toggleMusic}
          className={`text-primary transition-all duration-300 ${isPlaying ? 'rotate-12 scale-110' : ''}`}
        >
          {isPlaying ? <Volume2 size={24} /> : <VolumeX size={24} />}
        </button>
      </header>

      <main className="relative z-10 max-w-[1400px] mx-auto">
        {/* Hero Section */}
        <Section id="home" className="relative h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <img 
              src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80" 
              alt="Background" 
              className="w-full h-full object-cover opacity-25"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/60 to-background" />
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center gap-4"
          >
            <p className="text-sm font-semibold text-zinc-500 uppercase tracking-[0.3em]">The Wedding Of</p>
            <h2 className="text-5xl md:text-7xl font-bold font-serif text-primary my-4">Wenggi & Agi</h2>
            <p className="text-lg md:text-xl text-zinc-600 max-w-md mx-auto italic">Kami Mengundang Anda di Hari Pernikahan Kami</p>
          </motion.div>
        </Section>

        {/* Opening Quote */}
        <section className="py-20 px-6">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="max-w-2xl mx-auto bg-white rounded-3xl p-10 md:p-14 shadow-ambient text-center border border-sage-light/10 relative"
          >
            <Quote className="absolute -top-6 -left-6 text-gold opacity-30 bg-background rounded-full p-3 h-14 w-14" />
            <p className="text-lg md:text-xl text-zinc-700 italic leading-loose font-serif">
              "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu isteri-isteri dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya diantaramu rasa kasih dan sayang."
            </p>
            <p className="text-sm font-bold text-zinc-400 mt-8 uppercase tracking-widest">(QS. Ar-Rum: 21)</p>
          </motion.div>
        </section>

        {/* Mempelai */}
        <Section id="mempelai" className="py-24 px-6 md:px-0">
          <h3 className="text-4xl font-bold font-serif text-primary mb-20 text-center">Mempelai</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32 max-w-4xl mx-auto">
            <MempelaiCard 
              name="Agi Elang Permana" 
              parents="Putra pertama Bapak Suhendra & Ibu Nining Kurniasari"
              role="Groom"
              image={priaImg}
            />
            <MempelaiCard 
              name="Wenggi Oktaviani" 
              parents="Putri pertama Bapak Hj. Wardi & Ibu Hj Sanyi"
              role="Bride"
              image={wanitaImg}
            />
          </div>
        </Section>

        {/* Event Details */}
        <Section id="acara" className="py-24 px-6 bg-surface-low/30">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h3 className="text-4xl font-bold font-serif text-primary mb-6">Informasi Acara</h3>
              <p className="text-zinc-600 max-w-lg mx-auto">Dengan memohon rahmat dan ridho Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk hadir pada acara pernikahan kami.</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 md:gap-12">
              <EventCard 
                icon={Calendar}
                title="Akad Nikah"
                date="Kamis, 04 Juni 2026"
                time="09.00 WIB – Selesai"
                location="Kediaman Mempelai Wanita"
              />
              <EventCard 
                icon={MapPin}
                title="Resepsi"
                date="Kamis, 04 Juni 2026"
                time="09.00 WIB – Selesai"
                location="Cibereum Gg. Saluyu RT 004/001"
                mapUrl="https://www.google.com/maps/@-6.5876109,106.7293773,3a,75y,314.23h,78.9t/data=!3m7!1e1!3m5!1sQN3W8GNOsFUlyppsVcdhSw!2e0!6shttps:%2F%2Fstreetviewpixels-pa.googleapis.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D11.101141052672943%26panoid%3DQN3W8GNOsFUlyppsVcdhSw%26yaw%3D314.22611273519027!7i16384!8i8192?entry=ttu&g_ep=EgoyMDI2MDUyMC4wIKXMDSoASAFQAw%3D%3D"
              />
            </div>
            
            <div className="flex justify-center mt-16 scale-150 opacity-20 text-gold">
              <Leaf />
            </div>
          </div>
        </Section>

        {/* Closing */}
        <section className="py-24 px-6 text-center">
          <div className="max-w-2xl mx-auto flex flex-col items-center gap-8">
            <div className="w-16 h-[2px] bg-gold opacity-30" />
            <p className="text-xl text-zinc-700 leading-relaxed italic font-serif">
              Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.
            </p>
            <p className="text-2xl text-primary font-bold font-serif italic mb-4">
              Wassalammu’alaikum Warahmatullahi Wabarakatuh
            </p>
            <div className="mt-8">
              <p className="text-xs font-bold text-zinc-400 uppercase tracking-[0.4em] mb-4">Kami yang Berbahagia</p>
              <h3 className="text-4xl font-bold font-serif text-primary italic">Wenggi & Agi</h3>
            </div>
            <div className="flex gap-4 items-center mt-6 text-gold/40">
              <Leaf size={24} />
              <div className="w-2 h-2 rounded-full bg-gold/20" />
              <Leaf size={24} className="scale-x-[-1]" />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white/50 border-t border-sage-light/10 py-16 px-6 text-center relative z-10 pb-32 md:pb-16">
        <h2 className="text-3xl font-bold font-serif text-primary mb-8 italic">Wenggi & Agi</h2>
        <div className="flex justify-center gap-8 mb-12">
          <button onClick={() => scrollTo("home")} className="font-semibold text-zinc-500 hover:text-primary transition-colors">RSVP</button>
          <button onClick={() => scrollTo("acara")} className="font-semibold text-zinc-500 hover:text-primary transition-colors">Location</button>
        </div>
        <p className="text-sm text-zinc-400">© 2026 Wenggi & Agi. Made with ❤️ By Sir Maul.</p>
      </footer>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] rounded-full z-50 bg-white/90 backdrop-blur-lg shadow-2xl border border-stone-200 flex justify-around items-center py-3 px-4">
        {[
          { icon: Home, label: "Home", id: "home" },
          { icon: Heart, label: "Mempelai", id: "mempelai" },
          { icon: Calendar, label: "Acara", id: "acara" }
        ].map((item, idx) => (
          <button 
            key={idx} 
            onClick={() => scrollTo(item.id)}
            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-full transition-all ${activeSection === item.id ? 'bg-primary text-white shadow-lg' : 'text-zinc-500'}`}
          >
            <item.icon size={20} />
            <span className="text-[10px] font-bold uppercase tracking-tighter">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Floating Music Control */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="fixed bottom-24 right-6 md:bottom-8 md:right-8 z-50"
        >
          <motion.button
            onClick={toggleMusic}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="w-14 h-14 rounded-full bg-white/85 backdrop-blur-md shadow-2xl border border-primary/20 flex items-center justify-center text-primary hover:text-gold transition-all relative group cursor-pointer"
          >
            {/* Spin Vinyl Representation */}
            <div className={`absolute inset-1.5 rounded-full border border-zinc-100 bg-stone-50 flex items-center justify-center overflow-hidden ${isPlaying ? 'animate-[spin_4s_linear_infinite]' : ''}`}>
              <div className="w-full h-full rounded-full border border-zinc-200/50 flex items-center justify-center opacity-40 pattern-bg" />
            </div>

            {/* Floating music note symbols */}
            {isPlaying && (
              <>
                <span className="absolute -top-2 -left-1 text-primary animate-bounce text-[10px]">♫</span>
                <span className="absolute -top-3 right-0 text-gold animate-bounce text-[10px] delay-300">♪</span>
              </>
            )}

            {/* Inner Icon Container */}
            <div className="relative z-10 bg-white/95 p-2 rounded-full shadow-sm">
              {isPlaying ? <Volume2 size={20} className="text-primary animate-pulse" /> : <VolumeX size={20} className="text-zinc-400" />}
            </div>
          </motion.button>
        </motion.div>
      )}
    </div>
  );
}
