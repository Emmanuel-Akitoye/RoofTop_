import { motion } from "framer-motion";
import { Heart, ArrowUp } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Logo & Tagline */}
          <div>
            <h3 className="text-2xl font-serif">
              <span className="text-primary">Le</span>{" "}
              <span className="text-foreground">Rooftop</span>{" "}
              <span className="text-muted-foreground text-lg">Abidjan</span>
            </h3>
            <p className="text-sm text-muted-foreground mt-2">
              Plus près du ciel, la vie est si belle...
            </p>
          </div>

          {/* Quick Links */}
          <nav className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
            <a href="#accueil" className="hover:text-primary transition-colors">
              Accueil
            </a>
            <a href="#menu" className="hover:text-primary transition-colors">
              Menu
            </a>
            <a href="#galerie" className="hover:text-primary transition-colors">
              Galerie
            </a>
            <a
              href="#reservation"
              className="hover:text-primary transition-colors"
            >
              Réservation
            </a>
            <a href="#contact" className="hover:text-primary transition-colors">
              Contact
            </a>
          </nav>

          {/* Back to Top */}
          <div className="flex justify-end">
            <motion.button
              onClick={scrollToTop}
              whileHover={{ y: -3 }}
              className="p-3 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              aria-label="Retour en haut"
            >
              <ArrowUp size={20} />
            </motion.button>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>
            © {new Date().getFullYear()} Le Rooftop Abidjan. Tous droits
            réservés.
          </p>
          <p className="flex items-center gap-1">
            Fait avec{" "}
            <Heart size={12} className="text-accent fill-accent" /> à
            Abidjan
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
