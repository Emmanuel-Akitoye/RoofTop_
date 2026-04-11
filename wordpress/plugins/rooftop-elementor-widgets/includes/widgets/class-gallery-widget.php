<?php
namespace RooftopElementor\Widgets;

use Elementor\Controls_Manager;
use Elementor\Repeater;
use Elementor\Widget_Base;

if (! defined('ABSPATH')) { exit; }

class Gallery_Widget extends Widget_Base {
    public function get_name(): string { return 'rt_gallery'; }
    public function get_title(): string { return __('Rooftop - Galerie', 'rooftop-elementor'); }
    public function get_icon(): string { return 'eicon-gallery-grid'; }
    public function get_categories(): array { return ['rooftop']; }

    protected function register_controls(): void {
        $this->start_controls_section('content', ['label' => __('Galerie', 'rooftop-elementor')]);
        $this->add_control('title', ['label' => 'Titre', 'type' => Controls_Manager::TEXT, 'default' => 'Notre Galerie']);

        $rep = new Repeater();
        $rep->add_control('image', ['label' => 'Image', 'type' => Controls_Manager::MEDIA]);
        $rep->add_control('caption', ['label' => 'Légende', 'type' => Controls_Manager::TEXT]);

        $this->add_control('images', [
            'type' => Controls_Manager::REPEATER,
            'fields' => $rep->get_controls(),
            'title_field' => '{{{ caption }}}',
        ]);
        $this->end_controls_section();
    }

    protected function render(): void {
        $s = $this->get_settings_for_display();
        echo '<section class="rt-section" id="galerie"><div class="rt-container"><h2>' . esc_html($s['title']) . '</h2><div class="rt-gallery">';
        foreach ($s['images'] as $img) {
            if (empty($img['image']['url'])) { continue; }
            echo '<figure><img src="' . esc_url($img['image']['url']) . '" alt="' . esc_attr($img['caption']) . '"><figcaption>' . esc_html($img['caption']) . '</figcaption></figure>';
        }
        echo '</div></div></section>';
    }
}
