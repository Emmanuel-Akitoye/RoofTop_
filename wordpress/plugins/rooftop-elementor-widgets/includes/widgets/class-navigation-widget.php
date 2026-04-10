<?php
namespace RooftopElementor\Widgets;

use Elementor\Controls_Manager;
use Elementor\Repeater;
use Elementor\Widget_Base;

if (! defined('ABSPATH')) {
    exit;
}

class Navigation_Widget extends Widget_Base {
    public function get_name(): string { return 'rt_navigation'; }
    public function get_title(): string { return __('Rooftop - Navigation', 'rooftop-elementor'); }
    public function get_icon(): string { return 'eicon-nav-menu'; }
    public function get_categories(): array { return ['rooftop']; }

    protected function register_controls(): void {
        $this->start_controls_section('content_section', ['label' => __('Contenu', 'rooftop-elementor')]);
        $this->add_control('logo_text', ['label' => __('Texte Logo', 'rooftop-elementor'), 'type' => Controls_Manager::TEXT, 'default' => 'Le Rooftop']);

        $repeater = new Repeater();
        $repeater->add_control('label', ['label' => __('Label', 'rooftop-elementor'), 'type' => Controls_Manager::TEXT, 'default' => 'Section']);
        $repeater->add_control('anchor', ['label' => __('Ancre (#id)', 'rooftop-elementor'), 'type' => Controls_Manager::TEXT, 'default' => '#accueil']);

        $this->add_control('nav_links', [
            'label' => __('Liens', 'rooftop-elementor'),
            'type' => Controls_Manager::REPEATER,
            'fields' => $repeater->get_controls(),
            'default' => [
                ['label' => 'Accueil', 'anchor' => '#accueil'],
                ['label' => 'À Propos', 'anchor' => '#apropos'],
                ['label' => 'Menu', 'anchor' => '#menu'],
                ['label' => 'Galerie', 'anchor' => '#galerie'],
                ['label' => 'Événements', 'anchor' => '#evenements'],
                ['label' => 'Contact', 'anchor' => '#contact'],
            ],
            'title_field' => '{{{ label }}}',
        ]);
        $this->add_control('cta_label', ['label' => __('Bouton CTA', 'rooftop-elementor'), 'type' => Controls_Manager::TEXT, 'default' => 'Réserver']);
        $this->add_control('cta_anchor', ['label' => __('Ancre CTA', 'rooftop-elementor'), 'type' => Controls_Manager::TEXT, 'default' => '#reservation']);
        $this->end_controls_section();
    }

    protected function render(): void {
        $s = $this->get_settings_for_display();
        echo '<header class="rt-nav" id="accueil"><div class="rt-container rt-nav__inner">';
        echo '<a class="rt-brand" href="#accueil">' . esc_html($s['logo_text']) . '</a><nav class="rt-menu">';
        foreach ($s['nav_links'] as $link) {
            echo '<a href="' . esc_attr($link['anchor']) . '">' . esc_html($link['label']) . '</a>';
        }
        echo '</nav><a class="rt-btn" href="' . esc_attr($s['cta_anchor']) . '">' . esc_html($s['cta_label']) . '</a>';
        echo '<button class="rt-mobile-toggle" type="button">☰</button></div></header>';
    }
}
