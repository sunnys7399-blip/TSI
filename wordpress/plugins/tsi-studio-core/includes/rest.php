<?php
/**
 * Public read-only REST routes (namespace tsi/v1): scene manifests, material suites, health.
 * Everything returned is already public on the page; nothing here writes.
 *
 * @package TSI_Studio_Core
 */

defined( 'ABSPATH' ) || exit;

/**
 * Scene manifest of the home scene or a published service.
 *
 * @return array<string, mixed>|null Null when there is no such scene.
 */
function tsi_core_scene_manifest( string $slug ): ?array {
	if ( 'home' === $slug ) {
		return array(
			'slug'   => 'home',
			'family' => 'home',
			'live'   => true,
		);
	}
	$post = get_page_by_path( $slug, OBJECT, 'tsi_service' );
	if ( ! $post || 'publish' !== $post->post_status ) {
		return null;
	}
	$family = (string) get_post_meta( $post->ID, '_tsi_scene_family', true );
	if ( '' === $family ) {
		return null;
	}
	return array(
		'slug'        => $slug,
		'family'      => $family,
		'title'       => (string) get_post_meta( $post->ID, '_tsi_scene_title', true ),
		'interaction' => (string) get_post_meta( $post->ID, '_tsi_scene_interaction', true ),
		'label'       => (string) get_post_meta( $post->ID, '_tsi_scene_label', true ),
		'live'        => in_array( $family, tsi_core_live_scene_families(), true ),
		'poster'      => (string) ( wp_get_attachment_image_url( tsi_core_image_id( sanitize_key( (string) get_post_meta( $post->ID, '_tsi_scene_poster', true ) ), false ), 'full' ) ?: get_the_post_thumbnail_url( $post, 'full' ) ),
	);
}

add_action(
	'rest_api_init',
	static function () {
		register_rest_route(
			'tsi/v1',
			'/scenes/(?P<slug>[a-z0-9-]+)',
			array(
				'methods'             => WP_REST_Server::READABLE,
				'permission_callback' => '__return_true',
				'callback'            => static function ( WP_REST_Request $request ) {
					$manifest = tsi_core_scene_manifest( (string) $request['slug'] );
					return $manifest ? rest_ensure_response( $manifest ) : new WP_Error( 'tsi_no_scene', __( 'No scene for this page.', 'tsi-studio-core' ), array( 'status' => 404 ) );
				},
			)
		);
		register_rest_route(
			'tsi/v1',
			'/material-suites',
			array(
				'methods'             => WP_REST_Server::READABLE,
				'permission_callback' => '__return_true',
				'callback'            => static function () {
					$data   = tsi_core_material_suites();
					$suites = array();
					foreach ( $data['suites'] as $key => [ $name, $note ] ) {
						$suites[] = array(
							'key'  => $key,
							'name' => $name,
							'note' => $note,
						);
					}
					return rest_ensure_response(
						array(
							'tones'  => $data['tones'],
							'suites' => $suites,
						)
					);
				},
			)
		);
		register_rest_route(
			'tsi/v1',
			'/health',
			array(
				'methods'             => WP_REST_Server::READABLE,
				'permission_callback' => '__return_true',
				'callback'            => static function () {
					$scene = is_readable( TSI_CORE_DIR . 'assets/scene/scene.js' );
					return rest_ensure_response(
						array(
							'status'      => $scene ? 'ok' : 'degraded',
							'sceneEngine' => $scene,
							'services'    => (int) wp_count_posts( 'tsi_service' )->publish,
						)
					);
				},
			)
		);
	}
);
