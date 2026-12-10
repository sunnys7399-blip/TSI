<?php
/**
 * Elementor (Free) widgets: Services, Living Blueprint, Process, Enquiry form and WhatsApp CTA.
 *
 * Each widget wraps the same renderer as its shortcode, so pages built in Elementor and in
 * the block editor look the same. Loaded only when Elementor is active.
 *
 * @package TSI_Studio_Core
 */

defined( 'ABSPATH' ) || exit;

add_action(
	'elementor/elements/categories_registered',
	static function ( $manager ) {
		$manager->add_category(
			'tsi-studio',
			array(
				'title' => __( 'The Studio Infinito', 'tsi-studio-core' ),
				'icon'  => 'eicon-apps',
			)
		);
	}
);

add_action(
	'elementor/widgets/register',
	static function ( $widgets_manager ) {
		require_once TSI_CORE_DIR . 'includes/elementor-widgets.php';
		foreach ( array( 'TSI_Widget_Services', 'TSI_Widget_Blueprint', 'TSI_Widget_Process', 'TSI_Widget_Enquiry', 'TSI_Widget_CTA' ) as $class ) {
			$widgets_manager->register( new $class() );
		}
	}
);
