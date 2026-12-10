<?php
/**
 * Content of the Studio, FAQ, Contact, Privacy Policy and Terms of Use pages, built from
 * ordinary blocks so the owner can edit every line. Used only by tsi_core_run_import().
 *
 * Every statement here is either taken from the content export (src/content) or describes what
 * the website actually does. The legal pages are drafts for review by an Indian advocate.
 *
 * @package TSI_Studio_Core
 */

defined( 'ABSPATH' ) || exit;

/** Paragraph block whose HTML may contain links; filtered through wp_kses_post. */
function tsi_core_block_html( string $html, string $class = '' ): string {
	$attrs = $class ? ' {"className":"' . esc_attr( $class ) . '"}' : '';
	$open  = $class ? '<p class="' . esc_attr( $class ) . '">' : '<p>';
	return "<!-- wp:paragraph{$attrs} -->\n{$open}" . wp_kses_post( $html ) . "</p>\n<!-- /wp:paragraph -->\n";
}

/** Details (accordion) block: a question and its answer paragraphs. */
function tsi_core_block_details( string $question, string $answer ): string {
	return "<!-- wp:details -->\n<details class=\"wp-block-details\"><summary>" . esc_html( $question ) . "</summary>{$answer}</details>\n<!-- /wp:details -->\n";
}

/**
 * Numbered legal sections: a heading and its paragraphs each.
 *
 * @param array<string, list<string>> $sections Heading => paragraphs.
 */
function tsi_core_legal_blocks( string $intro, array $sections ): string {
	$html = tsi_core_block_p( $intro, 'tsi-legal__meta' );
	foreach ( $sections as $heading => $paragraphs ) {
		$html .= tsi_core_block_h( $heading, 2 );
		foreach ( $paragraphs as $paragraph ) {
			$html .= tsi_core_block_p( $paragraph );
		}
	}
	return tsi_core_block_group( 'tsi-legal', $html );
}

/** One-line business identity used by the legal pages. */
function tsi_core_legal_identity(): array {
	$site = tsi_core_site();
	return array(
		'name'    => (string) ( $site['name'] ?? 'The Studio Infinito' ),
		'founder' => (string) ( $site['founder'] ?? '' ),
		'address' => trim( implode( ' ', (array) ( $site['addressLines'] ?? array() ) ) ),
		'phone'   => (string) ( $site['phoneDisplay'] ?? '' ),
	);
}

/** Studio page, from src/routes/studio.tsx without the unverified team size. */
function tsi_core_page_studio(): string {
	$id = tsi_core_legal_identity();
	return tsi_core_block_p( 'Thoughtful design, intelligent space planning and practical execution, brought together by one independent studio.', 'tsi-lede' )
		. tsi_core_block_group(
			'tsi-band',
			tsi_core_block_columns(
				array(
					tsi_core_block_image( 'studio', 'tsi-home-image' )
					. tsi_core_block_p( 'OUR POINT OF VIEW', 'tsi-eyebrow' )
					. tsi_core_block_h( 'A space should feel naturally yours.', 2, 'tsi-section__title' ),
					tsi_core_block_p( 'A space becomes extraordinary when it responds naturally to the people who use it. We begin with their routines, their priorities and the way they want to feel in a room.' )
					. tsi_core_block_p( 'At The Studio Infinito, we approach each project through the relationship between architecture, lifestyle, materials and everyday function. Creative thinking is grounded in practical understanding.' )
					. tsi_core_block_p( 'Founded and led by ' . $id['founder'] . ', the studio is an independent sole proprietorship based in Ulhasnagar. We work across homes, offices, commercial spaces and hospitality environments in Mumbai and the surrounding areas.' )
					. tsi_core_block_p( '“Designed not only to impress, but to be lived and worked in.”', 'tsi-home-quote' ),
				),
				'tsi-home-split'
			)
		)
		. tsi_core_block_group(
			'tsi-band tsi-band--muted',
			tsi_core_block_p( 'PEOPLE & PRACTICE', 'tsi-eyebrow' )
			. tsi_core_block_h( 'Thoughtful Design. Practical Understanding.', 2, 'tsi-section__title' )
			. tsi_core_block_p( 'Careful coordination between planning and implementation is central to our work.', 'tsi-lede' )
			. tsi_core_block_list( array( 'Space Planning', 'Material Understanding', 'Technical Coordination', 'Site Execution', 'Attention to Detail' ) )
			. tsi_core_block_p( 'Our studio is at ' . $id['address'] . ' Mumbai, Thane and Navi Mumbai are service markets, not additional office locations.' )
		)
		. tsi_core_block_shortcode( '[tsi_process]' )
		. tsi_core_block_shortcode( '[tsi_cta]' );
}

