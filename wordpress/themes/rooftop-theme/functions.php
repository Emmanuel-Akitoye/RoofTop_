<?php
/**
 * Rooftop theme setup.
 *
 * @package rooftop-theme
 */

if (! defined('ABSPATH')) {
    exit;
}

function rooftop_theme_setup(): void {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('html5', ['search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script']);

    register_nav_menus([
        'primary' => __('Primary Menu', 'rooftop-theme'),
    ]);
}
add_action('after_setup_theme', 'rooftop_theme_setup');

function rooftop_theme_enqueue_assets(): void {
    wp_enqueue_style(
        'rooftop-theme-fonts',
        'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=DM+Sans:wght@300;400;500;600;700&display=swap',
        [],
        null
    );

    wp_enqueue_style(
        'rooftop-theme-style',
        get_stylesheet_uri(),
        ['rooftop-theme-fonts'],
        wp_get_theme()->get('Version')
    );
}
add_action('wp_enqueue_scripts', 'rooftop_theme_enqueue_assets');

function rooftop_theme_elementor_support(): void {
    if (! did_action('elementor/loaded')) {
        return;
    }
    add_theme_support('elementor');
}
add_action('after_setup_theme', 'rooftop_theme_elementor_support', 20);
