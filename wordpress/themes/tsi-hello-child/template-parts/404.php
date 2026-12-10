<?php
/**
 * Branded "page not found" view. Hello Elementor's index.php loads template-parts/404, so this
 * child copy replaces the parent's plain message.
 *
 * @package TSI_Hello_Child
 */

defined( 'ABSPATH' ) || exit;
?>
<main id="content" class="site-main tsi-404">
	<p class="tsi-404__eyebrow"><?php esc_html_e( 'PAGE NOT FOUND', 'tsi-hello-child' ); ?></p>
	<h1 class="tsi-404__title"><?php esc_html_e( 'This room isn’t on the plan.', 'tsi-hello-child' ); ?></h1>
	<p class="tsi-404__text"><?php esc_html_e( 'The page may have moved, or the link may be mistyped. These are good places to continue:', 'tsi-hello-child' ); ?></p>
	<p class="tsi-404__links">
		<a href="<?php echo esc_url( home_url( '/' ) ); ?>"><?php esc_html_e( 'Home', 'tsi-hello-child' ); ?></a>
		<?php if ( post_type_exists( 'tsi_service' ) ) : ?>
			<a href="<?php echo esc_url( (string) get_post_type_archive_link( 'tsi_service' ) ); ?>"><?php esc_html_e( 'Services', 'tsi-hello-child' ); ?></a>
		<?php endif; ?>
		<a href="<?php echo esc_url( tsi_theme_contact_url() ); ?>"><?php esc_html_e( 'Contact', 'tsi-hello-child' ); ?></a>
	</p>
</main>
