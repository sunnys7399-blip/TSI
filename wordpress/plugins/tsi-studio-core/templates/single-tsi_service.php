<?php
/**
 * Single service. Override in a theme at tsi-studio-core/single-tsi_service.php.
 *
 * @package TSI_Studio_Core
 */

defined( 'ABSPATH' ) || exit;
get_header();
while ( have_posts() ) :
	the_post();
	$tsi_terms   = get_the_terms( get_the_ID(), 'tsi_service_group' );
	$tsi_tagline = (string) get_post_meta( get_the_ID(), '_tsi_tagline', true );
	?>
	<main id="content" class="tsi-page tsi-service">
		<header class="tsi-hero tsi-container">
			<?php echo tsi_core_render_breadcrumbs(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped in renderer. ?>
			<p class="tsi-eyebrow">
				<?php
				/* translators: %s: service number */
				printf( esc_html__( 'Our expertise · %s', 'tsi-studio-core' ), esc_html( str_pad( (string) get_post_field( 'menu_order' ), 2, '0', STR_PAD_LEFT ) ) );
				?>
			</p>
			<h1 class="tsi-title"><?php the_title(); ?></h1>
			<?php if ( $tsi_tagline ) : ?>
				<p class="tsi-tagline"><?php echo esc_html( $tsi_tagline ); ?></p>
			<?php endif; ?>
			<p class="tsi-lede"><?php echo esc_html( get_the_excerpt() ); ?></p>
		</header>
		<?php if ( has_post_thumbnail() ) : ?>
			<figure class="tsi-container tsi-figure"><?php the_post_thumbnail( 'large' ); ?><figcaption><?php esc_html_e( 'Design concept', 'tsi-studio-core' ); ?></figcaption></figure>
		<?php endif; ?>
		<div class="tsi-container tsi-prose"><?php the_content(); ?></div>
		<?php
		if ( is_array( $tsi_terms ) && $tsi_terms ) {
			$tsi_related = tsi_core_render_services(
				array(
					'group'   => $tsi_terms[0]->slug,
					'limit'   => 4,
					'exclude' => get_the_ID(),
				)
			);
			if ( $tsi_related ) {
				echo '<section class="tsi-container tsi-section"><h2 class="tsi-section__title">' . esc_html__( 'Related services', 'tsi-studio-core' ) . '</h2>' . $tsi_related . '</section>'; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped in renderer.
			}
		}
		?>
	</main>
	<?php
endwhile;
get_footer();
