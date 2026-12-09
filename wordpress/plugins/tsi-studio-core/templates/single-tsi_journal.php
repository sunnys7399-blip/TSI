<?php
/**
 * Single journal article.
 *
 * @package TSI_Studio_Core
 */

defined( 'ABSPATH' ) || exit;
get_header();
while ( have_posts() ) :
	the_post();
	?>
	<main id="content" class="tsi-page tsi-article">
		<header class="tsi-hero tsi-container">
			<?php echo tsi_core_render_breadcrumbs(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped in renderer. ?>
			<p class="tsi-eyebrow"><?php echo esc_html( (string) get_post_meta( get_the_ID(), '_tsi_category', true ) ); ?></p>
			<h1 class="tsi-title"><?php the_title(); ?></h1>
			<p class="tsi-lede"><?php echo esc_html( get_the_excerpt() ); ?></p>
		</header>
		<article class="tsi-container tsi-prose"><?php the_content(); ?></article>
		<section class="tsi-container tsi-section"><?php echo tsi_core_render_cta(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped in renderer. ?></section>
	</main>
	<?php
endwhile;
get_footer();
