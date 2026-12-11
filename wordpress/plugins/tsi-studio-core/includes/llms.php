<?php
/**
 * /llms.txt: a plain-language summary of the studio for AI assistants and answer engines
 * (GEO). It lists only published pages and verified facts, and stays disabled while the
 * pre-launch noindex switch is on.
 *
 * @package TSI_Studio_Core
 */

defined( 'ABSPATH' ) || exit;

/** Maps /llms.txt to the plugin's generator. */
function tsi_core_register_llms_rewrite(): void {
	add_rewrite_rule( '^llms\.txt$', 'index.php?tsi_llms=1', 'top' );
}
add_action( 'init', 'tsi_core_register_llms_rewrite' );

add_filter(
	'query_vars',
	static function ( array $vars ): array {
		$vars[] = 'tsi_llms';
		return $vars;
	}
);

// WordPress would otherwise redirect /llms.txt to /llms.txt/ (canonical trailing slash).
add_filter( 'redirect_canonical', static fn( $url ) => get_query_var( 'tsi_llms' ) ? false : $url );

/** Builds the llms.txt document. */
function tsi_core_llms_text(): string {
	$site  = tsi_core_site();
	$lines = array(
		'# ' . ( $site['name'] ?? get_bloginfo( 'name' ) ),
		'',
		'> ' . ( $site['tagline'] ?? '' ) . ' ' . ( $site['descriptor'] ?? '' ),
		'',
		sprintf( 'Interior design studio led by %s. Based in Ulhasnagar, Maharashtra, India. Serves %s.', $site['founder'] ?? '', $site['serviceArea'] ?? '' ),
		sprintf( 'Contact: %s (phone and WhatsApp). Address: %s', $site['phoneDisplay'] ?? '', implode( ' ', (array) ( $site['addressLines'] ?? array() ) ) ),
		'Projects shown on the site are design concepts, not photographs of completed client projects.',
		'',
		'## Services',
		'',
	);
	$services = get_posts(
		array(
			'post_type'      => 'tsi_service',
			'posts_per_page' => 60,
			'orderby'        => 'menu_order',
			'order'          => 'ASC',
		)
	);
	foreach ( array_filter( $services, static fn( $service ) => tsi_core_service_indexable( $service->ID ) ) as $service ) {
		$lines[] = sprintf( '- [%s](%s): %s', get_the_title( $service ), get_permalink( $service ), wp_strip_all_tags( get_the_excerpt( $service ) ) );
	}
	$articles = get_posts(
		array(
			'post_type'      => 'tsi_journal',
			'posts_per_page' => 20,
		)
	);
	if ( $articles ) {
		$lines[] = '';
		$lines[] = '## Journal';
		$lines[] = '';
		foreach ( $articles as $article ) {
			$lines[] = sprintf( '- [%s](%s): %s', get_the_title( $article ), get_permalink( $article ), wp_strip_all_tags( get_the_excerpt( $article ) ) );
		}
	}
	$lines[] = '';
	$lines[] = '## Optional';
	$lines[] = '';
	$lines[] = sprintf( '- [Process](%s): how a project moves from first conversation to handover', home_url( '/process/' ) );
	$lines[] = sprintf( '- [Contact](%s): enquiries are prepared in WhatsApp; nothing is stored on the website', home_url( '/contact/' ) );
	return implode( "\n", $lines ) . "\n";
}

add_action(
	'template_redirect',
	static function () {
		if ( ! get_query_var( 'tsi_llms' ) ) {
			return;
		}
		if ( tsi_core_noindex() ) {
			status_header( 404 );
			nocache_headers();
			exit;
		}
		header( 'Content-Type: text/plain; charset=utf-8' );
		echo tsi_core_llms_text(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- text/plain response built from sanitised post data.
		exit;
	}
);
