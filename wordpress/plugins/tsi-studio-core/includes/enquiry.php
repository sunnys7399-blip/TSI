<?php
/**
 * [tsi_enquiry_form]: the enquiry form.
 *
 * Mirrors src/lib/enquiry.ts: the form validates in the browser and opens a pre-filled
 * WhatsApp message that the visitor sends themselves. Nothing is posted to or stored on the
 * server, so there is no submission endpoint to protect from spam or abuse, and no personal
 * data is held by WordPress.
 *
 * @package TSI_Studio_Core
 */

defined( 'ABSPATH' ) || exit;

/** Renders the enquiry form. */
function tsi_core_render_enquiry_form(): string {
	$types = (array) ( tsi_core_content()['enquiry']['projectTypes'] ?? array() );
	wp_enqueue_script( 'tsi-enquiry', TSI_CORE_URL . 'assets/js/enquiry.js', array(), TSI_CORE_VERSION, array( 'strategy' => 'defer' ) );
	wp_localize_script(
		'tsi-enquiry',
		'tsiEnquiry',
		array(
			'whatsapp' => tsi_core_whatsapp_number(),
			'types'    => $types,
		)
	);

	$field = static function ( string $name, string $label, string $type = 'text', string $extra = '' ): string {
		return sprintf(
			'<div class="tsi-field"><label for="tsi-%1$s">%2$s</label><input id="tsi-%1$s" name="%1$s" type="%3$s" %4$s aria-describedby="tsi-%1$s-error" /><p class="tsi-field__error" id="tsi-%1$s-error" role="alert"></p></div>',
			esc_attr( $name ),
			esc_html( $label ),
			esc_attr( $type ),
			$extra // Static attribute strings defined below.
		);
	};

	$options = '<option value="" disabled selected>' . esc_html__( 'Select project type', 'tsi-studio-core' ) . '</option>';
	foreach ( $types as $type ) {
		$options .= '<option>' . esc_html( (string) $type ) . '</option>';
	}

	ob_start();
	?>
	<form class="tsi-enquiry" data-tsi-enquiry novalidate aria-label="<?php esc_attr_e( 'Project enquiry', 'tsi-studio-core' ); ?>">
		<div class="tsi-enquiry__grid">
			<?php
			// phpcs:disable WordPress.Security.EscapeOutput.OutputNotEscaped -- $field escapes its own output.
			echo $field( 'fullName', __( 'Full name *', 'tsi-studio-core' ), 'text', 'required maxlength="100" autocomplete="name"' );
			echo $field( 'email', __( 'Email *', 'tsi-studio-core' ), 'email', 'required maxlength="255" autocomplete="email"' );
			echo $field( 'phone', __( 'Contact number *', 'tsi-studio-core' ), 'tel', 'required maxlength="18" autocomplete="tel"' );
			?>
			<div class="tsi-field">
				<label for="tsi-projectType"><?php esc_html_e( 'Project type *', 'tsi-studio-core' ); ?></label>
				<select id="tsi-projectType" name="projectType" required aria-describedby="tsi-projectType-error"><?php echo $options; ?></select>
				<p class="tsi-field__error" id="tsi-projectType-error" role="alert"></p>
			</div>
			<?php
			echo $field( 'location', __( 'Project location', 'tsi-studio-core' ), 'text', 'maxlength="120" placeholder="' . esc_attr__( 'City or neighbourhood', 'tsi-studio-core' ) . '"' );
			echo $field( 'area', __( 'Approximate area', 'tsi-studio-core' ), 'text', 'maxlength="60" placeholder="' . esc_attr__( 'e.g. 1,200 sq ft', 'tsi-studio-core' ) . '"' );
			echo $field( 'timeline', __( 'Project timeline · optional', 'tsi-studio-core' ), 'text', 'maxlength="120" placeholder="' . esc_attr__( 'e.g. Start in 3 months', 'tsi-studio-core' ) . '"' );
			echo $field( 'investment', __( 'Approximate investment range · optional', 'tsi-studio-core' ), 'text', 'maxlength="120" placeholder="' . esc_attr__( 'Your preferred range, if decided', 'tsi-studio-core' ) . '"' );
			// phpcs:enable
			?>
		</div>
		<div class="tsi-field">
			<label for="tsi-description"><?php esc_html_e( 'Project description *', 'tsi-studio-core' ); ?></label>
			<textarea id="tsi-description" name="description" rows="4" required maxlength="2000" aria-describedby="tsi-description-error" placeholder="<?php esc_attr_e( 'Tell us about your space and what you have in mind…', 'tsi-studio-core' ); ?>"></textarea>
			<p class="tsi-field__error" id="tsi-description-error" role="alert"></p>
		</div>
		<div class="tsi-field">
			<label class="tsi-consent"><input type="checkbox" name="consent" aria-describedby="tsi-consent-error" />
				<span>
					<?php
					printf(
						/* translators: %s: privacy policy link */
						esc_html__( 'I agree to share these details with The Studio Infinito via WhatsApp to discuss my project, as described in the %s.', 'tsi-studio-core' ),
						'<a href="' . esc_url( get_privacy_policy_url() ? get_privacy_policy_url() : home_url( '/privacy/' ) ) . '">' . esc_html__( 'Privacy Policy', 'tsi-studio-core' ) . '</a>'
					);
					?>
				</span>
			</label>
			<p class="tsi-field__error" id="tsi-consent-error" role="alert"></p>
		</div>
		<button type="submit" class="tsi-button tsi-button--copper"><?php esc_html_e( 'Continue in WhatsApp', 'tsi-studio-core' ); ?></button>
		<p class="tsi-enquiry__status" role="status" aria-live="polite"></p>
		<p class="tsi-enquiry__note"><?php esc_html_e( 'Your enquiry opens in WhatsApp. Nothing is sent until you press send there, and this website does not store your details.', 'tsi-studio-core' ); ?></p>
	</form>
	<?php
	return (string) ob_get_clean();
}

add_action(
	'init',
	static function () {
		add_shortcode( 'tsi_enquiry_form', static fn() => tsi_core_render_enquiry_form() );
	}
);
