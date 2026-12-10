<?php
/**
 * Tools → TSI content import.
 *
 * Creates services, design studies, journal articles and starter pages from the content
 * export. Existing posts (matched by slug) are skipped unless "update" is ticked, so the
 * owner's edits are never overwritten by default. Admin-only, nonce-protected.
 *
 * @package TSI_Studio_Core
 */

defined( 'ABSPATH' ) || exit;

add_action(
	'admin_menu',
	static function () {
		add_management_page(
			__( 'TSI content import', 'tsi-studio-core' ),
			__( 'TSI content import', 'tsi-studio-core' ),
			'manage_options',
			'tsi-content-import',
			'tsi_core_import_page'
		);
	}
);

/** Renders the import screen and handles its submission. */
function tsi_core_import_page(): void {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( esc_html__( 'You do not have permission to import content.', 'tsi-studio-core' ) );
	}
	$report = null;
	if ( isset( $_POST['tsi_import'] ) ) {
		check_admin_referer( 'tsi_core_import' );
		$report = tsi_core_run_import(
			! empty( $_POST['tsi_update'] ),
			! empty( $_POST['tsi_front_page'] )
		);
	}
	$content = tsi_core_content();
	?>
	<div class="wrap">
		<h1><?php esc_html_e( 'TSI content import', 'tsi-studio-core' ); ?></h1>
		<p>
			<?php
			printf(
				/* translators: 1: services, 2: design studies, 3: articles */
				esc_html__( 'The bundled export contains %1$d services, %2$d conceptual design studies and %3$d journal articles.', 'tsi-studio-core' ),
				count( $content['services'] ?? array() ),
				count( $content['projects'] ?? array() ),
				count( $content['articles'] ?? array() )
			);
			?>
		</p>
		<?php if ( $report ) : ?>
			<div class="notice notice-success"><p>
				<?php
				printf(
					/* translators: 1: created, 2: updated, 3: skipped */
					esc_html__( 'Created %1$d, updated %2$d, skipped %3$d existing items.', 'tsi-studio-core' ),
					(int) $report['created'],
					(int) $report['updated'],
					(int) $report['skipped']
				);
				?>
			</p></div>
		<?php endif; ?>
		<form method="post">
			<?php wp_nonce_field( 'tsi_core_import' ); ?>
			<p><label><input type="checkbox" name="tsi_update" value="1" /> <?php esc_html_e( 'Also update items that already exist (overwrites their title, content and excerpt).', 'tsi-studio-core' ); ?></label></p>
			<p><label><input type="checkbox" name="tsi_front_page" value="1" /> <?php esc_html_e( 'Use the imported Home page as the front page.', 'tsi-studio-core' ); ?></label></p>
			<p><button type="submit" name="tsi_import" value="1" class="button button-primary"><?php esc_html_e( 'Import content', 'tsi-studio-core' ); ?></button></p>
		</form>
	</div>
	<?php
}

/** Gutenberg block helpers: plain text is escaped before it enters post content. */
function tsi_core_block_p( string $text, string $class = '' ): string {
	$attrs = $class ? ' {"className":"' . esc_attr( $class ) . '"}' : '';
	$html  = $class ? '<p class="' . esc_attr( $class ) . '">' : '<p>';
	return "<!-- wp:paragraph{$attrs} -->\n{$html}" . esc_html( $text ) . "</p>\n<!-- /wp:paragraph -->\n";
}
function tsi_core_block_h( string $text, int $level = 2, string $class = '' ): string {
	$json = array();
	if ( 2 !== $level ) {
		$json['level'] = $level;
	}
	if ( $class ) {
		$json['className'] = $class;
	}
	$attrs = $json ? ' ' . wp_json_encode( $json ) : '';
	$css   = trim( 'wp-block-heading ' . $class );
	return "<!-- wp:heading{$attrs} -->\n<h{$level} class=\"" . esc_attr( $css ) . '">' . esc_html( $text ) . "</h{$level}>\n<!-- /wp:heading -->\n";
}
/**
 * Media Library attachment for one of the bundled images (assets/images), imported once.
 * Attachment IDs are remembered in an option, so re-running the import reuses them.
 *
 * @param string $key Image key from the content export (hero, residential, …).
 */
