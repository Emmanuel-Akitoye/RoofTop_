import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Calendar, Music, Sparkles, Users } from "lucide-react";
import barLounge from "@/assets/bar-lounge.jpeg";

const events = [
  {
    icon: Sparkles,
    title: "Abidjan Restaurant Week",
    description:
      "Participez à notre menu exclusif créé pour l'événement gastronomique le plus attendu de Côte d'Ivoire. Découvrez les créations uniques de notre Chef invité.",
    highlight: true,
  },
  {
    icon: Music,
    title: "Soirées DJ & Live",
    description:
      "Chaque weekend, profitez de sets live et d'ambiances musicales variées pour accompagner vos soirées au coucher du soleil.",
    highlight: false,
  },
  {
    icon: Calendar,
    title: "Dîners à Thème",
    description:
      "Soirées gastronomiques thématiques avec menus spéciaux, accords mets-vins et expériences culinaires sur mesure.",
    highlight: false,
  },
  {
    icon: Users,
    title: "Événements Privés",
    description:
      "Privatisez tout ou partie du Rooftop pour vos événements d'entreprise, anniversaires, lancements ou célébrations.",
    highlight: false,
  },
];

const EventsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="evenements"
      className="py-24 md:py-32 bg-muted/30 relative overflow-hidden"
      ref={ref}
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={barLounge}
          alt="Bar Lounge ambiance"
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-muted/95 to-background" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-primary text-sm uppercase tracking-[0.3em] mb-4">
            Actualités
          </span>
          <h2 className="section-heading">
            Nos <span className="gold-gradient-text">Événements</span>
          </h2>
          <p className="section-subheading mx-auto mt-4">
            Vivez des moments d'exception au rythme de nos soirées et
            expériences exclusives
          </p>
        </motion.div>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {events.map((event, index) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`group p-8 rounded-2xl transition-all duration-500 hover-glow ${
                event.highlight
                  ? "bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/30"
                  : "glass-card border border-border/50 hover:border-primary/30"
              }`}
            >
              <div
                className={`w-14 h-14 rounded-full flex items-center justify-center mb-6 transition-colors ${
                  event.highlight
                    ? "bg-primary/30"
                    : "bg-primary/10 group-hover:bg-primary/20"
                }`}
              >
                <event.icon
                  className={`w-7 h-7 ${
                    event.highlight ? "text-primary" : "text-primary"
                  }`}
                />
              </div>

              {event.highlight && (
                <span className="inline-block px-3 py-1 text-xs uppercase tracking-wider text-primary bg-primary/10 rounded-full mb-4">
                  À ne pas manquer
                </span>
              )}

              <h3 className="text-2xl font-serif text-foreground mb-4">
                {event.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {event.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 border border-primary text-primary font-medium uppercase tracking-wider rounded-full hover:bg-primary hover:text-primary-foreground transition-all duration-300"
          >
            Organiser un Événement
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default EventsSection;
