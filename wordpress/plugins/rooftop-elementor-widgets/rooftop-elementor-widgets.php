<?php
/**
 * Plugin Name: Rooftop Elementor Widgets
 * Description: Widgets Elementor personnalisés pour reconstruire le site Le Rooftop Abidjan.
 * Version: 1.0.0
 * Author: Emmanuel Akitoye
 * Text Domain: rooftop-elementor
 */

if (! defined('ABSPATH')) {
    exit;
}

define('RT_ELEMENTOR_VERSION', '1.0.0');
define('RT_ELEMENTOR_FILE', __FILE__);
define('RT_ELEMENTOR_PATH', plugin_dir_path(__FILE__));
define('RT_ELEMENTOR_URL', plugin_dir_url(__FILE__));

require_once RT_ELEMENTOR_PATH . 'includes/class-rooftop-elementor-plugin.php';

\RooftopElementor\Plugin::instance();
