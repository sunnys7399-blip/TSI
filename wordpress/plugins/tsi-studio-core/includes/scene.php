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
 * Scene host.
 *
 * @param array{slug: string, family: string, label: string, poster: string} $atts Shortcode attributes.
 */
function tsi_core_render_scene( array $atts ): string {
	$slug   = sanitize_title( $atts['slug'] );
	$label  = $atts['label'] ? $atts['label'] : __( 'Interactive 3D design concept', 'tsi-studio-core' );
	$poster = '';
	$image  = $atts['poster'] ? tsi_core_image_id( sanitize_key( $atts['poster'] ) ) : 0;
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
		'<div class="tsi-scene" data-tsi-scene="%1$s" data-service-slug="%1$s" data-scene-family="%2$s" data-label="%3$s" data-state="%4$s">%5$s<div class="tsi-scene__canvas"></div><div class="tsi-scene__marks" aria-hidden="true"></div><div class="tsi-scene__bar"><button type="button" class="tsi-scene__toggle" data-tsi-scene-toggle hidden>%6$s</button><p class="tsi-scene__status" data-tsi-scene-status role="status" aria-live="polite"></p></div></div>',
		esc_attr( $slug ),
		esc_attr( sanitize_key( $atts['family'] ) ),
		esc_attr( $label ),
		$ready ? 'waiting' : 'unsupported',
		$poster,
		esc_html__( 'Show the 3D view', 'tsi-studio-core' )
	);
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
	}
);
