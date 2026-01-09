import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { X } from "lucide-react";

import terrasseView from "@/assets/terrasse-view.jpg";
import barLounge from "@/assets/bar-lounge.jpeg";
import loungeInterior from "@/assets/lounge-interior.jpeg";
import restaurantDining from "@/assets/restaurant-dining.jpg";
import entranceView from "@/assets/entrance-view.jpeg";
import dinerNightView from "@/assets/diner-night-view.webp";
import platSignature from "@/assets/plat-signature.webp";
import chefCooking from "@/assets/chef-cooking.jpg";

const galleryImages = [
  {
    src: terrasseView,
    alt: "Terrasse panoramique avec vue sur Abidjan",
    category: "Terrasse",
  },
  {
    src: barLounge,
    alt: "Bar lounge design avec éclairage ambiance",
    category: "Bar",
  },
  {
    src: loungeInterior,
    alt: "Espace lounge intérieur avec vue nocturne",
    category: "Lounge",
  },
  {
    src: restaurantDining,
    alt: "Salle de restaurant élégante",
    category: "Restaurant",
  },
  {
    src: entranceView,
    alt: "Entrée du Rooftop avec sculpture girafe",
    category: "Entrée",
  },
  {
    src: dinerNightView,
    alt: "Dîner romantique avec vue nocturne",
    category: "Ambiance",
  },
  {
    src: platSignature,
    alt: "Plat signature du Chef",
    category: "Gastronomie",
  },
  {
    src: chefCooking,
    alt: "Notre Chef en cuisine",
    category: "Cuisine",
  },
];

const GallerySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="galerie" className="py-24 md:py-32 bg-background" ref={ref}>
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-primary text-sm uppercase tracking-[0.3em] mb-4">
            Visuels
          </span>
          <h2 className="section-heading">
            Notre <span className="gold-gradient-text">Galerie</span>
          </h2>
          <p className="section-subheading mx-auto mt-4">
            Découvrez l'atmosphère unique du Rooftop à travers nos espaces
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative overflow-hidden rounded-xl cursor-pointer group ${
                index === 0 || index === 5
                  ? "col-span-2 row-span-2"
                  : "col-span-1"
              }`}
              onClick={() => setSelectedImage(image.src)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className={`w-full object-cover group-hover:scale-110 transition-transform duration-700 ${
                  index === 0 || index === 5 ? "h-64 md:h-96" : "h-32 md:h-48"
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4">
                <span className="text-sm font-medium text-foreground">
                  {image.category}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-background/95 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-6 right-6 p-2 text-foreground hover:text-primary transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X size={32} />
          </button>
          <motion.img
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            src={selectedImage}
            alt="Image agrandie"
            className="max-w-full max-h-[90vh] object-contain rounded-xl"
          />
        </motion.div>
      )}
    </section>
  );
};

export default GallerySection;
