<?php
namespace RooftopElementor;

if (! defined('ABSPATH')) {
    exit;
}

class Plugin {
    private static ?Plugin $instance = null;

    public static function instance(): Plugin {
        if (null === self::$instance) {
            self::$instance = new self();
        }

        return self::$instance;
    }

    private function __construct() {
        add_action('plugins_loaded', [$this, 'init']);
    }

    public function init(): void {
        if (! did_action('elementor/loaded')) {
            add_action('admin_notices', [$this, 'elementor_missing_notice']);
            return;
        }

        add_action('elementor/elements/categories_registered', [$this, 'register_category']);
        add_action('elementor/widgets/register', [$this, 'register_widgets']);
        add_action('wp_enqueue_scripts', [$this, 'register_assets']);
        add_action('elementor/editor/after_enqueue_styles', [$this, 'register_assets']);
    }

    public function elementor_missing_notice(): void {
        if (! current_user_can('activate_plugins')) {
            return;
        }

        echo '<div class="notice notice-warning"><p>' . esc_html__('Rooftop Elementor Widgets nécessite Elementor actif.', 'rooftop-elementor') . '</p></div>';
    }

    public function register_category($elements_manager): void {
        $elements_manager->add_category(
            'rooftop',
            [
                'title' => __('Rooftop Widgets', 'rooftop-elementor'),
                'icon'  => 'fa fa-home',
            ]
        );
    }

    public function register_assets(): void {
        wp_register_style('rooftop-elementor-widgets', RT_ELEMENTOR_URL . 'assets/css/widgets.css', [], RT_ELEMENTOR_VERSION);
        wp_register_script('rooftop-elementor-widgets', RT_ELEMENTOR_URL . 'assets/js/widgets.js', ['jquery'], RT_ELEMENTOR_VERSION, true);

        wp_enqueue_style('rooftop-elementor-widgets');
        wp_enqueue_script('rooftop-elementor-widgets');
    }

    public function register_widgets($widgets_manager): void {
        $widgets = [
            'class-navigation-widget.php' => '\\RooftopElementor\\Widgets\\Navigation_Widget',
            'class-hero-widget.php'       => '\\RooftopElementor\\Widgets\\Hero_Widget',
            'class-about-widget.php'      => '\\RooftopElementor\\Widgets\\About_Widget',
            'class-menu-widget.php'       => '\\RooftopElementor\\Widgets\\Menu_Widget',
            'class-gallery-widget.php'    => '\\RooftopElementor\\Widgets\\Gallery_Widget',
            'class-events-widget.php'     => '\\RooftopElementor\\Widgets\\Events_Widget',
            'class-reservation-widget.php'=> '\\RooftopElementor\\Widgets\\Reservation_Widget',
            'class-contact-widget.php'    => '\\RooftopElementor\\Widgets\\Contact_Widget',
            'class-footer-widget.php'     => '\\RooftopElementor\\Widgets\\Footer_Widget',
        ];

        foreach ($widgets as $file => $class_name) {
            require_once RT_ELEMENTOR_PATH . 'includes/widgets/' . $file;
            $widgets_manager->register(new $class_name());
        }
    }
}
