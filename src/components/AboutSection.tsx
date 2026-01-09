import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Star, Award, Utensils } from "lucide-react";
import entranceImage from "@/assets/entrance-view.jpeg";
import chefImage from "@/assets/chef-cooking.jpg";

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    {
      icon: Star,
      title: "Vue Panoramique 360°",
      description:
        "Contemplez Abidjan sous un angle unique depuis le 10ème étage du Blue Cube.",
    },
    {
      icon: Utensils,
      title: "Gastronomie d'Excellence",
      description:
        "Cuisine locale revisitée et saveurs internationales, sublimées par notre Chef.",
    },
    {
      icon: Award,
      title: "Abidjan Restaurant Week",
      description:
        "Participant officiel de l'événement gastronomique le plus prestigieux de Côte d'Ivoire.",
    },
  ];

  return (
    <section id="apropos" className="py-24 md:py-32 bg-background" ref={ref}>
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-primary text-sm uppercase tracking-[0.3em] mb-4">
            Notre Histoire
          </span>
          <h2 className="section-heading">
            À Propos du <span className="gold-gradient-text">Rooftop</span>
          </h2>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">
          {/* Images */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative">
              <img
                src={entranceImage}
                alt="Entrée Le Rooftop Abidjan"
                className="w-full h-80 md:h-[500px] object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 w-40 h-40 md:w-56 md:h-56 rounded-2xl overflow-hidden border-4 border-background shadow-xl">
                <img
                  src={chefImage}
                  alt="Chef du Rooftop"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3 className="text-2xl md:text-3xl font-serif text-foreground mb-6">
              Un lieu d'exception au sommet d'Abidjan
            </h3>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Anciennement connu sous le nom de <em>Le Roof</em>,{" "}
                <strong className="text-foreground">Le Rooftop Abidjan</strong>{" "}
                est devenu l'adresse incontournable des amateurs de gastronomie
                et d'ambiance raffinée en Côte d'Ivoire.
              </p>
              <p>
                Perché au 10ème étage de l'immeuble Blue Cube, en plein cœur de
                la Zone 4, notre établissement vous offre une expérience
                sensorielle complète : des saveurs audacieuses qui marient
                tradition ivoirienne et influences internationales, le tout
                accompagné d'une vue spectaculaire sur la lagune et la ville.
              </p>
              <p>
                Que ce soit pour un déjeuner d'affaires, un dîner romantique au
                coucher du soleil ou une soirée entre amis au bar lounge, Le
                Rooftop vous promet des moments inoubliables.
              </p>
            </div>

            <div className="mt-8">
              <a
                href="#reservation"
                className="inline-flex items-center gap-2 text-primary font-medium hover:gap-4 transition-all duration-300"
              >
                <span>Réserver votre expérience</span>
                <span>→</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid md:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
              className="group p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-500 hover-glow"
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h4 className="text-xl font-serif text-foreground mb-3">
                {feature.title}
              </h4>
              <p className="text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
