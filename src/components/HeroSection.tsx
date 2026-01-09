import { motion } from "framer-motion";
import { ChevronDown, MapPin, Clock } from "lucide-react";
import terrasseImage from "@/assets/terrasse-view.jpg";

const HeroSection = () => {
  return (
    <section
      id="accueil"
      style={{ paddingTop: "80px" }}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={terrasseImage}
          alt="Vue panoramique du Rooftop Abidjan"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, hsla(220, 30%, 6%, 0.4) 0%, hsla(220, 30%, 6%, 0.6) 50%, hsla(220, 30%, 6%, 0.95) 100%)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6"
        >
          <span className="inline-block px-4 py-2 text-xs uppercase tracking-[0.3em] text-primary border border-primary/30 rounded-full">
            10ème étage • Zone 4 • Abidjan
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium mb-6 leading-[1.1]"
        >
          <span className="text-foreground">Le</span>{" "}
          <span className="gold-gradient-text">Rooftop</span>
          <br />
          <span className="text-foreground text-4xl md:text-5xl lg:text-6xl">
            Abidjan
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-4 font-light"
        >
          Plus près du ciel, la vie est si belle...
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-base md:text-lg text-foreground/80 max-w-3xl mx-auto mb-10"
        >
          Gastronomie raffinée, cocktails d'exception et vue panoramique à 360° sur Abidjan.
          Vivez une expérience culinaire unique au coucher du soleil.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
        >
          <a
            href="#reservation"
            className="group px-8 py-4 bg-primary text-primary-foreground font-medium uppercase tracking-wider rounded-full hover:bg-primary/90 transition-all duration-300 hover:shadow-xl hover:shadow-primary/30 hover:scale-105"
          >
            Réserver une Table
          </a>
          <a
            href="#menu"
            className="px-8 py-4 border border-foreground/30 text-foreground font-medium uppercase tracking-wider rounded-full hover:border-primary hover:text-primary transition-all duration-300"
          >
            Découvrir le Menu
          </a>
        </motion.div>

        {/* Quick Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-wrap justify-center gap-6 md:gap-10 text-sm text-muted-foreground"
        >
          <div className="flex items-center gap-2">
            <MapPin size={16} className="text-primary" />
            <span>Immeuble Blue Cube, Boulevard de Marseille</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock size={16} className="text-primary" />
            <span>12h - 00h | Fermé le lundi</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.a
          href="#apropos"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
        >
          <span className="text-xs uppercase tracking-widest">Découvrir</span>
          <ChevronDown size={20} />
        </motion.a>
      </motion.div>
    </section>
  );
};

export default HeroSection;
