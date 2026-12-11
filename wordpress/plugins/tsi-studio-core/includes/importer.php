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
 * @param string $key    Image key from the content export (hero, residential, …).
 * @param bool   $import False on front-end and REST reads: look up only, never write.
 */
function tsi_core_image_id( string $key, bool $import = true ): int {
	$meta = tsi_core_content()['images'][ $key ] ?? null;
	if ( ! is_array( $meta ) ) {
		return 0;
	}
	$ids = (array) get_option( 'tsi_core_image_ids', array() );
	if ( ! empty( $ids[ $key ] ) && 'attachment' === get_post_type( (int) $ids[ $key ] ) ) {
		return (int) $ids[ $key ];
	}
	if ( ! $import ) {
		return 0;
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
 * Home page: the five chapters of the Infinity Atelier, built from ordinary blocks so every
 * heading, paragraph and button stays editable. Chapters I–III scroll over one shared 3D
 * scene ([tsi_scene]); the hotspot notes (.tsi-hotspot) and the material controls drive it.
 * Groups with tsi-is-dark keep the header transparent over them.
 */
function tsi_core_home_blocks(): string {
	$services  = (string) get_post_type_archive_link( 'tsi_service' );
	$projects  = (string) get_post_type_archive_link( 'tsi_project' );
	$contact   = home_url( '/contact/' );
	$materials = get_page_by_path( 'material-and-finish-selection', OBJECT, 'tsi_service' );
	$materials = $materials ? (string) get_permalink( $materials ) : $services;
	$numeral   = static fn( string $text ): string => tsi_core_block_p( $text, 'tsi-chapter__numeral' );

	$arrival = tsi_core_block_group(
		'tsi-chapter tsi-chapter--arrival',
		tsi_core_block_p( 'THE STUDIO INFINITO · MUMBAI REGION', 'tsi-eyebrow' )
		. tsi_core_block_h( 'The art of living, considered.', 1, 'tsi-hero__title' )
		. tsi_core_block_p( 'Interiors imagined with feeling. Planned with precision. Brought to life through thoughtful execution.', 'tsi-hero__sub' )
		. tsi_core_block_p( "A room is more than its finishes. It's how sunlight reaches the table, how people move between spaces, and how every material feels after years of use. We bring those questions into the design conversation from the beginning.", 'tsi-chapter__text' )
		. tsi_core_block_buttons(
			array(
				array( 'Explore Our Spaces', $services, 'tsi-btn tsi-btn--brass' ),
				array( 'Discuss Your Project', $contact, 'tsi-btn tsi-btn--ghost' ),
			)
		)
	);
	$gallery = tsi_core_block_group(
		'tsi-chapter tsi-chapter--gallery',
		$numeral( 'II · The Living Gallery' )
		. tsi_core_block_h( 'Every detail carries an intention.', 2, 'tsi-chapter__title' )
		. tsi_core_block_p( 'Follow the journey from open proportions and daylight to furniture, surfaces and the moments between. As each layer enters the scene, its purpose becomes visible: room to breathe, a place to gather, a material chosen to be lived with.', 'tsi-chapter__text' )
		. tsi_core_block_group( 'tsi-hotspot', tsi_core_block_h( '01 · Seating', 3, 'tsi-hotspot__title' ) . tsi_core_block_p( 'A soft silhouette can be beautiful, but comfort begins with scale, seat depth and generous movement around it.' ) )
		. tsi_core_block_group( 'tsi-hotspot', tsi_core_block_h( '02 · Stone', 3, 'tsi-hotspot__title' ) . tsi_core_block_p( 'The finish must speak to the use of a space: porosity, maintenance, tactile comfort and the light it holds.' ) )
		. tsi_core_block_buttons( array( array( 'Discover Our Approach', home_url( '/process/' ), 'tsi-btn tsi-btn--ghost' ) ) )
	);
	$atelier = tsi_core_block_group(
		'tsi-chapter tsi-chapter--atelier',
		$numeral( 'III · The Bespoke Atelier' )
		. tsi_core_block_h( 'Choose how a space should feel.', 2, 'tsi-chapter__title' )
		. tsi_core_block_p( "Stone, timber, metal and textile create a room's quiet language. Explore three material directions and see how the mood changes when surface, reflection and light respond together. These are conceptual palettes, not claims about sourcing or availability.", 'tsi-chapter__text' )
		. tsi_core_block_shortcode( '[tsi_material_suites]' )
		. tsi_core_block_buttons( array( array( 'Explore Material & Finish Selection', $materials, 'tsi-btn tsi-btn--ghost' ) ) )
	);

	$steps = array();
	foreach (
		array(
			'Understand' => 'Project purpose, users, goals, site and investment range.',
			'Plan'       => 'Circulation, zoning, dimensions and functional alternatives.',
			'Envision'   => 'Materials, light, furniture and 3D visualisation appropriate to scope.',
			'Coordinate' => 'Approved drawings, schedules, procurement responsibilities and execution.',
			'Review'     => 'Site details, snagging where agreed, handover and care notes.',
		) as $title => $text
	) {
		$steps[] = tsi_core_block_h( $title, 3, 'tsi-step__title' ) . tsi_core_block_p( $text );
	}

	return tsi_core_block_group( 'tsi-gallery tsi-is-dark', tsi_core_block_shortcode( '[tsi_scene slug="home" poster="hero" label="A design concept: a double-height stone foyer opening into a plum salon"]' ) . $arrival . $gallery . $atelier )
		. tsi_core_block_group(
			'tsi-band tsi-expertise',
			tsi_core_block_p( 'Expertise', 'tsi-eyebrow' )
			. tsi_core_block_h( 'Many kinds of spaces. One considered approach.', 2, 'tsi-section__title' )
			. tsi_core_block_p( 'A home asks for intimacy; an office for clarity; a shop for movement; a restaurant for atmosphere. Our services cover the decisions that make each environment work—from spatial strategy and furniture selection to technical drawings and execution coordination.', 'tsi-lede' )
			. tsi_core_block_shortcode( '[tsi_service_index]' )
			. tsi_core_block_buttons( array( array( 'View All 42 Services', $services, 'tsi-btn tsi-btn--outline' ) ) )
		)
		. tsi_core_block_group(
			'tsi-band tsi-commissions',
			$numeral( 'IV · Curated Commissions' )
			. tsi_core_block_h( 'Spaces with stories worth telling.', 2, 'tsi-section__title' )
			. tsi_core_block_p( 'Every project should explain what needed to change, what shaped the solution and how the final decisions came together. As we curate verified client work, our conceptual studies demonstrate the questions and choices behind our design approach.', 'tsi-lede' )
			. tsi_core_block_p( 'Conceptual study · not a completed client project', 'tsi-trust-label' )
			. tsi_core_block_shortcode( '[tsi_projects limit="3"]' )
			. tsi_core_block_buttons( array( array( 'Explore the Gallery', $projects, 'tsi-btn tsi-btn--outline' ) ) )
		)
		. tsi_core_block_group(
			'tsi-band tsi-band--muted tsi-process-band',
			tsi_core_block_p( 'Process', 'tsi-eyebrow' )
			. tsi_core_block_h( 'From first conversation to final detail.', 2, 'tsi-section__title' )
			. tsi_core_block_columns( $steps, 'tsi-steps' )
		)
		. tsi_core_block_group(
			'tsi-band tsi-commission tsi-is-dark',
			$numeral( 'V · Private Commission' )
			. tsi_core_block_h( "Let's give your space a different beginning.", 2, 'tsi-section__title' )
			. tsi_core_block_p( "Share your idea, the location and what you want your space to do. Whether you're planning a family home, workplace or hospitality environment, we'll use the conversation to identify the most useful next step.", 'tsi-lede' )
			. tsi_core_block_buttons( array( array( 'Begin a Private Enquiry', $contact, 'tsi-btn tsi-btn--brass' ) ) )
			. tsi_core_block_p( "Tell us what you're imagining. We'll review the details and guide the next conversation.", 'tsi-commission__note' )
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
 * List of links (related pages). Site-relative URLs resolve against home_url().
 *
 * @param list<array{label: string, url: string}> $links Links.
 */
function tsi_core_block_links( array $links ): string {
	$lis = '';
	foreach ( $links as $link ) {
		$lis .= "<!-- wp:list-item -->\n<li><a href=\"" . esc_url( home_url( (string) $link['url'] ) ) . '">' . esc_html( (string) $link['label'] ) . "</a></li>\n<!-- /wp:list-item -->\n";
	}
	return "<!-- wp:list -->\n<ul class=\"wp-block-list\">{$lis}</ul>\n<!-- /wp:list -->\n";
}

/**
 * Body of a V8 service page: problem, approach, scope, considerations, the 3D module,
 * deliverables, safeguards, FAQs, related links and the enquiry call to action. The page
 * headline and hero copy come from the title, tagline and excerpt in the template.
 *
 * @param array<string, mixed> $page One entry of content.json v8Services.
 */
function tsi_core_v8_service_blocks( array $page ): string {
	$body = tsi_core_block_h( __( 'The challenge behind the brief', 'tsi-studio-core' ) );
	foreach ( (array) $page['challenge'] as $paragraph ) {
		$body .= tsi_core_block_p( (string) $paragraph );
	}
	$body .= tsi_core_block_h( __( 'Our approach', 'tsi-studio-core' ) );
	foreach ( (array) $page['approach'] as $paragraph ) {
		$body .= tsi_core_block_p( (string) $paragraph );
	}
	$body .= tsi_core_block_h( __( 'What the scope can include', 'tsi-studio-core' ) ) . tsi_core_block_list( (array) $page['scope'] );
	$body .= tsi_core_block_h( __( 'The details that shape the outcome', 'tsi-studio-core' ) );
	foreach ( (array) $page['considerations'] as $item ) {
		$body .= tsi_core_block_h( (string) $item['title'], 3 ) . tsi_core_block_p( (string) $item['text'] );
	}
	$body .= tsi_core_block_shortcode( '[tsi_service_scene]' );
	$body .= tsi_core_block_h( __( 'Typical handoff materials', 'tsi-studio-core' ) ) . tsi_core_block_list( (array) $page['deliverables'] );
	$body .= tsi_core_block_h( __( 'Design and execution safeguards', 'tsi-studio-core' ) ) . tsi_core_block_list( (array) $page['safeguards'] );
	$body .= tsi_core_block_h( __( 'Questions clients ask', 'tsi-studio-core' ) );
	foreach ( (array) $page['faqs'] as $faq ) {
		$body .= tsi_core_block_h( (string) $faq['question'], 3 ) . tsi_core_block_p( (string) $faq['answer'] );
	}
	$body .= tsi_core_block_h( __( 'Related services and next steps', 'tsi-studio-core' ) ) . tsi_core_block_links( (array) $page['related'] );
	$body .= tsi_core_block_buttons( array( array( (string) $page['cta']['label'], home_url( (string) $page['cta']['url'] ), 'tsi-btn--brass' ) ) );
	return $body . tsi_core_block_shortcode( '[tsi_cta]' );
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
 * Imports the service groups and services (V8 page bodies where the pack has them).
 *
 * @param array<string, mixed> $content content.json.
 * @param array<string, int>   $count   Running report.
 */
function tsi_core_import_services( array $content, bool $update, array &$count ): void {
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

	$v8 = array_column( (array) ( $content['v8Services'] ?? array() ), null, 'slug' );
	foreach ( $content['services'] ?? array() as $service ) {
		$page = $v8[ $service['slug'] ] ?? null;
		$body = $page ? tsi_core_v8_service_blocks( $page ) : '';
		if ( ! $page ) {
			foreach ( (array) $service['intro'] as $paragraph ) {
				$body .= tsi_core_block_p( (string) $paragraph );
			}
			$body .= tsi_core_block_h( __( 'What the service covers', 'tsi-studio-core' ) ) . tsi_core_block_list( (array) $service['scope'] );
			$body .= tsi_core_block_h( __( 'What we consider', 'tsi-studio-core' ) );
			foreach ( (array) $service['considerations'] as $item ) {
				$body .= tsi_core_block_h( (string) $item['title'], 3 ) . tsi_core_block_p( (string) $item['text'] );
			}
			$body .= tsi_core_block_shortcode( '[tsi_cta]' );
		}

		$id = tsi_core_upsert(
			array(
				'post_type'    => 'tsi_service',
				'post_name'    => (string) $service['slug'],
				'post_title'   => (string) $service['title'],
				'post_excerpt' => (string) ( $page['heroText'] ?? $service['summary'] ),
				'post_content' => $body,
				'menu_order'   => (int) $service['number'],
			),
			array(
				'_tsi_tagline'           => (string) ( $page['hero'] ?? $service['tagline'] ),
				'_tsi_seo_title'         => (string) ( $page['seoTitle'] ?? $service['seoTitle'] ),
				'_tsi_seo_description'   => (string) ( $page['seoDescription'] ?? $service['seoDescription'] ),
				'_tsi_source_slug'       => (string) $service['slug'],
				'_tsi_featured'          => empty( $service['featured'] ) ? '0' : '1',
				// V8 pages stay out of search until the owner reviews each one (index_state in the pack).
				'_tsi_index_state'       => (string) ( $page['indexState'] ?? 'noindex' ),
				'_tsi_scene_family'      => (string) ( $page['scene']['family'] ?? '' ),
				'_tsi_scene_title'       => (string) ( $page['scene']['title'] ?? '' ),
				'_tsi_scene_interaction' => (string) ( $page['scene']['interaction'] ?? '' ),
				'_tsi_scene_label'       => (string) ( $page['scene']['label'] ?? '' ),
				'_tsi_scene_poster'      => (string) ( $page['scene']['poster'] ?? '' ),
			),
			$update,
			$count
		);
		if ( $id && ! empty( $group_of[ $service['slug'] ] ) ) {
			wp_set_object_terms( $id, array( $group_of[ $service['slug'] ] ), 'tsi_service_group' );
		}
	}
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

	tsi_core_import_services( $content, $update, $count );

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
			. tsi_core_block_shortcode( '[tsi_living_blueprint]' )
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
