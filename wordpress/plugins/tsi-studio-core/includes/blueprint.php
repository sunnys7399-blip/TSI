<?php
/**
 * [tsi_living_blueprint]: the 3D Living Blueprint.
 *
 * The scene is the React Three Fiber component from the React site, compiled into a
 * standalone bundle (bun run wp:blueprint → assets/blueprint/). It loads only on pages that
 * use it, and only when its section nears the viewport. Without JavaScript or WebGL the
 * section shows a short text description instead.
 *
 * @package TSI_Studio_Core
 */

defined( 'ABSPATH' ) || exit;

/** Renders the mount point and enqueues the bundle. */
function tsi_core_render_blueprint(): string {
	$script = TSI_CORE_DIR . 'assets/blueprint/blueprint.js';
	$hint   = esc_html__( 'The Living Blueprint: an interactive 3D study showing how a room develops from plan to structure to materials.', 'tsi-studio-core' );
	if ( ! is_readable( $script ) ) {
		return '<section class="tsi-blueprint tsi-blueprint--static"><p>' . $hint . '</p></section>';
	}
	wp_enqueue_script_module( 'tsi-blueprint', TSI_CORE_URL . 'assets/blueprint/blueprint.js', array(), TSI_CORE_VERSION . '-' . filemtime( $script ) );
	return '<section class="tsi-blueprint" data-tsi-blueprint aria-label="' . esc_attr__( 'The Living Blueprint', 'tsi-studio-core' ) . '"><noscript><p>' . $hint . '</p></noscript></section>';
}

add_action(
	'init',
	static function () {
		add_shortcode( 'tsi_living_blueprint', static fn() => tsi_core_render_blueprint() );
	}
);
