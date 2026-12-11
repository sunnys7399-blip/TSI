<?php
/**
 * Site header (overrides Hello Elementor's template-parts/header.php): fine-line menu trigger,
 * centred wordmark (or the Customizer logo once the owner uploads one), "Private enquiry", and a
 * full-screen menu with the main pages, the four service categories and the verified contact.
 *
 * @package TSI_Hello_Child
 */

defined( 'ABSPATH' ) || exit;
$tsi_site   = tsi_theme_site();
$tsi_groups = taxonomy_exists( 'tsi_service_group' ) ? get_terms(
	array(
		'taxonomy'   => 'tsi_service_group',
		'hide_empty' => false,
		'orderby'    => 'term_id',
	)
) : array();
?>
<a class="tsi-skip" href="#content"><?php esc_html_e( 'Skip to content', 'tsi-hello-child' ); ?></a>
<header class="tsi-header<?php echo is_front_page() ? ' tsi-header--over-dark' : ''; ?>" data-tsi-header>
	<div class="tsi-header__inner">
		<button class="tsi-menu-trigger" type="button" aria-expanded="false" aria-controls="tsi-overlay" data-tsi-menu-open>
			<span class="tsi-menu-trigger__lines" aria-hidden="true"></span>
			<span class="tsi-menu-trigger__label"><?php esc_html_e( 'Menu', 'tsi-hello-child' ); ?></span>
		</button>
		<a class="tsi-wordmark" href="<?php echo esc_url( home_url( '/' ) ); ?>" aria-label="<?php echo esc_attr( $tsi_site['name'] . ', ' . __( 'home', 'tsi-hello-child' ) ); ?>">
			<?php if ( has_custom_logo() ) : ?>
				<?php echo wp_get_attachment_image( (int) get_theme_mod( 'custom_logo' ), 'medium', false, array( 'alt' => '' ) ); ?>
			<?php else : ?>
				<span class="tsi-wordmark__name"><?php echo esc_html( $tsi_site['wordmark'] ); ?></span>
				<span class="tsi-wordmark__by"><?php echo esc_html( $tsi_site['attribution'] ); ?></span>
			<?php endif; ?>
		</a>
		<a class="tsi-header__cta" href="<?php echo esc_url( tsi_theme_contact_url() ); ?>">
			<span class="tsi-header__cta-long"><?php esc_html_e( 'Private', 'tsi-hello-child' ); ?>&nbsp;</span><?php esc_html_e( 'enquiry', 'tsi-hello-child' ); ?>
		</a>
	</div>
</header>
<div id="tsi-overlay" class="tsi-overlay" role="dialog" aria-modal="true" aria-label="<?php esc_attr_e( 'Site menu', 'tsi-hello-child' ); ?>" hidden data-tsi-overlay>
	<div class="tsi-overlay__bar">
		<button class="tsi-overlay__close" type="button" data-tsi-menu-close>
			<span aria-hidden="true"></span><?php esc_html_e( 'Close', 'tsi-hello-child' ); ?>
		</button>
		<a class="tsi-wordmark" href="<?php echo esc_url( home_url( '/' ) ); ?>">
			<span class="tsi-wordmark__name"><?php echo esc_html( $tsi_site['wordmark'] ); ?></span>
			<span class="tsi-wordmark__by"><?php echo esc_html( $tsi_site['attribution'] ); ?></span>
		</a>
	</div>
	<div class="tsi-overlay__grid">
		<nav class="tsi-overlay__main" aria-label="<?php esc_attr_e( 'Main navigation', 'tsi-hello-child' ); ?>">
			<?php
			wp_nav_menu(
				array(
					'theme_location' => 'menu-1',
					'container'      => false,
					'menu_class'     => 'tsi-overlay__list',
					'depth'          => 1,
					'fallback_cb'    => 'tsi_theme_fallback_menu',
				)
			);
			?>
		</nav>
		<?php if ( is_array( $tsi_groups ) && $tsi_groups ) : ?>
			<nav class="tsi-overlay__groups" aria-labelledby="tsi-overlay-services">
				<p id="tsi-overlay-services" class="tsi-overlay__heading"><?php esc_html_e( 'Explore by kind of space', 'tsi-hello-child' ); ?></p>
				<ul>
					<?php foreach ( $tsi_groups as $tsi_group ) : ?>
						<li>
							<a href="<?php echo esc_url( (string) get_term_link( $tsi_group ) ); ?>">
								<?php echo esc_html( $tsi_group->name ); ?>
								<small>
									<?php
									/* translators: %d: number of services in the category */
									echo esc_html( sprintf( _n( '%d service', '%d services', (int) $tsi_group->count, 'tsi-hello-child' ), (int) $tsi_group->count ) );
									?>
								</small>
							</a>
						</li>
					<?php endforeach; ?>
				</ul>
			</nav>
		<?php endif; ?>
		<div class="tsi-overlay__contact">
			<p class="tsi-overlay__heading"><?php esc_html_e( 'Visit or call', 'tsi-hello-child' ); ?></p>
			<address>
				<?php foreach ( (array) $tsi_site['addressLines'] as $tsi_line ) : ?>
					<?php echo esc_html( (string) $tsi_line ); ?><br />
				<?php endforeach; ?>
			</address>
			<p><a href="<?php echo esc_url( $tsi_site['phoneHref'], array( 'tel' ) ); ?>"><?php echo esc_html( $tsi_site['phoneDisplay'] ); ?></a></p>
			<p><a href="<?php echo esc_url( tsi_theme_whatsapp_url() ); ?>" target="_blank" rel="noopener noreferrer"><?php esc_html_e( 'Open WhatsApp', 'tsi-hello-child' ); ?></a></p>
		</div>
	</div>
</div>