/** FAQ page. Answers restate facts already published elsewhere on the site. */
function tsi_core_page_faq(): string {
	$site   = tsi_core_site();
	$id     = tsi_core_legal_identity();
	$stages = array();
	foreach ( (array) ( tsi_core_content()['process'] ?? array() ) as $stage ) {
		$stages[] = (string) $stage['title'];
	}
	$items = array(
		'Which areas does the studio serve?'              => 'The studio serves ' . (string) ( $site['serviceArea'] ?? '' ) . '. The studio itself is in Ulhasnagar.',
		'Where is the studio?'                            => $id['address'],
		'What kinds of spaces do you design?'             => 'Homes (apartments, villas, bungalows and renovations), offices and commercial spaces, retail stores and showrooms, and hospitality and wellness spaces such as restaurants, cafés, hotels, clinics, spas and salons.',
		'Do you also carry out the work on site?'         => 'Yes. Alongside design, the studio offers site coordination and turnkey interior execution, so the design and the work on site are planned together.',
		'How does a project work?'                        => 'Every project moves through five stages: ' . implode( ', ', $stages ) . '. Each stage is defined before the next one begins.',
		'How are fees and timelines decided?'             => 'Scope, deliverables, fees and timelines are discussed and agreed in writing for each project, after we understand the space and what you need from it.',
		'What happens when I use the enquiry form?'       => 'The form prepares your details as a WhatsApp message. Nothing is saved by the website, and nothing is sent until you press send in WhatsApp.',
		'Can I see what a design could look like first?'  => 'Yes. Concept directions, layouts and 3D interior visualisation are part of the design stages, so you can review the design before work begins on site.',
	);
	$html = tsi_core_block_p( 'Answers to the questions we hear most often. For anything else, call or WhatsApp us on ' . $id['phone'] . '.', 'tsi-lede' );
	foreach ( $items as $question => $answer ) {
		$html .= tsi_core_block_details( $question, tsi_core_block_p( $answer ) );
	}
	return tsi_core_block_group( 'tsi-faq', $html ) . tsi_core_block_shortcode( '[tsi_cta]' );
}

/** Contact page: studio details beside the enquiry form. */
function tsi_core_page_contact(): string {
	$site       = tsi_core_site();
	$id         = tsi_core_legal_identity();
	$directions = 'https://www.google.com/maps/search/?api=1&query=' . rawurlencode( 'Vishal Palace, Ulhasnagar, Maharashtra 421002' );
	$details    = tsi_core_block_p( 'Tell us about your space. The form prepares your enquiry in WhatsApp; you choose when to send it.', 'tsi-lede' )
		. tsi_core_block_h( 'Studio', 3 )
		. tsi_core_block_p( $id['address'] )
		. tsi_core_block_html( '<a href="' . esc_url( $directions ) . '" target="_blank" rel="noopener noreferrer">Get directions ↗</a>' )
		. tsi_core_block_h( 'Call or WhatsApp', 3 )
		. tsi_core_block_html( '<a href="' . esc_url( (string) ( $site['phoneHref'] ?? '' ), array( 'tel' ) ) . '">' . esc_html( $id['phone'] ) . '</a> · <a href="' . esc_url( 'https://wa.me/' . tsi_core_whatsapp_number() ) . '" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>' )
		. tsi_core_block_h( 'Service area', 3 )
		. tsi_core_block_p( (string) ( $site['serviceArea'] ?? '' ) );
	return tsi_core_block_columns( array( $details, tsi_core_block_shortcode( '[tsi_enquiry_form]' ) ), 'tsi-home-split tsi-contact' );
}

