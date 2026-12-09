<?php
/**
 * Single conceptual design study. Always carries the conceptual notice.
 *
 * @package TSI_Studio_Core
 */

defined( 'ABSPATH' ) || exit;
get_header();
while ( have_posts() ) :
	the_post();
	$tsi_categories = (string) get_post_meta( get_the_ID(), '_tsi_categories', true );
	?>
	<main id="content" class="tsi-page tsi-project">
		<header class="tsi-hero tsi-container">
			<?php echo tsi_core_render_breadcrumbs(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped in renderer. ?>
			<p class="tsi-eyebrow"><?php echo esc_html( $tsi_categories ? $tsi_categories : __( 'Design study', 'tsi-studio-core' ) ); ?></p>
			<h1 class="tsi-title"><?php the_title(); ?></h1>
			<?php echo tsi_core_render_conceptual_notice(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- static escaped string. ?>
		</header>
		<?php if ( has_post_thumbnail() ) : ?>
			<figure class="tsi-container tsi-figure"><?php the_post_thumbnail( 'large' ); ?><figcaption><?php esc_html_e( 'Conceptual design study', 'tsi-studio-core' ); ?></figcaption></figure>
		<?php endif; ?>
		<div class="tsi-container tsi-prose"><?php the_content(); ?></div>
		<section class="tsi-container tsi-section"><?php echo tsi_core_render_cta(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped in renderer. ?></section>
	</main>
	<?php
endwhile;
get_footer();
