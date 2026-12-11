<?php
/**
 * Site footer (overrides Hello Elementor's template-parts/footer.php): verified address and
 * phone, navigation, legal links, plus the mobile consultation bar.
 *
 * @package TSI_Hello_Child
 */

defined( 'ABSPATH' ) || exit;
$tsi_site = tsi_theme_site();
?>
<footer class="tsi-footer tsi-on-dark">
	<div class="tsi-footer__inner">
		<p class="tsi-footer__statement"><?php esc_html_e( 'Thoughtful spaces. Practical thinking. Design brought to life.', 'tsi-hello-child' ); ?></p>
		<div class="tsi-footer__grid">
			<div>
				<a class="tsi-wordmark" href="<?php echo esc_url( home_url( '/' ) ); ?>">
					<span class="tsi-wordmark__name"><?php echo esc_html( $tsi_site['wordmark'] ); ?></span>
					<span class="tsi-wordmark__by"><?php echo esc_html( $tsi_site['attribution'] ); ?></span>
				</a>
			</div>
			<nav aria-labelledby="tsi-footer-explore">
				<p id="tsi-footer-explore" class="tsi-footer__heading"><?php esc_html_e( 'Explore', 'tsi-hello-child' ); ?></p>
				<?php
				wp_nav_menu(
					array(
						'theme_location' => has_nav_menu( 'menu-2' ) ? 'menu-2' : 'menu-1',
						'container'      => false,
						'menu_class'     => 'tsi-footer__list',
						'depth'          => 1,
						'fallback_cb'    => 'tsi_theme_fallback_menu',
					)
				);
				?>
			</nav>
			<div>
				<p class="tsi-footer__heading"><?php esc_html_e( 'The studio', 'tsi-hello-child' ); ?></p>
				<address>
					<?php foreach ( (array) $tsi_site['addressLines'] as $tsi_line ) : ?>
						<?php echo esc_html( (string) $tsi_line ); ?><br />
					<?php endforeach; ?>
				</address>
				<p><a href="<?php echo esc_url( $tsi_site['phoneHref'], array( 'tel' ) ); ?>"><?php echo esc_html( $tsi_site['phoneDisplay'] ); ?></a></p>
				<p><a href="<?php echo esc_url( tsi_theme_whatsapp_url() ); ?>" target="_blank" rel="noopener noreferrer"><?php esc_html_e( 'Open WhatsApp', 'tsi-hello-child' ); ?></a></p>
			</div>
		</div>
		<p class="tsi-footer__note"><?php esc_html_e( 'Imagery and 3D scenes on this site show design concepts, not photographs of completed client projects.', 'tsi-hello-child' ); ?></p>
		<div class="tsi-footer__legal">
			<p>
				<?php
				/* translators: 1: year, 2: site name */
				printf( esc_html__( '© %1$s %2$s', 'tsi-hello-child' ), esc_html( gmdate( 'Y' ) ), esc_html( $tsi_site['name'] ) );
				?>
			</p>
			<?php if ( get_privacy_policy_url() ) : ?>
				<a href="<?php echo esc_url( get_privacy_policy_url() ); ?>"><?php esc_html_e( 'Privacy', 'tsi-hello-child' ); ?></a>
			<?php endif; ?>
			<?php $tsi_terms = get_page_by_path( 'terms' ); ?>
			<?php if ( $tsi_terms ) : ?>
				<a href="<?php echo esc_url( get_permalink( $tsi_terms ) ); ?>"><?php esc_html_e( 'Terms', 'tsi-hello-child' ); ?></a>
			<?php endif; ?>
			<a href="<?php echo esc_url( tsi_theme_contact_url() ); ?>"><?php esc_html_e( 'Contact', 'tsi-hello-child' ); ?></a>
		</div>
	</div>
</footer>
<?php if ( ! is_page( array( 'contact' ) ) ) : ?>
<aside class="tsi-mobile-cta" aria-label="<?php esc_attr_e( 'Consultation actions', 'tsi-hello-child' ); ?>" data-tsi-mobile-cta hidden>
	<a class="tsi-mobile-cta__primary" href="<?php echo esc_url( tsi_theme_contact_url() ); ?>"><?php esc_html_e( 'Begin a private enquiry', 'tsi-hello-child' ); ?></a>
	<a class="tsi-mobile-cta__secondary" href="<?php echo esc_url( tsi_theme_whatsapp_url() ); ?>" target="_blank" rel="noopener noreferrer"><?php esc_html_e( 'WhatsApp', 'tsi-hello-child' ); ?></a>
</aside>
<?php endif; ?>
