<?php
/**
 * Hello Elementor loads dynamic-header.php instead of header.php when its header/footer
 * feature is on; both use the brand header so the site looks the same either way.
 *
 * @package TSI_Hello_Child
 */

defined( 'ABSPATH' ) || exit;
get_template_part( 'template-parts/header' );
