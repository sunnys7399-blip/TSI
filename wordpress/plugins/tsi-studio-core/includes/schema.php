<?php
/**
 * Structured data (JSON-LD) for search engines and answer engines.
 *
 * Only verified facts from the content export are used: name, founder, phone, address and
 * service area. No ratings, reviews, prices, team sizes or publication dates are invented.
 * When an SEO plugin is active it owns WebSite and BreadcrumbList, so those are skipped
 * here; the business and Service nodes are still added because SEO plugins do not model them.
 *
 * @package TSI_Studio_Core
 */

defined( 'ABSPATH' ) || exit;

/** Stable @id for the business node, referenced by every other node. */
function tsi_core_business_id(): string {
	return home_url( '/#studio' );
}

/**
 * The studio as a local business.
 *
 * @return array<string, mixed>
 */
function tsi_core_business_node(): array {
	$site    = tsi_core_site();
	$lines   = array_map( static fn( $line ) => rtrim( trim( (string) $line ), ',.' ), (array) ( $site['addressLines'] ?? array() ) );
	$street  = implode( ', ', array_slice( $lines, 0, 2 ) );
	$areas   = array( 'Mumbai', 'Ulhasnagar', 'Thane', 'Navi Mumbai' );
	$offered = array();
	foreach ( tsi_core_content()['services'] ?? array() as $service ) {
		$offered[] = (string) $service['title'];
	}
	$node = array(
		'@type'      => 'HomeAndConstructionBusiness',
		'@id'        => tsi_core_business_id(),
		'name'       => (string) ( $site['name'] ?? get_bloginfo( 'name' ) ),
		'slogan'     => (string) ( $site['tagline'] ?? '' ),
		'description' => (string) ( $site['descriptor'] ?? '' ),
		'url'        => home_url( '/' ),
		'telephone'  => tsi_core_phone_e164(),
		'founder'    => array(
			'@type' => 'Person',
			'name'  => (string) ( $site['founder'] ?? '' ),
		),
		'address'    => array(
			'@type'           => 'PostalAddress',
			'streetAddress'   => $street,
			'addressLocality' => 'Ulhasnagar',
			'addressRegion'   => 'Maharashtra',
			'postalCode'      => '421002',
			'addressCountry'  => 'IN',
		),
		'areaServed' => array_map( static fn( $name ) => array( '@type' => 'City', 'name' => $name ), $areas ),
		'knowsAbout' => array( 'Interior design', 'Space planning', 'Turnkey interior execution', 'Furniture selection' ),
	);
	// The full service list is only useful where services are listed; other pages reference the node by @id.
	if ( is_front_page() || is_post_type_archive( 'tsi_service' ) ) {
		$node['makesOffer'] = array_map(
			static fn( $name ) => array(
				'@type'       => 'Offer',
				'itemOffered' => array(
					'@type' => 'Service',
					'name'  => $name,
				),
			),
			$offered
		);
	}
	return $node;
}

/**
 * All nodes for the current request.
 *
 * @return list<array<string, mixed>>
 */
function tsi_core_schema_graph(): array {
	$graph = array( tsi_core_business_node() );

	if ( ! tsi_core_seo_plugin_active() ) {
		$graph[] = array(
			'@type'     => 'WebSite',
			'@id'       => home_url( '/#website' ),
			'url'       => home_url( '/' ),
			'name'      => get_bloginfo( 'name' ),
			'publisher' => array( '@id' => tsi_core_business_id() ),
			'inLanguage' => get_bloginfo( 'language' ),
		);
		$crumbs = tsi_core_breadcrumbs();
		if ( count( $crumbs ) > 1 ) {
			$items = array();
			foreach ( $crumbs as $i => $crumb ) {
				$items[] = array(
					'@type'    => 'ListItem',
					'position' => $i + 1,
					'name'     => $crumb['name'],
					'item'     => $crumb['url'],
				);
			}
			$graph[] = array(
				'@type'           => 'BreadcrumbList',
				'itemListElement' => $items,
			);
		}
	}

	if ( is_singular( 'tsi_service' ) ) {
		$id      = (int) get_queried_object_id();
		$terms   = get_the_terms( $id, 'tsi_service_group' );
		$graph[] = array(
			'@type'       => 'Service',
			'@id'         => get_permalink( $id ) . '#service',
			'name'        => get_the_title( $id ),
			'description' => wp_strip_all_tags( get_the_excerpt( $id ) ),
			'serviceType' => is_array( $terms ) && $terms ? $terms[0]->name : get_the_title( $id ),
			'url'         => get_permalink( $id ),
			'provider'    => array( '@id' => tsi_core_business_id() ),
			'areaServed'  => (string) ( tsi_core_site()['serviceArea'] ?? '' ),
		);
	}

	// FAQ page: questions come from its Details blocks, so editing the page updates the schema.
	if ( is_page( 'faq' ) ) {
		$questions = array();
		$blocks    = parse_blocks( (string) get_post_field( 'post_content', get_queried_object_id() ) );
		while ( $blocks ) {
			$block = array_shift( $blocks );
			if ( 'core/details' !== $block['blockName'] ) {
				array_push( $blocks, ...$block['innerBlocks'] ); // Questions may sit inside groups or columns.
				continue;
			}
			if ( ! preg_match( '#<summary>(.*?)</summary>#s', $block['innerHTML'], $match ) ) {
				continue;
			}
			$answer = '';
			foreach ( $block['innerBlocks'] as $inner ) {
				$answer .= ' ' . wp_strip_all_tags( render_block( $inner ) );
			}
			$questions[] = array(
				'@type'          => 'Question',
				'name'           => wp_strip_all_tags( $match[1] ),
				'acceptedAnswer' => array(
					'@type' => 'Answer',
					'text'  => trim( (string) preg_replace( '/\s+/', ' ', $answer ) ),
				),
			);
		}
		if ( $questions ) {
			$graph[] = array(
				'@type'      => 'FAQPage',
				'mainEntity' => $questions,
			);
		}
	}

	if ( is_singular( 'tsi_journal' ) ) {
		$id      = (int) get_queried_object_id();
		$article = array(
			'@type'            => 'Article',
			'headline'         => get_the_title( $id ),
			'description'      => wp_strip_all_tags( get_the_excerpt( $id ) ),
			'url'              => get_permalink( $id ),
			'mainEntityOfPage' => get_permalink( $id ),
			'author'           => array(
				'@type' => 'Person',
				'name'  => (string) ( tsi_core_site()['founder'] ?? '' ),
			),
			'publisher'        => array( '@id' => tsi_core_business_id() ),
		);
		if ( has_post_thumbnail( $id ) ) {
			$article['image'] = get_the_post_thumbnail_url( $id, 'large' );
		}
		$graph[] = $article;
	}

	return $graph;
}

add_action(
	'wp_head',
	static function () {
		if ( is_admin() || is_404() || is_search() ) {
			return;
		}
		$json = wp_json_encode(
			array(
				'@context' => 'https://schema.org',
				'@graph'   => tsi_core_schema_graph(),
			),
			JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG
		);
		if ( $json ) {
			echo '<script type="application/ld+json">' . $json . "</script>\n"; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- JSON_HEX_TAG prevents breaking out of the script element.
		}
	},
	20
);
