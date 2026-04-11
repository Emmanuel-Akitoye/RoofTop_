<?php
namespace RooftopElementor\Widgets;

use Elementor\Controls_Manager;
use Elementor\Widget_Base;

if (! defined('ABSPATH')) { exit; }

class Reservation_Widget extends Widget_Base {
    public function get_name(): string { return 'rt_reservation'; }
    public function get_title(): string { return __('Rooftop - Réservation', 'rooftop-elementor'); }
    public function get_icon(): string { return 'eicon-form-horizontal'; }
    public function get_categories(): array { return ['rooftop']; }

    protected function register_controls(): void {
        $this->start_controls_section('content', ['label' => __('Contenu', 'rooftop-elementor')]);
        $this->add_control('title', ['label' => 'Titre', 'type' => Controls_Manager::TEXT, 'default' => 'Réservez Votre Table']);
        $this->add_control('note', ['label' => 'Note', 'type' => Controls_Manager::TEXT, 'default' => 'Notre équipe vous contactera pour confirmer votre réservation.']);
        $this->end_controls_section();
    }

    protected function render(): void {
        $s = $this->get_settings_for_display();
        echo '<section class="rt-section" id="reservation"><div class="rt-container">';
        echo '<h2>' . esc_html($s['title']) . '</h2>';
        echo '<form class="glass-card rt-form"><div class="rt-grid rt-grid-2"><input type="text" placeholder="Nom complet *"><input type="tel" placeholder="Téléphone *"></div><input type="email" placeholder="Email"><div class="rt-grid rt-grid-3"><input type="date"><input type="time"><input type="number" min="1" placeholder="Convives"></div><textarea rows="4" placeholder="Occasion / Demande spéciale"></textarea><button class="rt-btn" type="submit">Envoyer la Demande</button><p class="rt-note">' . esc_html($s['note']) . '</p></form>';
        echo '</div></section>';
    }
}
