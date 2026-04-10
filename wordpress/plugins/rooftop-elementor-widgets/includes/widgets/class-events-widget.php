<?php
namespace RooftopElementor\Widgets;

use Elementor\Controls_Manager;
use Elementor\Repeater;
use Elementor\Widget_Base;

if (! defined('ABSPATH')) { exit; }

class Events_Widget extends Widget_Base {
    public function get_name(): string { return 'rt_events'; }
    public function get_title(): string { return __('Rooftop - Événements', 'rooftop-elementor'); }
    public function get_icon(): string { return 'eicon-calendar'; }
    public function get_categories(): array { return ['rooftop']; }

    protected function register_controls(): void {
        $this->start_controls_section('content', ['label' => __('Événements', 'rooftop-elementor')]);
        $this->add_control('title', ['label' => 'Titre', 'type' => Controls_Manager::TEXT, 'default' => 'Nos Événements']);
        $rep = new Repeater();
        $rep->add_control('name', ['label' => 'Nom', 'type' => Controls_Manager::TEXT]);
        $rep->add_control('desc', ['label' => 'Description', 'type' => Controls_Manager::TEXTAREA]);
        $this->add_control('events', ['type' => Controls_Manager::REPEATER, 'fields' => $rep->get_controls(), 'title_field' => '{{{ name }}}']);
        $this->end_controls_section();
    }

    protected function render(): void {
        $s = $this->get_settings_for_display();
        echo '<section class="rt-section rt-section--alt" id="evenements"><div class="rt-container"><h2>' . esc_html($s['title']) . '</h2><div class="rt-grid rt-grid-2">';
        foreach ($s['events'] as $event) {
            echo '<article class="glass-card rt-card"><h3>' . esc_html($event['name']) . '</h3><p>' . esc_html($event['desc']) . '</p></article>';
        }
        echo '</div></div></section>';
    }
}
