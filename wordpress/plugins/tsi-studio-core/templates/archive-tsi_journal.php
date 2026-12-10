<?php
/**
 * Journal index.
 *
 * @package TSI_Studio_Core
 */

defined( 'ABSPATH' ) || exit;
get_header();
?>
<main id="content" class="tsi-page">
	<header class="tsi-hero tsi-container">
		<?php echo tsi_core_render_breadcrumbs(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped in renderer. ?>
		<p class="tsi-eyebrow"><?php esc_html_e( 'Journal', 'tsi-studio-core' ); ?></p>
		<h1 class="tsi-title"><?php esc_html_e( 'Notes on design', 'tsi-studio-core' ); ?></h1>
	</header>
	<div class="tsi-container tsi-cards">
		<?php
		while ( have_posts() ) :
			the_post();
			?>
			<a class="tsi-card" href="<?php the_permalink(); ?>">
				<p class="tsi-card__number"><?php echo esc_html( (string) get_post_meta( get_the_ID(), '_tsi_category', true ) ); ?></p>
				<h2 class="tsi-card__title"><?php the_title(); ?></h2>
				<p class="tsi-card__text"><?php echo esc_html( get_the_excerpt() ); ?></p>
			</a>
		<?php endwhile; ?>
	</div>
</main>
<?php
get_footer();
