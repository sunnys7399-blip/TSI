<?php
/**
 * Services directory, grouped as on the React site. Also used for a single group's archive.
 *
 * @package TSI_Studio_Core
 */

defined( 'ABSPATH' ) || exit;
get_header();
$tsi_current = is_tax( 'tsi_service_group' ) ? get_queried_object() : null;
$tsi_groups  = $tsi_current instanceof WP_Term ? array( $tsi_current ) : get_terms(
	array(
		'taxonomy'   => 'tsi_service_group',
		'hide_empty' => true,
		'orderby'    => 'term_id',
	)
);
?>
<main id="content" class="tsi-page">
	<header class="tsi-hero tsi-container">
		<?php echo tsi_core_render_breadcrumbs(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped in renderer. ?>
		<p class="tsi-eyebrow"><?php esc_html_e( 'Our expertise', 'tsi-studio-core' ); ?></p>
		<h1 class="tsi-title"><?php echo esc_html( $tsi_current instanceof WP_Term ? $tsi_current->name : __( 'Services', 'tsi-studio-core' ) ); ?></h1>
		<?php $tsi_intro = $tsi_current instanceof WP_Term ? wp_strip_all_tags( term_description( $tsi_current ) ) : ''; ?>
		<p class="tsi-lede"><?php echo esc_html( $tsi_intro ? $tsi_intro : __( 'Interior design, space planning and execution for homes, workplaces, retail and hospitality, each planned around how the space will be used.', 'tsi-studio-core' ) ); ?></p>
	</header>
	<?php foreach ( is_array( $tsi_groups ) ? $tsi_groups : array() as $tsi_group ) : ?>
		<section class="tsi-container tsi-section">
			<h2 class="tsi-section__title"><?php echo esc_html( $tsi_group->name ); ?></h2>
			<?php echo tsi_core_render_services( array( 'group' => $tsi_group->slug ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped in renderer. ?>
		</section>
	<?php endforeach; ?>
	<section class="tsi-container tsi-section"><?php echo tsi_core_render_cta(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped in renderer. ?></section>
</main>
<?php
get_footer();
