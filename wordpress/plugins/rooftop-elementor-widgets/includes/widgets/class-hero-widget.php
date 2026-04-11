<?php
namespace RooftopElementor\Widgets;

use Elementor\Controls_Manager;
use Elementor\Widget_Base;

if (! defined('ABSPATH')) { exit; }

class Hero_Widget extends Widget_Base {
    public function get_name(): string { return 'rt_hero'; }
    public function get_title(): string { return __('Rooftop - Hero', 'rooftop-elementor'); }
    public function get_icon(): string { return 'eicon-banner'; }
    public function get_categories(): array { return ['rooftop']; }

    protected function register_controls(): void {
        $this->start_controls_section('content', ['label' => __('Contenu', 'rooftop-elementor')]);
        $this->add_control('kicker', ['label' => 'Kicker', 'type' => Controls_Manager::TEXT, 'default' => '10ème étage • Zone 4 • Abidjan']);
        $this->add_control('title', ['label' => 'Titre', 'type' => Controls_Manager::TEXT, 'default' => 'Le Rooftop Abidjan']);
        $this->add_control('subtitle', ['label' => 'Sous-titre', 'type' => Controls_Manager::TEXTAREA, 'default' => 'Plus près du ciel, la vie est si belle...']);
        $this->add_control('bg_image', ['label' => 'Image fond', 'type' => Controls_Manager::MEDIA, 'description' => 'Importer une image depuis la médiathèque (copiée manuellement depuis src/assets si nécessaire).']);
        $this->end_controls_section();
    }

    protected function render(): void {
        $s = $this->get_settings_for_display();
        $bg = ! empty($s['bg_image']['url']) ? $s['bg_image']['url'] : ''; 
        $style = $bg ? 'background-image:url(' . esc_url($bg) . ');' : '';
        echo '<section class="rt-hero" style="' . esc_attr($style) . '">';
        echo '<div class="rt-overlay"></div><div class="rt-container rt-hero__content" id="accueil">';
        echo '<span class="rt-kicker">' . esc_html($s['kicker']) . '</span>';
        echo '<h1>' . esc_html($s['title']) . '</h1><p>' . esc_html($s['subtitle']) . '</p>';
        echo '<div class="rt-hero__actions"><a href="#reservation" class="rt-btn">Réserver une Table</a><a href="#menu" class="rt-btn rt-btn--ghost">Découvrir le Menu</a></div>';
        echo '</div></section>';
    }
}
