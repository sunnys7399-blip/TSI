<?php
/**
 * Content types: services, conceptual projects and journal articles.
 *
 * Why custom types: each has its own URL base (/services/, /projects/, /journal/) matching
 * the React site, its own archive, and its own structured data. Elementor Free cannot build
 * single-post templates (Theme Builder is Pro), so the plugin supplies those templates.
 *
 * @package TSI_Studio_Core
 */

defined( 'ABSPATH' ) || exit;

/** Registers post types, the service-group taxonomy and post meta. */
function tsi_core_register_content_types(): void {
	$common = array(
		'public'       => true,
		'show_in_rest' => true,
		'menu_icon'    => 'dashicons-admin-home',
		'supports'     => array( 'title', 'editor', 'excerpt', 'thumbnail', 'revisions', 'page-attributes', 'custom-fields' ),
	);

	register_post_type(
		'tsi_service',
		array_merge(
			$common,
			array(
				'labels'      => array(
					'name'          => __( 'Services', 'tsi-studio-core' ),
					'singular_name' => __( 'Service', 'tsi-studio-core' ),
					'add_new_item'  => __( 'Add service', 'tsi-studio-core' ),
					'edit_item'     => __( 'Edit service', 'tsi-studio-core' ),
				),
				'has_archive' => 'services',
				'rewrite'     => array(
					'slug'       => 'services',
					'with_front' => false,
				),
				'menu_icon'   => 'dashicons-admin-home',
			)
		)
	);

	register_post_type(
		'tsi_project',
		array_merge(
			$common,
			array(
				'labels'      => array(
					'name'          => __( 'Design studies', 'tsi-studio-core' ),
					'singular_name' => __( 'Design study', 'tsi-studio-core' ),
					'add_new_item'  => __( 'Add design study', 'tsi-studio-core' ),
					'edit_item'     => __( 'Edit design study', 'tsi-studio-core' ),
				),
				'has_archive' => 'projects',
				'rewrite'     => array(
					'slug'       => 'projects',
					'with_front' => false,
				),
				'menu_icon'   => 'dashicons-format-gallery',
			)
		)
	);

	register_post_type(
		'tsi_journal',
		array_merge(
			$common,
			array(
				'labels'      => array(
					'name'          => __( 'Journal', 'tsi-studio-core' ),
					'singular_name' => __( 'Journal article', 'tsi-studio-core' ),
					'add_new_item'  => __( 'Add article', 'tsi-studio-core' ),
					'edit_item'     => __( 'Edit article', 'tsi-studio-core' ),
				),
				'has_archive' => 'journal',
				'rewrite'     => array(
					'slug'       => 'journal',
					'with_front' => false,
				),
				'menu_icon'   => 'dashicons-book-alt',
			)
		)
	);

	register_taxonomy(
		'tsi_service_group',
		'tsi_service',
		array(
			'labels'            => array(
				'name'          => __( 'Service groups', 'tsi-studio-core' ),
				'singular_name' => __( 'Service group', 'tsi-studio-core' ),
			),
			'hierarchical'      => true,
			'show_in_rest'      => true,
			'show_admin_column' => true,
			'rewrite'           => array(
				'slug'       => 'services/group',
				'with_front' => false,
			),
		)
	);

	$string_meta = array(
		'type'              => 'string',
		'single'            => true,
		'show_in_rest'      => true,
		'sanitize_callback' => 'sanitize_text_field',
		'auth_callback'     => static fn() => current_user_can( 'edit_posts' ),
	);
	foreach ( array( 'tsi_service', 'tsi_project', 'tsi_journal' ) as $type ) {
		foreach ( array( '_tsi_tagline', '_tsi_seo_title', '_tsi_seo_description', '_tsi_source_slug' ) as $key ) {
			register_post_meta( $type, $key, $string_meta );
		}
	}
	foreach ( array( '_tsi_scene_family', '_tsi_scene_title', '_tsi_scene_interaction', '_tsi_scene_label', '_tsi_scene_poster' ) as $key ) {
		register_post_meta( 'tsi_service', $key, $string_meta );
	}
	register_post_meta(
		'tsi_service',
		'_tsi_index_state',
		array_merge(
			$string_meta,
			array(
				'default'           => 'noindex',
				'sanitize_callback' => static fn( $value ) => 'index' === $value ? 'index' : 'noindex',
			)
		)
	);
	register_post_meta(
		'tsi_project',
		'_tsi_conceptual',
		array(
			'type'          => 'boolean',
			'single'        => true,
			'default'       => true,
			'show_in_rest'  => true,
			'auth_callback' => static fn() => current_user_can( 'edit_posts' ),
		)
	);
}
add_action( 'init', 'tsi_core_register_content_types' );

/*
 * Service hubs live at /services/{group}/ (V8 URL plan). The CPT rule services/{slug}/ would
 * catch them, so each hub gets a top rule. shortcut: the four V8 group slugs are fixed here;
 * a new group still works at /services/group/{slug}/ until it is added to this list.
 */
const TSI_CORE_SERVICE_HUBS = array( 'residential', 'corporate-commercial', 'hospitality-specialised', 'specialist' );

add_action(
	'init',
	static function () {
		add_rewrite_rule( '^services/(' . implode( '|', TSI_CORE_SERVICE_HUBS ) . ')/?$', 'index.php?tsi_service_group=$matches[1]', 'top' );
	}
);

add_filter(
	'term_link',
	static function ( string $link, WP_Term $term, string $taxonomy ): string {
		return 'tsi_service_group' === $taxonomy && in_array( $term->slug, TSI_CORE_SERVICE_HUBS, true ) ? home_url( '/services/' . $term->slug . '/' ) : $link;
	},
	10,
	3
);

/** Lets Elementor edit the three content types without a manual setting change. */
add_filter(
	'option_elementor_cpt_support',
	static function ( $types ) {
		$types = is_array( $types ) ? $types : array( 'post', 'page' );
		return array_values( array_unique( array_merge( $types, array( 'tsi_service', 'tsi_project', 'tsi_journal' ) ) ) );
	}
);

/** Services are listed in the studio's numbered order, not by date. */
add_action(
	'pre_get_posts',
	static function ( WP_Query $query ) {
		if ( ! is_admin() && $query->is_main_query() && ( $query->is_post_type_archive( 'tsi_service' ) || $query->is_tax( 'tsi_service_group' ) ) ) {
			$query->set( 'orderby', array( 'menu_order' => 'ASC', 'title' => 'ASC' ) );
			$query->set( 'posts_per_page', 60 );
		}
	}
);
