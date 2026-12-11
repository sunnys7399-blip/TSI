<?php
/**
 * Shared 3D scene engine (bun run wp:scene → assets/scene/).
 *
 * [tsi_scene slug="home" poster="hero"] prints the scene contract: a poster image that is always
 * present (no JavaScript, no WebGL, reduced motion), a canvas slot and the control bar. The small
 * scene.js loader decides when to fetch the Three.js chunk; see wordpress/scene-engine/main.ts.
 * [tsi_material_suites] prints the Bespoke Atelier controls the home scene listens to.
 *
 * @package TSI_Studio_Core
 */

defined( 'ABSPATH' ) || exit;

/** Enqueues the scene loader and its stylesheet once. */
function tsi_core_enqueue_scene(): bool {
	$script = TSI_CORE_DIR . 'assets/scene/scene.js';
	if ( ! is_readable( $script ) ) {
		return false;
	}
	wp_enqueue_script_module( 'tsi-scene', TSI_CORE_URL . 'assets/scene/scene.js', array(), TSI_CORE_VERSION . '-' . filemtime( $script ) );
	wp_enqueue_style( 'tsi-atelier', TSI_CORE_URL . 'assets/css/atelier.css', array( 'tsi-core' ), TSI_CORE_VERSION . '-' . filemtime( TSI_CORE_DIR . 'assets/css/atelier.css' ) );
	return true;
}

/**
 * Scene host. A host that is not live keeps only its poster: the loader skips it.
 *
 * @param array{slug: string, family: string, label: string, poster: string|int, live?: bool} $atts Attributes; poster is an image key or attachment ID.
 */
function tsi_core_render_scene( array $atts ): string {
	$slug   = sanitize_title( $atts['slug'] );
	$label  = $atts['label'] ? $atts['label'] : __( 'Interactive 3D design concept', 'tsi-studio-core' );
	$poster = '';
	$image  = is_int( $atts['poster'] ) ? $atts['poster'] : ( $atts['poster'] ? tsi_core_image_id( sanitize_key( $atts['poster'] ), false ) : 0 );
	$live   = $atts['live'] ?? true;
	if ( $image ) {
		$poster = wp_get_attachment_image(
			$image,
			'full',
			false,
			array(
				'class'         => 'tsi-scene__poster',
				'alt'           => '',
				'fetchpriority' => 'home' === $slug ? 'high' : 'auto',
				'loading'       => 'home' === $slug ? 'eager' : 'lazy',
				'sizes'         => '100vw',
			)
		);
	}
	$ready = tsi_core_enqueue_scene();
	return sprintf(
		'<div class="tsi-scene"%7$s data-service-slug="%1$s" data-scene-family="%2$s" data-label="%3$s" data-state="%4$s">%5$s<div class="tsi-scene__canvas"></div><div class="tsi-scene__marks" aria-hidden="true"></div><div class="tsi-scene__bar"><button type="button" class="tsi-scene__toggle" data-tsi-scene-toggle hidden>%6$s</button><p class="tsi-scene__status" data-tsi-scene-status role="status" aria-live="polite"></p></div></div>',
		esc_attr( $slug ),
		esc_attr( sanitize_key( $atts['family'] ) ),
		esc_attr( $label ),
		$live ? ( $ready ? 'waiting' : 'unsupported' ) : 'poster',
		$poster,
		esc_html__( 'Show the 3D view', 'tsi-studio-core' ),
		$live ? ' data-tsi-scene="' . esc_attr( $slug ) . '"' : ''
	);
}

/**
 * Scene families whose interaction is built in the engine (wordpress/scene-engine/families.ts).
 * Other service pages show the concept still without claiming an interaction.
 *
 * @return list<string>
 */
function tsi_core_live_scene_families(): array {
	return (array) apply_filters( 'tsi_core_live_scene_families', array() );
}