function tsi_core_image_id( string $key ): int {
	$meta = tsi_core_content()['images'][ $key ] ?? null;
	if ( ! is_array( $meta ) ) {
		return 0;
	}
	$ids = (array) get_option( 'tsi_core_image_ids', array() );
	if ( ! empty( $ids[ $key ] ) && 'attachment' === get_post_type( (int) $ids[ $key ] ) ) {
		return (int) $ids[ $key ];
	}
	$source = TSI_CORE_DIR . 'assets/images/' . sanitize_file_name( (string) $meta['file'] );
	if ( ! is_readable( $source ) ) {
		return 0;
	}
	require_once ABSPATH . 'wp-admin/includes/file.php';
	require_once ABSPATH . 'wp-admin/includes/media.php';
	require_once ABSPATH . 'wp-admin/includes/image.php';
	$tmp = wp_tempnam( (string) $meta['file'] );
	if ( ! $tmp || ! copy( $source, $tmp ) ) {
		return 0;
	}
	$id = media_handle_sideload(
		array(
			'name'     => (string) $meta['file'],
			'tmp_name' => $tmp,
		),
		0,
		(string) $meta['alt']
	);
	if ( is_wp_error( $id ) ) {
		wp_delete_file( $tmp );
		return 0;
	}
	update_post_meta( $id, '_wp_attachment_image_alt', sanitize_text_field( (string) $meta['alt'] ) );
	$ids[ $key ] = $id;
	update_option( 'tsi_core_image_ids', $ids, false );
	return (int) $id;
}

/** Image block for a bundled image; empty when the image cannot be imported. */
function tsi_core_block_image( string $key, string $class = '' ): string {
	$id  = tsi_core_image_id( $key );
	$url = $id ? wp_get_attachment_image_url( $id, 'large' ) : false;
	if ( ! $url ) {
		return '';
	}
	$alt   = (string) get_post_meta( $id, '_wp_attachment_image_alt', true );
	$attrs = array(
		'id'       => $id,
		'sizeSlug' => 'large',
	);
	if ( $class ) {
		$attrs['className'] = $class;
	}
	$css = trim( 'wp-block-image size-large ' . $class );
	return '<!-- wp:image ' . wp_json_encode( $attrs ) . " -->\n<figure class=\"" . esc_attr( $css ) . '"><img src="' . esc_url( $url ) . '" alt="' . esc_attr( $alt ) . '" class="wp-image-' . (int) $id . "\"/></figure>\n<!-- /wp:image -->\n";
}

/** Sets each imported post's featured image from the export, unless the owner already set one. */
function tsi_core_assign_featured_images( array $content ): void {
	foreach ( array( 'tsi_service' => 'services', 'tsi_project' => 'projects', 'tsi_journal' => 'articles' ) as $type => $list ) {
		foreach ( (array) ( $content[ $list ] ?? array() ) as $item ) {
			$post = get_page_by_path( (string) $item['slug'], OBJECT, $type );
			if ( ! $post || has_post_thumbnail( $post ) || empty( $item['image'] ) ) {
				continue;
			}
			$image = tsi_core_image_id( (string) $item['image'] );
			if ( $image ) {
				set_post_thumbnail( $post, $image );
			}
		}
	}
}

/** Group block with a class, wrapping already-built inner blocks. */
function tsi_core_block_group( string $class, string $inner ): string {
	return '<!-- wp:group {"className":"' . esc_attr( $class ) . "\"} -->\n<div class=\"wp-block-group " . esc_attr( $class ) . "\">\n{$inner}</div>\n<!-- /wp:group -->\n";
}
/**
 * Buttons block.
 *
 * @param list<array{0: string, 1: string, 2: string}> $buttons Label, URL and class for each button.
 */
function tsi_core_block_buttons( array $buttons ): string {
	$inner = '';
	foreach ( $buttons as [ $label, $url, $class ] ) {
		$inner .= '<!-- wp:button {"className":"' . esc_attr( $class ) . "\"} -->\n<div class=\"wp-block-button " . esc_attr( $class ) . '"><a class="wp-block-button__link wp-element-button" href="' . esc_url( $url ) . '">' . esc_html( $label ) . "</a></div>\n<!-- /wp:button -->\n";
	}
	return "<!-- wp:buttons -->\n<div class=\"wp-block-buttons\">{$inner}</div>\n<!-- /wp:buttons -->\n";
}
/**
 * Columns block.
 *
 * @param list<string> $columns Inner blocks of each column.
 */
