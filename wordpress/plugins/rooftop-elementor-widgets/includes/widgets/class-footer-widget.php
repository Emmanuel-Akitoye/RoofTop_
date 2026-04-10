<?php
namespace RooftopElementor\Widgets;

use Elementor\Controls_Manager;
use Elementor\Widget_Base;

if (! defined('ABSPATH')) { exit; }

class Footer_Widget extends Widget_Base {
    public function get_name(): string { return 'rt_footer'; }
    public function get_title(): string { return __('Rooftop - Footer', 'rooftop-elementor'); }
    public function get_icon(): string { return 'eicon-footer'; }
    public function get_categories(): array { return ['rooftop']; }

    protected function register_controls(): void {
        $this->start_controls_section('content', ['label' => __('Footer', 'rooftop-elementor')]);
        $this->add_control('brand', ['label' => 'Marque', 'type' => Controls_Manager::TEXT, 'default' => 'Le Rooftop Abidjan']);
        $this->add_control('tagline', ['label' => 'Tagline', 'type' => Controls_Manager::TEXT, 'default' => 'Plus près du ciel, la vie est si belle...']);
        $this->end_controls_section();
    }

    protected function render(): void {
        $s = $this->get_settings_for_display();
        echo '<footer class="rt-footer"><div class="rt-container"><h3>' . esc_html($s['brand']) . '</h3><p>' . esc_html($s['tagline']) . '</p><small>© ' . esc_html((string) gmdate('Y')) . ' Le Rooftop.</small></div></footer>';
    }
}
