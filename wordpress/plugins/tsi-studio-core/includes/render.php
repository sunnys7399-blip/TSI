<?php
/**
 * Shared renderers used by shortcodes, Elementor widgets and the plugin templates, so the
 * same section looks identical wherever the owner places it.
 *
 * @package TSI_Studio_Core
 */

defined( 'ABSPATH' ) || exit;

/**
 * Service cards, optionally limited to a group or to featured services.
 *
 * @param array{group?: string, featured?: bool|string, limit?: int|string, exclude?: int} $args Options.
 */
function tsi_core_render_services( array $args = array() ): string {
	$query_args = array(
		'post_type'      => 'tsi_service',
		'posts_per_page' => max( 1, min( 60, (int) ( $args['limit'] ?? 60 ) ) ),
		'orderby'        => array(
			'menu_order' => 'ASC',
			'title'      => 'ASC',
		),
		'no_found_rows'  => true,
	);
	if ( ! empty( $args['group'] ) ) {
		$query_args['tax_query'] = array( // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_tax_query -- small, cached query.
			array(
				'taxonomy' => 'tsi_service_group',
				'field'    => 'slug',
				'terms'    => sanitize_title( (string) $args['group'] ),
			),
		);
	}
	if ( ! empty( $args['featured'] ) && 'false' !== $args['featured'] ) {
		$query_args['meta_key']   = '_tsi_featured'; // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_key
		$query_args['meta_value'] = '1'; // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_value
	}
	if ( ! empty( $args['exclude'] ) ) {
		$query_args['post__not_in'] = array( (int) $args['exclude'] );
	}

	$query = new WP_Query( $query_args );
	if ( ! $query->have_posts() ) {
		return '';
	}
	ob_start();
	echo '<div class="tsi-cards">';
	while ( $query->have_posts() ) {
		$query->the_post();
		$tagline = (string) get_post_meta( get_the_ID(), '_tsi_tagline', true );
		printf(
			'<a class="tsi-card" href="%1$s">%7$s<span class="tsi-card__number">%2$s</span><h3 class="tsi-card__title">%3$s</h3>%4$s<p class="tsi-card__text">%5$s</p><span class="tsi-card__more" aria-hidden="true">%6$s →</span></a>',
			esc_url( get_permalink() ),
			esc_html( str_pad( (string) get_post_field( 'menu_order' ), 2, '0', STR_PAD_LEFT ) ),
			esc_html( get_the_title() ),
			$tagline ? '<p class="tsi-card__tagline">' . esc_html( $tagline ) . '</p>' : '',
			esc_html( get_the_excerpt() ),
			esc_html__( 'Explore', 'tsi-studio-core' ),
			// Images only for the short featured set; the full directory would repeat the same eight photos.
			! empty( $args['featured'] ) && has_post_thumbnail() ? get_the_post_thumbnail( null, 'medium_large', array( 'class' => 'tsi-card__image' ) ) : ''
		);
	}
	echo '</div>';
	wp_reset_postdata();
	return (string) ob_get_clean();
}

/** The studio's process, from the content export. */
function tsi_core_render_process(): string {
	$stages = tsi_core_content()['process'] ?? array();
	if ( ! is_array( $stages ) || ! $stages ) {
		return '';
	}
	ob_start();
	echo '<ol class="tsi-process">';
	foreach ( $stages as $stage ) {
		printf(
			'<li class="tsi-process__stage"><span class="tsi-process__number">%1$s</span><h3>%2$s</h3><p>%3$s</p>',
			esc_html( (string) ( $stage['number'] ?? '' ) ),
			esc_html( (string) ( $stage['title'] ?? '' ) ),
			esc_html( (string) ( $stage['summary'] ?? '' ) )
		);
		if ( ! empty( $stage['details'] ) && is_array( $stage['details'] ) ) {
			echo '<ul>';
			foreach ( $stage['details'] as $detail ) {
				echo '<li>' . esc_html( (string) $detail ) . '</li>';
			}
			echo '</ul>';
		}
		echo '</li>';
	}
	echo '</ol>';
	return (string) ob_get_clean();
}

/**
 * WhatsApp and phone call-to-action. Opens WhatsApp only when the visitor clicks.
 *
 * @param array{label?: string, message?: string} $args Options.
 */
function tsi_core_render_cta( array $args = array() ): string {
	$message = (string) ( $args['message'] ?? __( "Hello The Studio Infinito, I'd like to discuss a project.", 'tsi-studio-core' ) );
	$url     = 'https://wa.me/' . tsi_core_whatsapp_number() . '?text=' . rawurlencode( $message );
	$site    = tsi_core_site();
	return sprintf(
		'<div class="tsi-cta"><a class="tsi-button tsi-button--copper" href="%1$s" target="_blank" rel="noopener noreferrer">%2$s</a><a class="tsi-button tsi-button--outline" href="%3$s">%4$s</a></div>',
		esc_url( $url ),
		esc_html( (string) ( $args['label'] ?? __( 'Discuss your project on WhatsApp', 'tsi-studio-core' ) ) ),
		esc_url( (string) ( $site['phoneHref'] ?? '' ), array( 'tel' ) ),
		esc_html( (string) ( $site['phoneDisplay'] ?? '' ) )
	);
}

