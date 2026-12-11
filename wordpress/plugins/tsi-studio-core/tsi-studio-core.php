<?php
/**
 * Plugin Name:       TSI Studio Core
 * Description:       Services, projects and journal content types, content import, structured data, llms.txt, WhatsApp enquiries, the Living Blueprint and Elementor widgets for The Studio Infinito.
 * Version:           0.6.0
 * Requires at least: 6.5
 * Requires PHP:      8.1
 * Author:            The Studio Infinito
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       tsi-studio-core
 *
 * @package TSI_Studio_Core
 */

defined( 'ABSPATH' ) || exit;

define( 'TSI_CORE_VERSION', '0.6.0' );
define( 'TSI_CORE_FILE', __FILE__ );
define( 'TSI_CORE_DIR', plugin_dir_path( __FILE__ ) );
define( 'TSI_CORE_URL', plugin_dir_url( __FILE__ ) );

foreach ( array( 'content', 'content-types', 'render', 'templates', 'importer', 'pages', 'seo', 'schema', 'llms', 'enquiry', 'blueprint', 'scene', 'rest', 'elementor' ) as $tsi_core_file ) {
	require_once TSI_CORE_DIR . 'includes/' . $tsi_core_file . '.php';
}

register_activation_hook(
	__FILE__,
	static function () {
		tsi_core_register_content_types();
		tsi_core_register_llms_rewrite();
		// Keep new sites out of search results until the owner approves launch.
		add_option( 'tsi_core_noindex', '1' );
		// Hosting panels activate plugins without an admin visit, so the first import runs on the next request (see importer.php).
		update_option( 'tsi_core_pending_import', '1', false );
		flush_rewrite_rules();
	}
);

register_deactivation_hook( __FILE__, 'flush_rewrite_rules' );

add_action(
	'wp_enqueue_scripts',
	static function () {
		wp_enqueue_style( 'tsi-core', TSI_CORE_URL . 'assets/css/tsi-core.css', array(), TSI_CORE_VERSION );
	}
);