/** The current service's 3D module, from its _tsi_scene_* fields. */
function tsi_core_render_service_scene(): string {
	$id     = (int) get_the_ID();
	$family = (string) get_post_meta( $id, '_tsi_scene_family', true );
	if ( ! $id || '' === $family ) {
		return '';
	}
	$live = in_array( $family, tsi_core_live_scene_families(), true );
	$host = tsi_core_render_scene(
		array(
			'slug'   => (string) get_post_field( 'post_name', $id ),
			'family' => $family,
			'label'  => (string) get_post_meta( $id, '_tsi_scene_label', true ),
			'poster' => ( tsi_core_image_id( sanitize_key( (string) get_post_meta( $id, '_tsi_scene_poster', true ) ), false ) ?: (int) get_post_thumbnail_id( $id ) ),
			'live'   => $live,
		)
	);
	$note = $live ? '<p class="tsi-service-scene__how">' . esc_html( (string) get_post_meta( $id, '_tsi_scene_interaction', true ) ) . '</p>' : '';
	return '<section class="tsi-service-scene" aria-labelledby="tsi-service-scene-title">'
		/* translators: %s: name of the 3D concept, e.g. Seating composition */
		. '<h2 id="tsi-service-scene-title" class="wp-block-heading">' . esc_html( sprintf( __( '3D concept — %s', 'tsi-studio-core' ), (string) get_post_meta( $id, '_tsi_scene_title', true ) ) ) . '</h2>'
		. $note . $host
		. '<p class="tsi-trust-label">' . esc_html__( 'Design concept · not a completed client project', 'tsi-studio-core' ) . '</p>'
		. '</section>';
}

/**
 * Material suites and room tones of the Bespoke Atelier. Names describe a visual direction only.
 *
 * @return array{tones: array<string, string>, suites: array<string, array{0: string, 1: string}>}
 */
function tsi_core_material_suites(): array {
	return apply_filters(
		'tsi_core_material_suites',
		array(
			'tones'  => array(
				'black' => __( 'Black', 'tsi-studio-core' ),
				'plum'  => __( 'Plum', 'tsi-studio-core' ),
				'wine'  => __( 'Wine', 'tsi-studio-core' ),
				'mist'  => __( 'Mist', 'tsi-studio-core' ),
				'white' => __( 'White', 'tsi-studio-core' ),
			),
			'suites' => array(
				'calacatta'  => array( __( 'Calacatta & Champagne', 'tsi-studio-core' ), __( 'Luminous stone with warm metal.', 'tsi-studio-core' ) ),
				'noir'       => array( __( 'Noir Marquina & Smoked Oak', 'tsi-studio-core' ), __( 'Dark geometry and tonal timber.', 'tsi-studio-core' ) ),
				'travertine' => array( __( 'Travertine & Bronze', 'tsi-studio-core' ), __( 'Soft texture and aged warmth.', 'tsi-studio-core' ) ),
			),
		)
	);
}

function tsi_core_render_material_suites(): string {
	$data  = tsi_core_material_suites();
	$tones = '';
	foreach ( $data['tones'] as $key => $name ) {
		$tones .= sprintf( '<button type="button" class="tsi-tone tsi-tone--%1$s" data-tsi-tone="%1$s" aria-pressed="%2$s"><span class="tsi-tone__swatch" aria-hidden="true"></span>%3$s</button>', esc_attr( $key ), 'plum' === $key ? 'true' : 'false', esc_html( $name ) );
	}
	$suites = '';
	$notes  = '';
	$first  = true;
	foreach ( $data['suites'] as $key => [ $name, $note ] ) {
		$suites .= sprintf( '<button type="button" class="tsi-suite" data-tsi-suite="%1$s" aria-pressed="%2$s">%3$s</button>', esc_attr( $key ), $first ? 'true' : 'false', esc_html( $name ) );
		$notes  .= sprintf( '<p class="tsi-suite-note" data-tsi-suite-note="%1$s"%2$s>%3$s</p>', esc_attr( $key ), $first ? '' : ' hidden', esc_html( $note ) );
		$first   = false;
	}
	return '<div class="tsi-atelier-controls">'
		. '<div class="tsi-atelier-controls__group" role="group" aria-label="' . esc_attr__( 'Room tone', 'tsi-studio-core' ) . '"><p class="tsi-atelier-controls__label">' . esc_html__( 'Room tone', 'tsi-studio-core' ) . '</p>' . $tones . '</div>'
		. '<div class="tsi-atelier-controls__group" role="group" aria-label="' . esc_attr__( 'Material suite', 'tsi-studio-core' ) . '"><p class="tsi-atelier-controls__label">' . esc_html__( 'Material suite', 'tsi-studio-core' ) . '</p>' . $suites . '</div>'
		. $notes
		. '<p class="screen-reader-text" data-tsi-suite-status role="status" aria-live="polite"></p>'
		. '</div>';
}

add_action(
	'init',
	static function () {
		add_shortcode(
			'tsi_scene',
			static fn( $atts ) => tsi_core_render_scene(
				shortcode_atts(
					array(
						'slug'   => 'home',
						'family' => '',
						'label'  => '',
						'poster' => '',
					),
					(array) $atts,
					'tsi_scene'
				)
			)
		);
		add_shortcode( 'tsi_material_suites', static fn() => tsi_core_render_material_suites() );
		add_shortcode( 'tsi_service_scene', static fn() => tsi_core_render_service_scene() );
	}
);