/** Privacy Policy, plain language as the DPDP Act 2023 and its Rules require for notices. */
function tsi_core_page_privacy(): string {
	$id = tsi_core_legal_identity();
	return tsi_core_legal_blocks(
		'Last updated: 10 December 2026',
		array(
			'1. Who we are'                           => array(
				$id['name'] . ' (“we”, “us”) is an interior design practice run by ' . $id['founder'] . ' as a sole proprietor, at ' . $id['address'],
				'This policy explains what personal data we receive through thestudioinfinito.com (the “website”) and through enquiries you send us, why we use it, and the rights you have under the Digital Personal Data Protection Act, 2023. For this data, we are the Data Fiduciary.',
			),
			'2. The enquiry form'                     => array(
				'The enquiry form asks for your name, email address, phone number, project type and, if you wish, project details. The form works inside your browser: the website does not store what you type and does not send it to us.',
				'When you press the button, WhatsApp opens with your details prepared as a message. We receive that message only if you choose to send it in WhatsApp. Ticking the consent box records your agreement to share these details with us for that purpose.',
			),
			'3. Messages and calls'                   => array(
				'When you message or call us, we receive your name, your phone number and what you tell us about your project. We use it to reply to you, to discuss and plan your project, to prepare a proposal and, if you engage us, to deliver the work agreed with you.',
			),
			'4. Technical data'                       => array(
				'Like every website, ours is stored by a hosting provider, which keeps standard server logs: IP address, browser type, the pages requested, and the date and time. These logs are used to run the website and keep it secure. We do not use them to identify you.',
				'The website uses no advertising or analytics trackers and sets no cookies for visitors. WordPress sets cookies only for people who sign in to manage the website. Fonts and the interactive 3D blueprint are served from our own website, not from third parties.',
			),
			'5. Who we share data with'               => array(
				'WhatsApp (Meta Platforms) carries the messages you send us, under its own terms and privacy policy. Our hosting provider stores the website and its logs.',
				'If you engage us, we share with suppliers, vendors and contractors only what they need to deliver your agreed project, such as a site address and contact name. We disclose data to authorities only where the law requires it. We do not sell personal data.',
				'Some of these providers may process data outside India, where the law permits it.',
			),
			'6. How long we keep it'                  => array(
				'We keep enquiry details only as long as they are needed to respond to you and discuss your project. If a project goes ahead, we keep project records for as long as tax and other laws require. After that, we delete or anonymise them.',
			),
			'7. Security'                             => array(
				'The website is served over an encrypted connection (HTTPS), and we take reasonable security safeguards to protect personal data from breach. If a personal data breach affects you, we will inform you and the Data Protection Board of India as the law requires.',
			),
			'8. Your rights'                          => array(
				'Under the Digital Personal Data Protection Act, 2023, you may ask us for a summary of the personal data we hold about you, ask us to correct, complete, update or erase it, withdraw your consent at any time (this does not affect anything done before), and nominate another person to exercise your rights if you die or become unable to do so.',
				'To use these rights or raise a grievance, contact ' . $id['founder'] . ' on ' . $id['phone'] . ' (phone or WhatsApp) or write to us at ' . $id['address'] . ' We will respond within the time the law requires. If you are not satisfied with our response, you may complain to the Data Protection Board of India.',
			),
			'9. Children'                             => array(
				'The website is meant for adults planning a space. We do not knowingly collect personal data from anyone under 18. If you believe a child has sent us their details, contact us and we will delete them.',
			),
			'10. Changes to this policy'              => array(
				'When we change this policy, we will publish the new version on this page with a new date.',
			),
		)
	);
}

