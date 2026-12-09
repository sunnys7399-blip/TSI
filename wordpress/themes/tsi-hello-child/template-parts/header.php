<?php
/**
 * Site header (overrides Hello Elementor's template-parts/header.php). Mirrors the React
 * Header: wordmark, main navigation, "Let's Talk" and a mobile menu.
 *
 * @package TSI_Hello_Child
 */

defined( 'ABSPATH' ) || exit;
$tsi_site = tsi_theme_site();
?>
<a class="tsi-skip" href="#content"><?php esc_html_e( 'Skip to content', 'tsi-hello-child' ); ?></a>
<header class="tsi-header<?php echo is_front_page() ? ' tsi-header--home' : ''; ?>" data-tsi-header>
	<div class="tsi-header__inner">
		<a class="tsi-wordmark" href="<?php echo esc_url( home_url( '/' ) ); ?>" aria-label="<?php echo esc_attr( $tsi_site['name'] . ' ' . __( 'home', 'tsi-hello-child' ) ); ?>">
			<span class="tsi-wordmark__name"><?php echo esc_html( $tsi_site['wordmark'] ); ?></span>
			<span class="tsi-wordmark__by"><?php echo esc_html( $tsi_site['attribution'] ); ?></span>
		</a>
		<nav class="tsi-nav" aria-label="<?php esc_attr_e( 'Main navigation', 'tsi-hello-child' ); ?>">
			<?php
			wp_nav_menu(
				array(
					'theme_location' => 'menu-1',
					'container'      => false,
					'menu_class'     => 'tsi-nav__list',
					'depth'          => 1,
					'fallback_cb'    => 'tsi_theme_fallback_menu',
				)
			);
			?>
		</nav>
		<div class="tsi-header__actions">
			<a class="tsi-header__cta" href="<?php echo esc_url( tsi_theme_contact_url() ); ?>"><?php esc_html_e( "Let's Talk", 'tsi-hello-child' ); ?> <span aria-hidden="true">↗</span></a>
			<button class="tsi-menu-toggle" type="button" aria-expanded="false" aria-controls="tsi-mobile-nav" data-tsi-menu-toggle>
				<span class="screen-reader-text" data-tsi-menu-label><?php esc_html_e( 'Open menu', 'tsi-hello-child' ); ?></span>
				<span class="tsi-menu-toggle__bars" aria-hidden="true"></span>
			</button>
		</div>
	</div>
	<nav id="tsi-mobile-nav" class="tsi-mobile-nav" aria-label="<?php esc_attr_e( 'Mobile navigation', 'tsi-hello-child' ); ?>" hidden>
		<?php
		wp_nav_menu(
			array(
				'theme_location' => 'menu-1',
				'container'      => false,
				'menu_class'     => 'tsi-mobile-nav__list',
				'depth'          => 1,
				'fallback_cb'    => 'tsi_theme_fallback_menu',
			)
		);
		?>
	</nav>
</header>
