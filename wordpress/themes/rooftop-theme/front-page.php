<?php
/**
 * Front page template.
 *
 * @package rooftop-theme
 */

get_header();
?>
<main id="site-content" class="rt-site-main">
    <?php
    while (have_posts()) {
        the_post();
        the_content();
    }
    ?>
</main>
<?php
get_footer();