/** Terms of Use, in formal legal drafting. */
function tsi_core_page_terms(): string {
	$id = tsi_core_legal_identity();
	return tsi_core_legal_blocks(
		'Last updated: 10 December 2026',
		array(
			'1. Definitions and interpretation'           => array(
				'1.1 In these Terms of Use (the “Terms”), unless the context otherwise requires: “Studio”, “we”, “us” and “our” mean ' . $id['name'] . ', a sole proprietorship of ' . $id['founder'] . ', having its principal place of business at ' . $id['address'] . ' “Website” means thestudioinfinito.com together with all its pages, sub-domains and features; “User”, “you” and “your” mean any person who accesses or uses the Website; “Content” means all text, drawings, layouts, design concepts, visualisations, three-dimensional models, the interactive Living Blueprint, photographs, graphics, names, logos and other material made available on the Website; and “Engagement Agreement” means a separate written agreement executed between the Studio and a client for the provision of specified services.',
				'1.2 Headings are for convenience only and shall not affect interpretation. Words importing the singular include the plural and vice versa. The words “include” and “including” shall be construed without limitation.',
				'1.3 These Terms constitute an electronic record within the meaning of the Information Technology Act, 2000 and the rules made thereunder, and do not require any physical or digital signature.',
			),
			'2. Acceptance'                               => array(
				'2.1 By accessing or using the Website, you agree to be bound by these Terms and by the Privacy Policy, which forms an integral part of these Terms. If you do not agree, you shall cease to use the Website forthwith.',
				'2.2 You represent that you are competent to contract within the meaning of the Indian Contract Act, 1872.',
			),
			'3. Nature of the Website'                    => array(
				'3.1 The Website is provided for general information about the Studio and its services. Nothing on the Website constitutes an offer, quotation, representation or warranty capable of acceptance, or an invitation to enter into any agreement on particular terms.',
				'3.2 Design concepts, visualisations and the Living Blueprint are illustrative representations of the Studio’s design approach. They are not depictions of completed client projects and do not represent the outcome of any particular engagement. Materials, finishes, dimensions, costs and timelines in any actual project are subject to site conditions and to the Engagement Agreement.',
				'3.3 Journal articles and other guidance are general in nature and do not constitute professional, architectural, structural, engineering, legal or financial advice. You should obtain advice specific to your site before acting on them.',
			),
			'4. Enquiries and formation of an engagement' => array(
				'4.1 The submission of an enquiry, the sending of a WhatsApp message, or any discussion with the Studio shall not create any contract, agency, partnership or other legal relationship, or impose any obligation on either party.',
				'4.2 Services are provided only under an Engagement Agreement setting out the scope, deliverables, fees, payment schedule and timelines. In the event of any conflict between these Terms and an Engagement Agreement, the Engagement Agreement shall prevail.',
				'4.3 The Studio reserves the right to decline any enquiry without assigning any reason.',
			),
			'5. Intellectual property'                    => array(
				'5.1 All Content is owned by or licensed to the Studio and is protected under the Copyright Act, 1957, the Trade Marks Act, 1999, the Designs Act, 2000 and other applicable laws. All rights not expressly granted are reserved.',
				'5.2 Subject to your compliance with these Terms, the Studio grants you a limited, revocable, non-exclusive and non-transferable licence to view the Content for your personal and non-commercial use.',
				'5.3 You shall not, without the Studio’s prior written consent, copy, reproduce, adapt, publish, distribute, frame or create derivative works from any Content; build, execute or commission any design concept, drawing or layout shown on the Website; or collect Content by automated means.',
				'5.4 The name “The Studio Infinito” and its wordmark identify the Studio and shall not be used in any manner likely to cause confusion or to suggest endorsement.',
			),
			'6. Acceptable use'                           => array(
				'6.1 You shall not use the Website for any unlawful purpose; interfere with or disrupt its security or operation; introduce any virus or other harmful code; attempt to gain unauthorised access to any part of it or to any system connected to it; impersonate any person; or submit any false or misleading enquiry.',
			),
			'7. Third-party services'                     => array(
				'7.1 The Website links to services operated by third parties, including WhatsApp and map services. Your use of those services is governed by their own terms, and the Studio shall have no responsibility for their availability, content or practices.',
			),
			'8. Disclaimer'                               => array(
				'8.1 The Website and the Content are provided on an “as is” and “as available” basis. To the maximum extent permitted by applicable law, the Studio disclaims all warranties, whether express or implied, including warranties as to accuracy, completeness, fitness for a particular purpose, non-infringement and uninterrupted or error-free availability.',
			),
			'9. Limitation of liability'                  => array(
				'9.1 To the maximum extent permitted by applicable law, the Studio shall not be liable for any indirect, incidental, special, consequential or punitive loss or damage, or for any loss of profit, revenue, data or goodwill, arising out of or in connection with the use of, or inability to use, the Website or the Content.',
				'9.2 Nothing in these Terms excludes or limits any liability that cannot be excluded or limited under applicable law, including the Consumer Protection Act, 2019. Liability in respect of services provided under an engagement is governed exclusively by the relevant Engagement Agreement.',
			),
			'10. Indemnity'                               => array(
				'10.1 You shall indemnify and hold harmless the Studio against any claim, loss, liability or expense, including reasonable legal fees, arising out of your breach of these Terms or your misuse of the Website.',
			),
			'11. Governing law and jurisdiction'          => array(
				'11.1 These Terms shall be governed by and construed in accordance with the laws of the Republic of India. Subject to any rights you may have under applicable consumer protection law, the courts at Thane, Maharashtra shall have exclusive jurisdiction over any dispute arising out of or in connection with these Terms or the Website.',
			),
			'12. General'                                 => array(
				'12.1 If any provision of these Terms is held to be invalid or unenforceable, the remaining provisions shall continue in full force and effect. No failure or delay by the Studio in exercising any right shall operate as a waiver of it. You may not assign your rights under these Terms. These Terms constitute the entire agreement between you and the Studio regarding your use of the Website.',
				'12.2 The Studio may amend these Terms at any time by publishing the amended Terms on this page. Your continued use of the Website after publication constitutes acceptance of the amended Terms.',
			),
			'13. Contact'                                 => array(
				'13.1 Notices and questions about these Terms may be sent to ' . $id['founder'] . ' at ' . $id['address'] . ' or by phone or WhatsApp on ' . $id['phone'] . '.',
			),
		)
	);
}
