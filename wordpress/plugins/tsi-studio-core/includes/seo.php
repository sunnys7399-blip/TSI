<?php
/**
 * Titles, meta descriptions, Open Graph and the pre-launch noindex switch.
 *
 * When a dedicated SEO plugin is active it owns titles and meta tags; this file then only
 * keeps the noindex switch, so nothing is printed twice.
 *
 * @package TSI_Studio_Core
 */

defined( 'ABSPATH' ) || exit;

/** True when Yoast, Rank Math, AIOSEO or SEOPress is active. */
function tsi_core_seo_plugin_active(): bool {
	return defined( 'WPSEO_VERSION' ) || defined( 'RANK_MATH_VERSION' ) || defined( 'AIOSEO_VERSION' ) || defined( 'SEOPRESS_VERSION' );
}

/** True while the site must stay out of search results (default until the owner switches it off). */
function tsi_core_noindex(): bool {
	return '1' === get_option( 'tsi_core_noindex', '1' );
}

/** The current view's description: stored SEO description, then excerpt, then site tagline. */
function tsi_core_meta_description(): string {
	if ( is_singular() ) {
		$id   = (int) get_queried_object_id();
		$desc = (string) get_post_meta( $id, '_tsi_seo_description', true );
		if ( '' === $desc && has_excerpt( $id ) ) {
			$desc = get_the_excerpt( $id );
		}
		if ( '' !== $desc ) {
			return wp_strip_all_tags( $desc );
		}
	}
	if ( is_post_type_archive( 'tsi_service' ) ) {
		return __( 'Interior design, space planning and turnkey execution services by The Studio Infinito for homes, offices, retail and hospitality spaces.', 'tsi-studio-core' );
	}
	return (string) ( tsi_core_site()['tagline'] ?? get_bloginfo( 'description' ) );
}

add_filter(
	'wp_robots',
	static function ( array $robots ): array {
		if ( tsi_core_noindex() ) {
			$robots['noindex']  = true;
			$robots['nofollow'] = true;
			unset( $robots['max-image-preview'] );
		} elseif ( is_singular( 'tsi_service' ) && ! tsi_core_service_indexable( (int) get_queried_object_id() ) ) {
			$robots['noindex'] = true;
			unset( $robots['max-image-preview'] );
		}
		return $robots;
	}
);

/** A service page is indexable only once the owner sets its index state to "index". */
function tsi_core_service_indexable( int $id ): bool {
	return 'index' === get_post_meta( $id, '_tsi_index_state', true );
}

/** Keeps unreviewed service pages out of the core XML sitemap. */
add_filter(
	'wp_sitemaps_posts_query_args',
	static function ( array $args, string $post_type ): array {
		if ( 'tsi_service' === $post_type ) {
			$args['meta_query'] = array( // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_query -- sitemap only, 42 posts.
				array(
					'key'   => '_tsi_index_state',
					'value' => 'index',
				),
			);
		}
		return $args;
	},
	10,
	2
);

add_filter(
	'document_title_parts',
	static function ( array $parts ): array {
		if ( tsi_core_seo_plugin_active() || ! is_singular() ) {
			return $parts;
		}
		$custom = (string) get_post_meta( (int) get_queried_object_id(), '_tsi_seo_title', true );
		return '' === $custom ? $parts : array( 'title' => $custom );
	}
);

add_action(
	'wp_head',
	static function () {
		if ( tsi_core_seo_plugin_active() ) {
			return;
		}
		$description = tsi_core_meta_description();
		$title       = wp_get_document_title();
		$url         = '';
		if ( is_front_page() ) {
			$url = home_url( '/' );
		} elseif ( is_singular() ) {
			$url = (string) get_permalink();
		} elseif ( is_post_type_archive() ) {
			$url = (string) get_post_type_archive_link( (string) get_query_var( 'post_type' ) );
		}
		printf( "<meta name=\"description\" content=\"%s\" />\n", esc_attr( $description ) );
		printf( "<meta property=\"og:title\" content=\"%s\" />\n", esc_attr( $title ) );
		printf( "<meta property=\"og:description\" content=\"%s\" />\n", esc_attr( $description ) );
		printf( "<meta property=\"og:type\" content=\"%s\" />\n", is_singular( 'tsi_journal' ) ? 'article' : 'website' );
		if ( $url ) {
			printf( "<meta property=\"og:url\" content=\"%s\" />\n", esc_url( $url ) );
		}
		printf( "<meta property=\"og:site_name\" content=\"%s\" />\n", esc_attr( (string) ( tsi_core_site()['name'] ?? get_bloginfo( 'name' ) ) ) );
		if ( is_singular() && has_post_thumbnail() ) {
			printf( "<meta property=\"og:image\" content=\"%s\" />\n", esc_url( (string) get_the_post_thumbnail_url( null, 'large' ) ) );
		}
		echo "<meta name=\"twitter:card\" content=\"summary_large_image\" />\n";
	},
	2
);

/** Settings → Reading: the launch switch, next to WordPress's own visibility setting. */
add_action(
	'admin_init',
	static function () {
		register_setting(
			'reading',
			'tsi_core_noindex',
			array(
				'type'              => 'string',
				'sanitize_callback' => static fn( $value ) => '1' === $value ? '1' : '0',
				'default'           => '1',
			)
		);
		add_settings_field(
			'tsi_core_noindex',
			__( 'Pre-launch protection', 'tsi-studio-core' ),
			static function () {
				printf(
					'<label><input type="checkbox" name="tsi_core_noindex" value="1" %s /> %s</label><p class="description">%s</p>',
					checked( tsi_core_noindex(), true, false ),
					esc_html__( 'Keep every page out of search results (noindex, nofollow) and llms.txt.', 'tsi-studio-core' ),
					esc_html__( 'Untick only when the owner has approved the launch.', 'tsi-studio-core' )
				);
			},
			'reading'
		);
	}
);
