# Migration WordPress + Elementor — Rooftop

## 1) Analyse du dépôt existant
Le dépôt d'origine est une SPA React/Tailwind structurée autour de sections clés : `Navigation`, `HeroSection`, `AboutSection`, `MenuSection`, `GallerySection`, `EventsSection`, `ReservationSection`, `ContactSection`, `Footer`. Les sections sont assemblées dans `src/pages/Index.tsx`.

## 2) Sections converties en widgets Elementor
1. Navigation
2. Hero
3. À Propos
4. Menu
5. Galerie
6. Événements
7. Réservation
8. Contact
9. Footer

## 3) Architecture du thème
```text
wordpress/themes/rooftop-theme/
  style.css
  functions.php
  index.php
  front-page.php
  header.php
  footer.php
  assets/images/README.txt
```

## 4) Architecture du plugin
```text
wordpress/plugins/rooftop-elementor-widgets/
  rooftop-elementor-widgets.php
  includes/class-rooftop-elementor-plugin.php
  includes/widgets/class-*-widget.php
  assets/css/widgets.css
  assets/js/widgets.js
```

## 5) Installation
1. Copier `wordpress/themes/rooftop-theme` dans `wp-content/themes/`.
2. Copier `wordpress/plugins/rooftop-elementor-widgets` dans `wp-content/plugins/`.
3. Activer le thème puis le plugin.
4. Vérifier qu'Elementor est installé et activé.

## 6) Utilisation Elementor
1. Créer/éditer la page d'accueil avec Elementor.
2. Ajouter les widgets de la catégorie **Rooftop Widgets** dans l'ordre.
3. Renseigner les contenus (textes, images, liens ancre).
4. Publier.

## 7) Politique export texte uniquement
- L'export livré contient uniquement des fichiers texte (PHP/CSS/JS/MD/TXT).
- Aucun fichier binaire n'est inclus dans ce package (images, icônes, polices, archives, etc.).
- Les chemins d'assets sont conservés pour éviter de casser l'intégration.

## Assets binaires à recopier manuellement
Source (dépôt original) → destination (thème WP) :
- `src/assets/bar-lounge.jpeg` → `wordpress/themes/rooftop-theme/assets/images/bar-lounge.jpeg`
- `src/assets/chef-cooking.jpg` → `wordpress/themes/rooftop-theme/assets/images/chef-cooking.jpg`
- `src/assets/chef-plating.jpg` → `wordpress/themes/rooftop-theme/assets/images/chef-plating.jpg`
- `src/assets/diner-night-view.webp` → `wordpress/themes/rooftop-theme/assets/images/diner-night-view.webp`
- `src/assets/entrance-view.jpeg` → `wordpress/themes/rooftop-theme/assets/images/entrance-view.jpeg`
- `src/assets/logo.jpg` → `wordpress/themes/rooftop-theme/assets/images/logo.jpg`
- `src/assets/lounge-interior.jpeg` → `wordpress/themes/rooftop-theme/assets/images/lounge-interior.jpeg`
- `src/assets/plat-signature.webp` → `wordpress/themes/rooftop-theme/assets/images/plat-signature.webp`
- `src/assets/restaurant-dining.jpg` → `wordpress/themes/rooftop-theme/assets/images/restaurant-dining.jpg`
- `src/assets/terrasse-view.jpg` → `wordpress/themes/rooftop-theme/assets/images/terrasse-view.jpg`

Rôle : ces fichiers restaurent l'identité visuelle d'origine (hero, galerie, sections ambiance/menu).
