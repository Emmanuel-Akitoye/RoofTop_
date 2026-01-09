import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import platSignature from "@/assets/plat-signature.webp";
import chefPlating from "@/assets/chef-plating.jpg";
import dinerNightView from "@/assets/diner-night-view.webp";

const menuItems = {
  entrees: [
    {
      name: "Cappuccino de Champignons",
      description:
        "Nouilles de patates douces sautées au soja-miel, sarrasin toasté, gomasio, pickles et poêlée de champignons",
      price: null,
    },
    {
      name: "Bar aux Pois Bambara",
      description:
        "Citron confit, perles de niania caramélisées et écume de doum",
      price: null,
    },
  ],
  plats: [
    {
      name: "Langouste Grillée",
      description:
        "Brunoise de légumes, bisque au paprika fumé, tuile de cacahuètes aux sauces multiples",
      price: null,
    },
    {
      name: "Pintade des Jardins d'Eden",
      description:
        "Deux cuissons, fondant et croustillant de taro, crème de basilic et pistache verte, jus de cuisson aux parfums d'épices d'Abidjan",
      price: null,
    },
  ],
  desserts: [
    {
      name: "Flan de Mil",
      description:
        "Mascarpone et praliné cajou, crème de jujube, crumble et tuile cacao",
      price: null,
    },
    {
      name: "Marbré au Chocolat",
      description:
        "Praliné pistache, ganache montée au chocolat noir, sauce chocolat blanc et réduction d'agrumes du moment",
      price: null,
    },
  ],
};

const MenuSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="menu"
      className="py-24 md:py-32 bg-muted/30"
      ref={ref}
    >
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-primary text-sm uppercase tracking-[0.3em] mb-4">
            Gastronomie
          </span>
          <h2 className="section-heading">
            Notre <span className="gold-gradient-text">Menu</span>
          </h2>
          <p className="section-subheading mx-auto mt-4">
            Une cuisine d'auteur qui célèbre les saveurs ivoiriennes avec une
            touche contemporaine et internationale
          </p>
        </motion.div>

        {/* Featured Images */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid md:grid-cols-3 gap-4 mb-16"
        >
          <div className="md:col-span-2 relative overflow-hidden rounded-2xl group">
            <img
              src={dinerNightView}
              alt="Dîner avec vue panoramique"
              className="w-full h-64 md:h-80 object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent flex items-end p-6">
              <span className="text-lg font-serif text-foreground">
                Dîner avec vue sur la lagune
              </span>
            </div>
          </div>
          <div className="space-y-4">
            <div className="relative overflow-hidden rounded-2xl group h-36 md:h-[calc(50%-8px)]">
              <img
                src={platSignature}
                alt="Plat signature"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="relative overflow-hidden rounded-2xl group h-36 md:h-[calc(50%-8px)]">
              <img
                src={chefPlating}
                alt="Chef en action"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </motion.div>

        {/* Menu Categories */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* Entrées */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="glass-card rounded-2xl p-8"
          >
            <h3 className="text-3xl font-serif text-primary mb-8 pb-4 border-b border-border">
              Entrées
            </h3>
            <div className="space-y-6">
              {menuItems.entrees.map((item, index) => (
                <div key={index}>
                  <h4 className="text-lg font-medium text-foreground mb-2">
                    {item.name}
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Plats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glass-card rounded-2xl p-8"
          >
            <h3 className="text-3xl font-serif text-primary mb-8 pb-4 border-b border-border">
              Plats
            </h3>
            <div className="space-y-6">
              {menuItems.plats.map((item, index) => (
                <div key={index}>
                  <h4 className="text-lg font-medium text-foreground mb-2">
                    {item.name}
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Desserts */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="glass-card rounded-2xl p-8"
          >
            <h3 className="text-3xl font-serif text-primary mb-8 pb-4 border-b border-border">
              Desserts
            </h3>
            <div className="space-y-6">
              {menuItems.desserts.map((item, index) => (
                <div key={index}>
                  <h4 className="text-lg font-medium text-foreground mb-2">
                    {item.name}
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Formules */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 text-center"
        >
          <div className="inline-block glass-card rounded-2xl px-10 py-8">
            <h4 className="text-xl font-serif text-foreground mb-4">
              Formules Restaurant Week
            </h4>
            <div className="flex flex-col sm:flex-row gap-6 justify-center text-muted-foreground">
              <div>
                <span className="text-2xl font-serif text-primary">
                  20 000 F
                </span>
                <span className="block text-sm mt-1">
                  Entrée + Plat ou Plat + Dessert
                </span>
              </div>
              <div className="hidden sm:block w-px bg-border" />
              <div>
                <span className="text-2xl font-serif text-primary">
                  25 000 F
                </span>
                <span className="block text-sm mt-1">
                  Entrée + Plat + Dessert
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MenuSection;
