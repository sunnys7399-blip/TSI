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
function tsi_core_block_p( string $text ): string {
	return "<!-- wp:paragraph -->\n<p>" . esc_html( $text ) . "</p>\n<!-- /wp:paragraph -->\n";
}
function tsi_core_block_h( string $text, int $level = 2 ): string {
	$attrs = 2 === $level ? '' : ' {"level":' . $level . '}';
	return "<!-- wp:heading{$attrs} -->\n<h{$level} class=\"wp-block-heading\">" . esc_html( $text ) . "</h{$level}>\n<!-- /wp:heading -->\n";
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

	$site  = tsi_core_site();
	$pages = array(
		'home'    => array(
			__( 'Home', 'tsi-studio-core' ),
			tsi_core_block_h( __( 'Spaces Beyond Ordinary.', 'tsi-studio-core' ), 1 )
			. tsi_core_block_p( (string) ( $site['tagline'] ?? '' ) )
			. tsi_core_block_shortcode( '[tsi_cta]' )
			. tsi_core_block_h( __( 'Our expertise', 'tsi-studio-core' ) )
			. tsi_core_block_shortcode( '[tsi_services featured="1"]' )
			. tsi_core_block_shortcode( '[tsi_living_blueprint]' )
			. tsi_core_block_h( __( 'How we work', 'tsi-studio-core' ) )
			. tsi_core_block_shortcode( '[tsi_process]' )
			. tsi_core_block_h( __( 'Start a conversation', 'tsi-studio-core' ) )
			. tsi_core_block_shortcode( '[tsi_enquiry_form]' ),
		),
		'process' => array(
			__( 'Process', 'tsi-studio-core' ),
			tsi_core_block_p( __( 'From the first conversation to handover, each stage is defined before the next one begins.', 'tsi-studio-core' ) )
			. tsi_core_block_shortcode( '[tsi_process]' )
			. tsi_core_block_shortcode( '[tsi_cta]' ),
		),
		'contact' => array(
			__( 'Contact', 'tsi-studio-core' ),
			tsi_core_block_p( __( 'Tell us about your space. The form prepares your enquiry in WhatsApp; you choose when to send it.', 'tsi-studio-core' ) )
			. tsi_core_block_shortcode( '[tsi_enquiry_form]' ),
		),
	);
	$home_id = 0;
	foreach ( $pages as $slug => [ $title, $body ] ) {
		$id = tsi_core_upsert(
			array(
				'post_type'    => 'page',
				'post_name'    => $slug,
				'post_title'   => $title,
				'post_content' => $body,
			),
			array(),
			$update,
			$count
		);
		if ( 'home' === $slug ) {
			$existing = get_page_by_path( 'home', OBJECT, 'page' );
			$home_id  = $id ? $id : ( $existing ? $existing->ID : 0 );
		}
	}
	if ( $front_page && $home_id ) {
		update_option( 'show_on_front', 'page' );
		update_option( 'page_on_front', $home_id );
	}

	flush_rewrite_rules();
	return $count;
}