function tsi_core_block_columns( array $columns, string $class = '' ): string {
	$inner = '';
	foreach ( $columns as $column ) {
		$inner .= "<!-- wp:column -->\n<div class=\"wp-block-column\">{$column}</div>\n<!-- /wp:column -->\n";
	}
	$attrs = $class ? ' {"className":"' . esc_attr( $class ) . '"}' : '';
	$css   = trim( 'wp-block-columns ' . $class );
	return "<!-- wp:columns{$attrs} -->\n<div class=\"" . esc_attr( $css ) . "\">{$inner}</div>\n<!-- /wp:columns -->\n";
}

/**
 * Home page, section by section as on the React home page (src/routes/index.tsx), built from
 * ordinary blocks so every heading, paragraph and button stays editable. The unverified team
 * size is left out until the owner confirms it.
 */
function tsi_core_home_blocks(): string {
	$site     = tsi_core_site();
	$services = (string) get_post_type_archive_link( 'tsi_service' );
	$contact  = home_url( '/contact/' );
	$section  = static fn( string $eyebrow, string $title, string $intro = '' ): string => tsi_core_block_p( $eyebrow, 'tsi-eyebrow' ) . tsi_core_block_h( $title, 2, 'tsi-section__title' ) . ( $intro ? tsi_core_block_p( $intro, 'tsi-lede' ) : '' );

	$hero = tsi_core_block_p( 'THE STUDIO INFINITO', 'tsi-eyebrow' )
		. tsi_core_block_h( 'Spaces Beyond Ordinary.', 1, 'tsi-home-hero__title' )
		. tsi_core_block_p( 'Thoughtful design. Functional spaces. A more beautiful tomorrow.', 'tsi-home-hero__line' )
		. tsi_core_block_p( 'Every remarkable space begins with an idea. We bring thoughtful design, intelligent planning and practical execution together to create interiors that feel personal, purposeful and enduring.', 'tsi-home-hero__text' )
		. tsi_core_block_buttons(
			array(
				array( 'Explore Our Expertise', $services, 'tsi-btn tsi-btn--copper' ),
				array( 'Start Your Project', $contact, 'tsi-btn tsi-btn--light' ),
			)
		);

	$studio = tsi_core_block_columns(
		array(
			tsi_core_block_image( 'studio', 'tsi-home-image' )
			. tsi_core_block_p( 'Designed to be lived in.', 'tsi-home-quote' )
			. tsi_core_block_list( array( 'Thoughtful Design', 'Intelligent Planning', 'Practical Execution' ) ),
			$section( 'THE STUDIO', 'Design with Intention. Spaces with Meaning.' )
			. tsi_core_block_p( 'A space becomes extraordinary when it responds naturally to the people who use it.' )
			. tsi_core_block_p( 'At The Studio Infinito, we approach every project through the relationship between architecture, lifestyle, materials and everyday function.' )
			. tsi_core_block_p( 'Our work connects creative thinking with practical understanding, resulting in spaces designed not only to impress, but to be lived and worked in.' ),
		),
		'tsi-home-split'
	);

	$commitments = array();
	foreach (
		array(
			'Personalised Approach' => 'Every project begins with listening. We seek to understand how you use your space, what you value and what you hope to achieve.',
			'Thoughtful Decisions'  => 'We consider visual appeal alongside practical concerns such as maintenance, materials, circulation and daily comfort.',
			'Coordinated Execution' => 'Design information and execution requirements are approached together to support clarity throughout the project.',
		) as $title => $text
	) {
		$commitments[] = tsi_core_block_h( $title, 3 ) . tsi_core_block_p( $text );
	}

	return tsi_core_block_group( 'tsi-band tsi-band--dark tsi-home-hero', $hero )
		. tsi_core_block_group( 'tsi-band', $studio )
		. tsi_core_block_group(
			'tsi-band tsi-band--muted',
			$section( 'WHAT WE DO', 'Our Expertise', 'From personal residences to professional environments, we create interiors that balance aesthetic character with practical purpose.' )
			. tsi_core_block_shortcode( '[tsi_services featured="1"]' )
			. tsi_core_block_buttons( array( array( 'Explore All Services', $services, 'tsi-btn tsi-btn--outline' ) ) )
		)
		. tsi_core_block_shortcode( '[tsi_living_blueprint]' )
		. tsi_core_block_group(
			'tsi-band',
			$section( 'OUR WORK', 'Spaces with a Story to Tell.', 'Every project begins with a different ambition. Our approach starts with understanding it, then shaping a design response around it.' )
			. tsi_core_block_shortcode( '[tsi_projects limit="3"]' )
		)
		. tsi_core_block_group( 'tsi-band tsi-band--muted', $section( 'HOW WE WORK', 'From First Conversation to Finished Space.' ) . tsi_core_block_shortcode( '[tsi_process]' ) )
		. tsi_core_block_group(
			'tsi-band',
			$section( 'OUR STRENGTH', 'Thoughtful Design. Practical Understanding.', 'A beautiful interior requires more than a compelling concept. It requires people who understand dimensions, materials, site conditions and the details that translate drawings into finished spaces.' )
			. tsi_core_block_list( array( 'Space Planning', 'Material Understanding', 'Technical Coordination', 'Site Execution', 'Attention to Detail' ) )
		)
		. tsi_core_block_group( 'tsi-band tsi-band--muted', $section( 'OUR COMMITMENT', 'A More Considered Design Experience.' ) . tsi_core_block_columns( $commitments, 'tsi-home-commitments' ) )
		. tsi_core_block_group(
			'tsi-band',
			$section( 'IDEAS & PERSPECTIVES', 'The Design Journal', 'Practical guidance for creating spaces that feel considered, personal and enduring.' )
			. tsi_core_block_shortcode( '[tsi_journal limit="3"]' )
		)
		. tsi_core_block_group(
			'tsi-band tsi-band--dark tsi-home-cta',
			tsi_core_block_p( 'YOUR NEXT CHAPTER', 'tsi-eyebrow' )
			. tsi_core_block_h( "Let's Create Something Extraordinary Together.", 2, 'tsi-section__title' )
			. tsi_core_block_p( "Whether you're planning a new home, rethinking a workplace or developing a space for your business, we'd love to understand your vision." )
			. tsi_core_block_buttons(
				array(
					array( 'Discuss Your Project', $contact, 'tsi-btn tsi-btn--copper' ),
					array( 'Explore Our Services', $services, 'tsi-btn tsi-btn--light' ),
				)
			)
		)
		. tsi_core_block_group(
			'tsi-band',
			tsi_core_block_columns(
				array(
					$section( 'START A CONVERSATION', 'Tell Us About Your Space.' )
					. tsi_core_block_p( implode( ' ', (array) ( $site['addressLines'] ?? array() ) ) )
					. tsi_core_block_p( (string) ( $site['phoneDisplay'] ?? '' ) . ' · ' . (string) ( $site['serviceArea'] ?? '' ) ),
					tsi_core_block_shortcode( '[tsi_enquiry_form]' ),
				),
				'tsi-home-split'
			)
		);
}
/**
 * List block.
 *
 * @param list<string> $items Items.
 */
