<?php
/**
 * TSI Studio child theme: brand tokens, fonts, header, footer and mobile consultation bar.
 * Content types, widgets, SEO and structured data live in the TSI Studio Core plugin, so
 * switching theme never loses content.
 *
 * @package TSI_Hello_Child
 */

defined( 'ABSPATH' ) || exit;

const TSI_THEME_VERSION = '0.5.0';

// The home page hero carries its own H1, so Hello's automatic page title is hidden there.
add_filter( 'hello_elementor_page_title', static fn( $show ) => is_front_page() ? false : $show );

add_action(
	'after_setup_theme',
	static function () {
		load_child_theme_textdomain( 'tsi-hello-child', get_stylesheet_directory() . '/languages' );
		// The owner's logo, once supplied, replaces the typographic wordmark (Customizer > Site Identity).
		add_theme_support( 'custom-logo', array( 'height' => 120, 'width' => 360, 'flex-width' => true, 'flex-height' => true ) );
		// Block editor palette = brand palette, so editors cannot drift off-brand by accident.
		add_theme_support(
			'editor-color-palette',
			array(
				array( 'name' => __( 'Black', 'tsi-hello-child' ), 'slug' => 'black', 'color' => '#101018' ),
				array( 'name' => __( 'Plum', 'tsi-hello-child' ), 'slug' => 'plum', 'color' => '#46172E' ),
				array( 'name' => __( 'Wine', 'tsi-hello-child' ), 'slug' => 'wine', 'color' => '#752A4F' ),
				array( 'name' => __( 'Mist', 'tsi-hello-child' ), 'slug' => 'mist', 'color' => '#E5E6ED' ),
				array( 'name' => __( 'White', 'tsi-hello-child' ), 'slug' => 'white', 'color' => '#FEFEFC' ),
				array( 'name' => __( 'Canvas', 'tsi-hello-child' ), 'slug' => 'canvas', 'color' => '#F9F4F8' ),
				array( 'name' => __( 'Brass (sparing accents)', 'tsi-hello-child' ), 'slug' => 'brass', 'color' => '#B88B6C' ),
			)
		);
	},
	20
);

add_action(
	'wp_enqueue_scripts',
	static function () {
		// Self-hosted fonts: no visitor IP address is sent to a font provider (see the Privacy Policy).
		wp_enqueue_style( 'tsi-fonts', get_stylesheet_directory_uri() . '/assets/css/fonts.css', array(), TSI_THEME_VERSION );
		wp_enqueue_style( 'tsi-site', get_stylesheet_directory_uri() . '/assets/css/site.css', array(), TSI_THEME_VERSION ); // No dependency: Hello's own CSS can be switched off in its settings.
		wp_enqueue_script( 'tsi-site', get_stylesheet_directory_uri() . '/assets/js/site.js', array(), TSI_THEME_VERSION, array( 'strategy' => 'defer' ) );
	},
	20
);

// Preload the two faces used above the fold, so text does not reflow when they arrive.
add_action(
	'wp_head',
	static function () {
		foreach ( array( 'cormorant-garamond-latin-300-normal', 'montserrat-latin-400-normal' ) as $font ) {
			printf( '<link rel="preload" href="%s" as="font" type="font/woff2" crossorigin>' . "\n", esc_url( get_stylesheet_directory_uri() . "/assets/fonts/{$font}.woff2" ) );
		}
	},
	1
);

// Elementor's default kit fonts (Roboto, Roboto Slab) are unused here; the theme fonts apply.
add_filter( 'elementor/frontend/print_google_fonts', '__return_false' );

/** Site facts from the plugin, with safe defaults if the plugin is inactive. */
function tsi_theme_site(): array {
	$site = function_exists( 'tsi_core_site' ) ? tsi_core_site() : array();
	return $site + array(
		'name'         => get_bloginfo( 'name' ),
		'wordmark'     => strtoupper( get_bloginfo( 'name' ) ),
		'attribution'  => 'By Sunny Sobhani',
		'tagline'      => get_bloginfo( 'description' ),
		'phoneDisplay' => '+91 93200 03358',
		'phoneHref'    => 'tel:+919320003358',
		'addressLines' => array(),
	);
}

/** WhatsApp link with the studio's standard opening message. */
function tsi_theme_whatsapp_url(): string {
	$number = function_exists( 'tsi_core_whatsapp_number' ) ? tsi_core_whatsapp_number() : '919320003358';
	return 'https://wa.me/' . $number . '?text=' . rawurlencode( "Hello The Studio Infinito, I'd like to discuss a project." );
}

/**
 * Fallback menu, used until the owner assigns a menu: the React site's navigation, listing
 * only destinations that exist on this site so the menu never links to a 404.
 */
function tsi_theme_fallback_menu( array $args ): void {
	$items = array( array( __( 'Home', 'tsi-hello-child' ), home_url( '/' ) ) );
	foreach ( array( 'studio' => __( 'Studio', 'tsi-hello-child' ) ) as $slug => $label ) {
		$page = get_page_by_path( $slug );
		if ( $page ) {
			$items[] = array( $label, get_permalink( $page ) );
		}
	}
	foreach ( array( 'tsi_service' => __( 'Services', 'tsi-hello-child' ), 'tsi_project' => __( 'Projects', 'tsi-hello-child' ) ) as $type => $label ) {
		if ( post_type_exists( $type ) ) {
			$items[] = array( $label, get_post_type_archive_link( $type ) );
		}
	}
	$process = get_page_by_path( 'process' );
	if ( $process ) {
		$items[] = array( __( 'Process', 'tsi-hello-child' ), get_permalink( $process ) );
	}
	if ( post_type_exists( 'tsi_journal' ) ) {
		$items[] = array( __( 'Journal', 'tsi-hello-child' ), get_post_type_archive_link( 'tsi_journal' ) );
	}
	$faq = get_page_by_path( 'faq' );
	if ( $faq ) {
		$items[] = array( __( 'FAQ', 'tsi-hello-child' ), get_permalink( $faq ) );
	}
	$contact = get_page_by_path( 'contact' );
	if ( $contact ) {
		$items[] = array( __( 'Contact', 'tsi-hello-child' ), get_permalink( $contact ) );
	}
	echo '<ul class="' . esc_attr( $args['menu_class'] ?? 'menu' ) . '">';
	foreach ( $items as [ $label, $url ] ) {
		echo '<li><a href="' . esc_url( (string) $url ) . '">' . esc_html( $label ) . '</a></li>';
	}
	echo '</ul>';
}

/** URL of the Contact page, or the WhatsApp chat when it does not exist yet. */
function tsi_theme_contact_url(): string {
	$contact = get_page_by_path( 'contact' );
	return $contact ? (string) get_permalink( $contact ) : tsi_theme_whatsapp_url();
}
