<?php
namespace RooftopElementor\Widgets;

use Elementor\Controls_Manager;
use Elementor\Repeater;
use Elementor\Widget_Base;

if (! defined('ABSPATH')) { exit; }

class Contact_Widget extends Widget_Base {
    public function get_name(): string { return 'rt_contact'; }
    public function get_title(): string { return __('Rooftop - Contact', 'rooftop-elementor'); }
    public function get_icon(): string { return 'eicon-map-pin'; }
    public function get_categories(): array { return ['rooftop']; }

    protected function register_controls(): void {
        $this->start_controls_section('content', ['label' => __('Contact', 'rooftop-elementor')]);
        $this->add_control('title', ['label' => 'Titre', 'type' => Controls_Manager::TEXT, 'default' => 'Nous Trouver']);

        $rep = new Repeater();
        $rep->add_control('label', ['label' => 'Label', 'type' => Controls_Manager::TEXT]);
        $rep->add_control('value', ['label' => 'Valeur', 'type' => Controls_Manager::TEXTAREA]);
        $this->add_control('infos', ['type' => Controls_Manager::REPEATER, 'fields' => $rep->get_controls(), 'title_field' => '{{{ label }}}']);
        $this->add_control('map_url', ['label' => 'Google Maps Embed URL', 'type' => Controls_Manager::TEXT, 'default' => 'https://www.google.com/maps']);
        $this->end_controls_section();
    }

    protected function render(): void {
        $s = $this->get_settings_for_display();
        echo '<section class="rt-section rt-section--alt" id="contact"><div class="rt-container"><h2>' . esc_html($s['title']) . '</h2><div class="rt-grid rt-grid-2">';
        echo '<div class="rt-grid rt-grid-2">';
        foreach ($s['infos'] as $info) {
            echo '<article class="glass-card rt-card"><h3>' . esc_html($info['label']) . '</h3><p>' . esc_html($info['value']) . '</p></article>';
        }
        echo '</div><iframe class="rt-map" src="' . esc_url($s['map_url']) . '" loading="lazy"></iframe>';
        echo '</div></div></section>';
    }
}