function tsi_core_block_list( array $items ): string {
	$lis = '';
	foreach ( $items as $item ) {
		$lis .= "<!-- wp:list-item -->\n<li>" . esc_html( (string) $item ) . "</li>\n<!-- /wp:list-item -->\n";
	}
	return "<!-- wp:list -->\n<ul class=\"wp-block-list\">{$lis}</ul>\n<!-- /wp:list -->\n";
}
function tsi_core_block_shortcode( string $shortcode ): string {
	return "<!-- wp:shortcode -->\n{$shortcode}\n<!-- /wp:shortcode -->\n";
}

/**
 * Inserts or updates one post by slug.
 *
 * @param array<string, mixed> $post  Post fields.
 * @param array<string, mixed> $meta  Meta to store.
 * @param array<string, int>   $count Running report.
 * @return int Post ID, or 0 when skipped or failed.
 */
function tsi_core_upsert( array $post, array $meta, bool $update, array &$count ): int {
	$existing = get_page_by_path( (string) $post['post_name'], OBJECT, (string) $post['post_type'] );
	if ( $existing && ! $update ) {
		++$count['skipped'];
		return 0;
	}
	$post['post_status'] = $existing ? $existing->post_status : 'publish';
	if ( $existing ) {
		$post['ID'] = $existing->ID;
	}
	$id = wp_insert_post( wp_slash( $post ), true );
	if ( is_wp_error( $id ) ) {
		return 0;
	}
	foreach ( $meta as $key => $value ) {
		update_post_meta( $id, $key, wp_slash( $value ) );
	}
	++$count[ $existing ? 'updated' : 'created' ];
	return (int) $id;
}

