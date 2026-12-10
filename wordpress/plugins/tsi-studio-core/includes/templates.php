<?php
/**
 * Front-end templates for the content types.
 *
 * Elementor Free has no Theme Builder, so single and archive layouts come from the plugin.
 * A theme can override any of them by adding a file with the same name under
 * `tsi-studio-core/` in the (child) theme. Content edited in Elementor still renders,
 * because every single template outputs the_content().
 *
 * @package TSI_Studio_Core
 */

defined( 'ABSPATH' ) || exit;

add_filter(
	'template_include',
	static function ( string $template ): string {
		$map = array(
			'single-tsi_service.php'  => is_singular( 'tsi_service' ),
			'single-tsi_project.php'  => is_singular( 'tsi_project' ),
			'single-tsi_journal.php'  => is_singular( 'tsi_journal' ),
			'archive-tsi_service.php' => is_post_type_archive( 'tsi_service' ) || is_tax( 'tsi_service_group' ),
			'archive-tsi_project.php' => is_post_type_archive( 'tsi_project' ),
			'archive-tsi_journal.php' => is_post_type_archive( 'tsi_journal' ),
		);
		foreach ( $map as $file => $applies ) {
			if ( $applies ) {
				$override = locate_template( 'tsi-studio-core/' . $file );
				return $override ? $override : TSI_CORE_DIR . 'templates/' . $file;
			}
		}
		return $template;
	}
);

/**
 * Breadcrumb trail for the current view, shared by templates and structured data.
 *
 * @return list<array{name: string, url: string}>
 */
function tsi_core_breadcrumbs(): array {
	$trail = array(
		array(
			'name' => __( 'Home', 'tsi-studio-core' ),
			'url'  => home_url( '/' ),
		),
	);
	$type = get_post_type();
	if ( is_singular( array( 'tsi_service', 'tsi_project', 'tsi_journal' ) ) || is_post_type_archive( array( 'tsi_service', 'tsi_project', 'tsi_journal' ) ) || is_tax( 'tsi_service_group' ) ) {
		$type   = is_tax( 'tsi_service_group' ) ? 'tsi_service' : ( $type ? $type : (string) get_query_var( 'post_type' ) );
		$object = get_post_type_object( $type );
		if ( $object ) {
			$trail[] = array(
				'name' => $object->labels->name,
				'url'  => (string) get_post_type_archive_link( $type ),
			);
		}
	}
	if ( is_singular() ) {
		$trail[] = array(
			'name' => get_the_title(),
			'url'  => (string) get_permalink(),
		);
	} elseif ( is_tax( 'tsi_service_group' ) ) {
		$term    = get_queried_object();
		$trail[] = array(
			'name' => $term instanceof WP_Term ? $term->name : '',
			'url'  => $term instanceof WP_Term ? (string) get_term_link( $term ) : '',
		);
	}
	return $trail;
}

/** Visible breadcrumb navigation. */
function tsi_core_render_breadcrumbs(): string {
	$items  = array();
	$crumbs = tsi_core_breadcrumbs();
	foreach ( $crumbs as $index => $crumb ) {
		$last    = count( $crumbs ) - 1 === $index;
		$items[] = $last
			? '<li aria-current="page">' . esc_html( $crumb['name'] ) . '</li>'
			: '<li><a href="' . esc_url( $crumb['url'] ) . '">' . esc_html( $crumb['name'] ) . '</a></li>';
	}
	return '<nav class="tsi-breadcrumb" aria-label="' . esc_attr__( 'Breadcrumb', 'tsi-studio-core' ) . '"><ol>' . implode( '', $items ) . '</ol></nav>';
}
