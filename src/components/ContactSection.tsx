import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from "lucide-react";

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const contactInfo = [
    {
      icon: MapPin,
      title: "Adresse",
      content: "10ème étage, Immeuble Blue Cube",
      subcontent: "Boulevard de Marseille, Zone 4, Abidjan",
    },
    {
      icon: Phone,
      title: "Téléphone",
      content: "+225 07 09 09 09 09",
      subcontent: "Réservations & Informations",
    },
    {
      icon: Mail,
      title: "Email",
      content: "contact@lerooftop-abidjan.com",
      subcontent: "Événements & Privatisations",
    },
    {
      icon: Clock,
      title: "Horaires",
      content: "Mardi - Dimanche : 12h - 00h",
      subcontent: "Fermé le lundi",
    },
  ];

  return (
    <section id="contact" className="py-24 md:py-32 bg-muted/30" ref={ref}>
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-primary text-sm uppercase tracking-[0.3em] mb-4">
            Contact
          </span>
          <h2 className="section-heading">
            Nous <span className="gold-gradient-text">Trouver</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="grid sm:grid-cols-2 gap-6">
              {contactInfo.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="p-6 glass-card rounded-xl hover-glow"
                >
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="text-sm uppercase tracking-wider text-muted-foreground mb-2">
                    {item.title}
                  </h4>
                  <p className="text-foreground font-medium">{item.content}</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    {item.subcontent}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Social Media */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="mt-8 p-6 glass-card rounded-xl"
            >
              <h4 className="text-lg font-serif text-foreground mb-4">
                Suivez-nous
              </h4>
              <div className="flex gap-4">
                <a
                  href="https://instagram.com/lerooftopabidjan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 px-5 py-3 bg-muted/50 hover:bg-primary/10 rounded-lg transition-all duration-300"
                >
                  <Instagram className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                    Instagram
                  </span>
                </a>
                <a
                  href="https://facebook.com/lerooftopabidjan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 px-5 py-3 bg-muted/50 hover:bg-primary/10 rounded-lg transition-all duration-300"
                >
                  <Facebook className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                    Facebook
                  </span>
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="h-96 lg:h-full min-h-[400px] rounded-2xl overflow-hidden border border-border/50"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3972.372!2d-4.0145!3d5.3125!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNcKwMTgnNDUuMCJOIDTCsDAwJzUyLjIiVw!5e0!3m2!1sfr!2sci!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localisation Le Rooftop Abidjan"
              className="grayscale hover:grayscale-0 transition-all duration-500"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