/**
 * Runs the import.
 *
 * @return array{created: int, updated: int, skipped: int}
 */
function tsi_core_run_import( bool $update, bool $front_page ): array {
	$content = tsi_core_content();
	$count   = array(
		'created' => 0,
		'updated' => 0,
		'skipped' => 0,
	);

	$group_of = array();
	foreach ( $content['serviceGroups'] ?? array() as $group ) {
		$term = term_exists( (string) $group['id'], 'tsi_service_group' );
		if ( ! $term ) {
			$term = wp_insert_term( (string) $group['label'], 'tsi_service_group', array( 'slug' => (string) $group['id'] ) );
		}
		$term_id = is_array( $term ) ? (int) $term['term_id'] : 0;
		foreach ( (array) $group['services'] as $slug ) {
			$group_of[ (string) $slug ] = $term_id;
		}
	}

	foreach ( $content['services'] ?? array() as $service ) {
		$body = '';
		foreach ( (array) $service['intro'] as $paragraph ) {
			$body .= tsi_core_block_p( (string) $paragraph );
		}
		$body .= tsi_core_block_h( __( 'What the service covers', 'tsi-studio-core' ) ) . tsi_core_block_list( (array) $service['scope'] );
		$body .= tsi_core_block_h( __( 'What we consider', 'tsi-studio-core' ) );
		foreach ( (array) $service['considerations'] as $item ) {
			$body .= tsi_core_block_h( (string) $item['title'], 3 ) . tsi_core_block_p( (string) $item['text'] );
		}
		$body .= tsi_core_block_shortcode( '[tsi_cta]' );

		$id = tsi_core_upsert(
			array(
				'post_type'    => 'tsi_service',
				'post_name'    => (string) $service['slug'],
				'post_title'   => (string) $service['title'],
				'post_excerpt' => (string) $service['summary'],
				'post_content' => $body,
				'menu_order'   => (int) $service['number'],
			),
			array(
				'_tsi_tagline'         => (string) $service['tagline'],
				'_tsi_seo_title'       => (string) $service['seoTitle'],
				'_tsi_seo_description' => (string) $service['seoDescription'],
				'_tsi_source_slug'     => (string) $service['slug'],
				'_tsi_featured'        => empty( $service['featured'] ) ? '0' : '1',
			),
			$update,
			$count
		);
		if ( $id && ! empty( $group_of[ $service['slug'] ] ) ) {
			wp_set_object_terms( $id, array( $group_of[ $service['slug'] ] ), 'tsi_service_group' );
		}
	}

	foreach ( $content['projects'] ?? array() as $project ) {
		tsi_core_upsert(
			array(
				'post_type'    => 'tsi_project',
				'post_name'    => (string) $project['slug'],
				'post_title'   => (string) $project['name'],
				'post_excerpt' => (string) $project['focus'],
				'post_content' => tsi_core_block_p( (string) $project['focus'] ),
			),
			array(
				'_tsi_source_slug' => (string) $project['slug'],
				'_tsi_conceptual'  => ! empty( $project['conceptual'] ),
				'_tsi_categories'  => implode( ', ', (array) $project['categories'] ),
			),
			$update,
			$count
		);
	}

	foreach ( $content['articles'] ?? array() as $article ) {
		$body = '';
		foreach ( (array) $article['sections'] as $section ) {
			$body .= tsi_core_block_h( (string) $section['heading'] );
			foreach ( (array) $section['paragraphs'] as $paragraph ) {
				$body .= tsi_core_block_p( (string) $paragraph );
			}
		}
		tsi_core_upsert(
			array(
				'post_type'    => 'tsi_journal',
				'post_name'    => (string) $article['slug'],
				'post_title'   => (string) $article['title'],
				'post_excerpt' => (string) $article['description'],
				'post_content' => $body,
			),
			array(
				'_tsi_source_slug'     => (string) $article['slug'],
				'_tsi_seo_description' => (string) $article['description'],
				'_tsi_category'        => (string) $article['category'],
			),
			$update,
			$count
		);
	}

	// Featured images first, so the page blocks below can include the same Media Library images.
	tsi_core_assign_featured_images( $content );

	$pages = array(
		'home'    => array( __( 'Home', 'tsi-studio-core' ), tsi_core_home_blocks() ),
		'process' => array(
			__( 'Process', 'tsi-studio-core' ),
			tsi_core_block_p( __( 'From the first conversation to handover, each stage is defined before the next one begins.', 'tsi-studio-core' ) )
			. tsi_core_block_shortcode( '[tsi_process]' )
			. tsi_core_block_shortcode( '[tsi_cta]' ),
		),
		'contact' => array( __( 'Contact', 'tsi-studio-core' ), tsi_core_page_contact(), 'Visit, call or WhatsApp The Studio Infinito in Ulhasnagar, or send your project details through the enquiry form.' ),
		'studio'  => array( __( 'Studio', 'tsi-studio-core' ), tsi_core_page_studio(), 'The Studio Infinito by Sunny Sobhani: an independent interior design and execution practice in Ulhasnagar, serving Mumbai, Thane and Navi Mumbai.' ),
		'faq'     => array( __( 'Frequently Asked Questions', 'tsi-studio-core' ), tsi_core_page_faq(), 'Service area, the spaces we design, how a project works, how fees are agreed and what happens when you send an enquiry.' ),
		'privacy' => array( __( 'Privacy Policy', 'tsi-studio-core' ), tsi_core_page_privacy(), 'How The Studio Infinito handles personal data from enquiries and the website, and your rights under the DPDP Act, 2023.' ),
		'terms'   => array( __( 'Terms of Use', 'tsi-studio-core' ), tsi_core_page_terms(), 'Terms governing the use of the website of The Studio Infinito.' ),
	);
	$home_id = 0;
	foreach ( $pages as $slug => $page ) {
		$id = tsi_core_upsert(
			array(
				'post_type'    => 'page',
				'post_name'    => $slug,
				'post_title'   => $page[0],
				'post_content' => $page[1],
			),
			isset( $page[2] ) ? array( '_tsi_seo_description' => $page[2] ) : array(),
			$update,
			$count
		);
		$existing = get_page_by_path( $slug, OBJECT, 'page' );
		$page_id  = $id ? $id : ( $existing ? $existing->ID : 0 );
		if ( 'home' === $slug ) {
			$home_id = $page_id;
		}
		// The footer and the enquiry form's consent link use WordPress's privacy page setting.
		if ( 'privacy' === $slug && $page_id ) {
			update_option( 'wp_page_for_privacy_policy', $page_id );
		}
	}
	if ( $front_page && $home_id ) {
		update_option( 'show_on_front', 'page' );
		update_option( 'page_on_front', $home_id );
	}

	flush_rewrite_rules();
	return $count;
}

/*
 * First import after activation. Runs once, on the first request after the post types are
 * registered; existing posts are skipped, and the Home page becomes the front page only when
 * the site still shows its blog there (a fresh install), never over an owner's choice.
 */
add_action(
	'init',
	static function () {
		if ( '1' !== get_option( 'tsi_core_pending_import' ) || ! add_option( 'tsi_core_import_lock', time(), '', false ) ) {
			return; // add_option fails when another request already holds the lock (option_name is unique).
		}
		delete_option( 'tsi_core_pending_import' );
		tsi_core_run_import( false, 'posts' === get_option( 'show_on_front' ) );
		delete_option( 'tsi_core_import_lock' );
	},
	99
);
