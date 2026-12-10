<?php
/**
 * Read-only access to the generated content export (data/content.json).
 *
 * The export is produced from the React site's src/content modules, so the WordPress
 * build and the Lovable site share one source of truth for copy.
 *
 * @package TSI_Studio_Core
 */

defined( 'ABSPATH' ) || exit;

/**
 * Returns the decoded content export, or an empty array if it is missing or invalid.
 *
 * @return array<string, mixed>
 */
function tsi_core_content(): array {
	static $content = null;
	if ( null === $content ) {
		$path    = TSI_CORE_DIR . 'data/content.json';
		$decoded = is_readable( $path ) ? json_decode( (string) file_get_contents( $path ), true ) : null; // phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents -- local plugin file.
		$content = is_array( $decoded ) ? $decoded : array();
	}
	return $content;
}

/**
 * Verified business details (name, phone, address, service area).
 *
 * @return array<string, mixed>
 */
function tsi_core_site(): array {
	$site = tsi_core_content()['site'] ?? array();
	return is_array( $site ) ? $site : array();
}

/** WhatsApp number in international format without "+", e.g. 919320003358. */
function tsi_core_whatsapp_number(): string {
	$url = (string) ( tsi_core_content()['enquiry']['whatsapp'] ?? 'https://wa.me/919320003358' );
	return preg_replace( '/\D/', '', $url ) ?? '';
}

/** Telephone in E.164 form for links and structured data. */
function tsi_core_phone_e164(): string {
	$href = (string) ( tsi_core_site()['phoneHref'] ?? '' );
	return str_replace( 'tel:', '', $href );
}
