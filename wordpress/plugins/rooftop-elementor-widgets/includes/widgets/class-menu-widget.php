<?php
namespace RooftopElementor\Widgets;

use Elementor\Controls_Manager;
use Elementor\Repeater;
use Elementor\Widget_Base;

if (! defined('ABSPATH')) { exit; }

class Menu_Widget extends Widget_Base {
    public function get_name(): string { return 'rt_menu'; }
    public function get_title(): string { return __('Rooftop - Menu', 'rooftop-elementor'); }
    public function get_icon(): string { return 'eicon-menu-bar'; }
    public function get_categories(): array { return ['rooftop']; }

    protected function register_controls(): void {
        $this->start_controls_section('content', ['label' => __('Contenu', 'rooftop-elementor')]);
        $this->add_control('title', ['label' => 'Titre', 'type' => Controls_Manager::TEXT, 'default' => 'Notre Menu']);

        $item = new Repeater();
        $item->add_control('name', ['label' => 'Nom plat', 'type' => Controls_Manager::TEXT]);
        $item->add_control('description', ['label' => 'Description', 'type' => Controls_Manager::TEXTAREA]);
        $this->add_control('items', [
            'type' => Controls_Manager::REPEATER,
            'fields' => $item->get_controls(),
            'default' => [
                ['name' => 'Cappuccino de Champignons', 'description' => 'Nouilles de patates douces sautées au soja-miel...'],
                ['name' => 'Langouste Grillée', 'description' => 'Brunoise de légumes et bisque au paprika fumé...'],
                ['name' => 'Flan de Mil', 'description' => 'Mascarpone, praliné cajou et crème de jujube...'],
            ],
            'title_field' => '{{{ name }}}',
        ]);
        $this->end_controls_section();
    }

    protected function render(): void {
        $s = $this->get_settings_for_display();
        echo '<section class="rt-section rt-section--alt" id="menu"><div class="rt-container">';
        echo '<h2>' . esc_html($s['title']) . '</h2><div class="rt-grid rt-grid-3">';
        foreach ($s['items'] as $i) {
            echo '<article class="glass-card rt-card"><h3>' . esc_html($i['name']) . '</h3><p>' . esc_html($i['description']) . '</p></article>';
        }
        echo '</div></div></section>';
    }
}
