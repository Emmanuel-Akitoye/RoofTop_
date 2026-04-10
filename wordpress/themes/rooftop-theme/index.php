<?php
/**
 * Main template file.
 *
 * @package rooftop-theme
 */

get_header();
?>
<main class="rt-site-main">
    <div class="rt-container">
        <?php
        if (have_posts()) {
            while (have_posts()) {
                the_post();
                the_content();
            }
        }
        ?>
    </div>
</main>
<?php
get_footer();
