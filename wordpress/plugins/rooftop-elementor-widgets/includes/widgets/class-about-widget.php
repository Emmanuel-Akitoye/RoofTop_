<?php
namespace RooftopElementor\Widgets;

use Elementor\Controls_Manager;
use Elementor\Repeater;
use Elementor\Widget_Base;

if (! defined('ABSPATH')) { exit; }

class About_Widget extends Widget_Base {
    public function get_name(): string { return 'rt_about'; }
    public function get_title(): string { return __('Rooftop - À Propos', 'rooftop-elementor'); }
    public function get_icon(): string { return 'eicon-info-circle'; }
    public function get_categories(): array { return ['rooftop']; }

    protected function register_controls(): void {
        $this->start_controls_section('content', ['label' => __('Contenu', 'rooftop-elementor')]);
        $this->add_control('title', ['label' => 'Titre', 'type' => Controls_Manager::TEXT, 'default' => 'À Propos du Rooftop']);
        $this->add_control('text', ['label' => 'Texte', 'type' => Controls_Manager::WYSIWYG, 'default' => 'Un lieu d\'exception au sommet d\'Abidjan.']);

        $rep = new Repeater();
        $rep->add_control('feature_title', ['label' => 'Titre', 'type' => Controls_Manager::TEXT]);
        $rep->add_control('feature_desc', ['label' => 'Description', 'type' => Controls_Manager::TEXTAREA]);
        $this->add_control('features', [
            'type' => Controls_Manager::REPEATER,
            'fields' => $rep->get_controls(),
            'default' => [
                ['feature_title' => 'Vue Panoramique 360°', 'feature_desc' => 'Contemplez Abidjan depuis le 10ème étage.'],
                ['feature_title' => 'Gastronomie d\'Excellence', 'feature_desc' => 'Cuisine locale revisitée et influences internationales.'],
                ['feature_title' => 'Restaurant Week', 'feature_desc' => 'Participant officiel de l\'évènement gastronomique.'],
            ],
            'title_field' => '{{{ feature_title }}}',
        ]);
        $this->end_controls_section();
    }

    protected function render(): void {
        $s = $this->get_settings_for_display();
        echo '<section class="rt-section" id="apropos"><div class="rt-container">';
        echo '<h2>' . esc_html($s['title']) . '</h2><div class="rt-prose">' . wp_kses_post($s['text']) . '</div>';
        echo '<div class="rt-grid rt-grid-3">';
        foreach ($s['features'] as $f) {
            echo '<article class="glass-card rt-card"><h3>' . esc_html($f['feature_title']) . '</h3><p>' . esc_html($f['feature_desc']) . '</p></article>';
        }
        echo '</div></div></section>';
    }
}