/** Notice shown on every design study: imagery and projects are conceptual. */
function tsi_core_render_conceptual_notice(): string {
	return '<p class="tsi-notice">' . esc_html__( 'Design concept: an illustration of the studio’s approach, not a photograph of a completed client project.', 'tsi-studio-core' ) . '</p>';
}

/**
 * Latest design studies or journal articles as cards. Design studies carry the conceptual notice.
 *
 * @param string $type  tsi_project or tsi_journal.
 * @param int    $limit Maximum cards.
 */
function tsi_core_render_posts( string $type, int $limit ): string {
	$posts = get_posts(
		array(
			'post_type'      => $type,
			'posts_per_page' => max( 1, min( 12, $limit ) ),
		)
	);
	if ( ! $posts ) {
		return '';
	}
	$meta = 'tsi_project' === $type ? '_tsi_categories' : '_tsi_category';
	$html = '<div class="tsi-cards">';
	foreach ( $posts as $post ) {
		$html .= sprintf(
			'<a class="tsi-card" href="%1$s">%2$s<span class="tsi-card__number">%3$s</span><h3 class="tsi-card__title">%4$s</h3><p class="tsi-card__text">%5$s</p><span class="tsi-card__more" aria-hidden="true">%6$s →</span></a>',
			esc_url( (string) get_permalink( $post ) ),
			has_post_thumbnail( $post ) ? get_the_post_thumbnail( $post, 'medium_large', array( 'class' => 'tsi-card__image' ) ) : '',
			esc_html( (string) get_post_meta( $post->ID, $meta, true ) ),
			esc_html( get_the_title( $post ) ),
			esc_html( get_the_excerpt( $post ) ),
			esc_html__( 'Read', 'tsi-studio-core' )
		);
	}
	$html .= '</div>';
	return 'tsi_project' === $type ? $html . tsi_core_render_conceptual_notice() : $html;
}

/** Expertise directory: one column per service group, every service as a plain link. */
function tsi_core_render_service_index(): string {
	$terms = get_terms(
		array(
			'taxonomy'   => 'tsi_service_group',
			'hide_empty' => true,
			'orderby'    => 'term_id',
		)
	);
	if ( is_wp_error( $terms ) || ! $terms ) {
		return '';
	}
	$html = '<div class="tsi-index">';
	foreach ( $terms as $term ) {
		$posts = get_posts(
			array(
				'post_type'      => 'tsi_service',
				'posts_per_page' => 60,
				'orderby'        => array(
					'menu_order' => 'ASC',
					'title'      => 'ASC',
				),
				'tax_query'      => array( // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_tax_query -- four small, cached queries.
					array(
						'taxonomy' => 'tsi_service_group',
						'terms'    => $term->term_id,
					),
				),
			)
		);
		$items = '';
		foreach ( $posts as $post ) {
			$items .= '<li><a href="' . esc_url( get_permalink( $post ) ) . '">' . esc_html( get_the_title( $post ) ) . '</a></li>';
		}
		$html .= '<section class="tsi-index__group"><h3 class="tsi-index__title"><a href="' . esc_url( (string) get_term_link( $term ) ) . '">' . esc_html( $term->name ) . '</a> <span class="tsi-index__count">' . (int) $term->count . '</span></h3><ul>' . $items . '</ul></section>';
	}
	return $html . '</div>';
}

add_action(
	'init',
	static function () {
		add_shortcode( 'tsi_projects', static fn( $atts ) => tsi_core_render_posts( 'tsi_project', (int) shortcode_atts( array( 'limit' => 6 ), (array) $atts, 'tsi_projects' )['limit'] ) );
		add_shortcode( 'tsi_journal', static fn( $atts ) => tsi_core_render_posts( 'tsi_journal', (int) shortcode_atts( array( 'limit' => 3 ), (array) $atts, 'tsi_journal' )['limit'] ) );
		add_shortcode( 'tsi_services', static fn( $atts ) => tsi_core_render_services( shortcode_atts( array( 'group' => '', 'featured' => '', 'limit' => 60 ), (array) $atts, 'tsi_services' ) ) );
		add_shortcode( 'tsi_process', static fn() => tsi_core_render_process() );
		add_shortcode( 'tsi_service_index', static fn() => tsi_core_render_service_index() );
		add_shortcode( 'tsi_cta', static fn( $atts ) => tsi_core_render_cta( shortcode_atts( array( 'label' => __( 'Discuss your project on WhatsApp', 'tsi-studio-core' ) ), (array) $atts, 'tsi_cta' ) ) );
	}
);
