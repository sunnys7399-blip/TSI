<?php
/**
 * Elementor widget classes. Required only from the elementor/widgets/register hook, when
 * Elementor's base classes exist.
 *
 * @package TSI_Studio_Core
 */

defined( 'ABSPATH' ) || exit;

use Elementor\Controls_Manager;
use Elementor\Widget_Base;

/** Shared widget defaults. */
abstract class TSI_Widget extends Widget_Base {
	public function get_categories(): array {
		return array( 'tsi-studio' );
	}
	public function get_keywords(): array {
		return array( 'tsi', 'studio', 'infinito' );
	}
}

/** Service cards, filterable by group or featured. */
class TSI_Widget_Services extends TSI_Widget {
	public function get_name(): string {
		return 'tsi-services';
	}
	public function get_title(): string {
		return __( 'TSI Services', 'tsi-studio-core' );
	}
	public function get_icon(): string {
		return 'eicon-gallery-grid';
	}
	protected function register_controls(): void {
		$groups = array( '' => __( 'All services', 'tsi-studio-core' ) );
		foreach ( tsi_core_content()['serviceGroups'] ?? array() as $group ) {
			$groups[ (string) $group['id'] ] = (string) $group['label'];
		}
		$this->start_controls_section( 'content', array( 'label' => __( 'Services', 'tsi-studio-core' ) ) );
		$this->add_control(
			'group',
			array(
				'label'   => __( 'Group', 'tsi-studio-core' ),
				'type'    => Controls_Manager::SELECT,
				'options' => $groups,
				'default' => '',
			)
		);
		$this->add_control(
			'featured',
			array(
				'label' => __( 'Featured only', 'tsi-studio-core' ),
				'type'  => Controls_Manager::SWITCHER,
			)
		);
		$this->add_control(
			'limit',
			array(
				'label'   => __( 'Maximum', 'tsi-studio-core' ),
				'type'    => Controls_Manager::NUMBER,
				'min'     => 1,
				'max'     => 60,
				'default' => 12,
			)
		);
		$this->end_controls_section();
	}
	protected function render(): void {
		$s = $this->get_settings_for_display();
		echo tsi_core_render_services( // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- renderer escapes.
			array(
				'group'    => (string) $s['group'],
				'featured' => 'yes' === $s['featured'],
				'limit'    => (int) $s['limit'],
			)
		);
	}
}

/** The 3D Living Blueprint. */
class TSI_Widget_Blueprint extends TSI_Widget {
	public function get_name(): string {
		return 'tsi-blueprint';
	}
	public function get_title(): string {
		return __( 'TSI Living Blueprint (3D)', 'tsi-studio-core' );
	}
	public function get_icon(): string {
		return 'eicon-cube';
	}
	protected function render(): void {
		echo tsi_core_render_blueprint(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- renderer escapes.
	}
}

/** The studio's process stages. */
class TSI_Widget_Process extends TSI_Widget {
	public function get_name(): string {
		return 'tsi-process';
	}
	public function get_title(): string {
		return __( 'TSI Process', 'tsi-studio-core' );
	}
	public function get_icon(): string {
		return 'eicon-time-line';
	}
	protected function render(): void {
		echo tsi_core_render_process(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- renderer escapes.
	}
}

/** WhatsApp enquiry form. */
class TSI_Widget_Enquiry extends TSI_Widget {
	public function get_name(): string {
		return 'tsi-enquiry';
	}
	public function get_title(): string {
		return __( 'TSI Enquiry form', 'tsi-studio-core' );
	}
	public function get_icon(): string {
		return 'eicon-form-horizontal';
	}
	protected function render(): void {
		echo tsi_core_render_enquiry_form(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- renderer escapes.
	}
}

/** WhatsApp and phone buttons. */
class TSI_Widget_CTA extends TSI_Widget {
	public function get_name(): string {
		return 'tsi-cta';
	}
	public function get_title(): string {
		return __( 'TSI WhatsApp call to action', 'tsi-studio-core' );
	}
	public function get_icon(): string {
		return 'eicon-call-to-action';
	}
	protected function register_controls(): void {
		$this->start_controls_section( 'content', array( 'label' => __( 'Button', 'tsi-studio-core' ) ) );
		$this->add_control(
			'label',
			array(
				'label'   => __( 'Label', 'tsi-studio-core' ),
				'type'    => Controls_Manager::TEXT,
				'default' => __( 'Discuss your project on WhatsApp', 'tsi-studio-core' ),
			)
		);
		$this->end_controls_section();
	}
	protected function render(): void {
		echo tsi_core_render_cta( array( 'label' => (string) $this->get_settings_for_display( 'label' ) ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- renderer escapes.
	}
}
