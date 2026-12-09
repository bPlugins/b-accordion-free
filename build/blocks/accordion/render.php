<?php
if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

if ( ! function_exists( 'bab_sanitize_css_value' ) ) {
	/**
	 * Cleans one style value (colour, size, font family, theme name...) before
	 * the front end puts it into a <style> block.
	 *
	 * Valid CSS values never contain < > { } ; or \, so removing those cannot
	 * change a real design value. It stops a saved value from closing the rule
	 * or the <style> tag (CSS injection).
	 */
	function bab_sanitize_css_value( $value ) {
		return trim( str_replace( [ '<', '>', '{', '}', ';', '\\' ], '', wp_strip_all_tags( (string) $value ) ) );
	}
}

if ( ! function_exists( 'bab_sanitize_style_attrs' ) ) {
	/**
	 * Runs bab_sanitize_css_value() on every string in a (nested) attribute value.
	 * Numbers and booleans are kept as they are.
	 */
	function bab_sanitize_style_attrs( $value ) {
		if ( is_array( $value ) ) {
			return array_map( 'bab_sanitize_style_attrs', $value );
		}

		return is_string( $value ) ? bab_sanitize_css_value( $value ) : $value;
	}
}

if ( ! function_exists( 'bab_accordion_allowed_html' ) ) {
	/**
	 * HTML allowed in accordion titles and content: everything allowed in post
	 * content, plus video embeds (iframe), which older accordions may contain.
	 * Scripts, inline event handlers and <style> are always removed. Which iframe
	 * addresses may stay is checked afterwards by b_accordion_filter_iframes().
	 */
	function bab_accordion_allowed_html() {
		$allowed = wp_kses_allowed_html( 'post' );

		$allowed['iframe'] = [
			'src'             => true,
			'width'           => true,
			'height'          => true,
			'title'           => true,
			'frameborder'     => true,
			'allow'           => true,
			'allowfullscreen' => true,
			'loading'         => true,
			'referrerpolicy'  => true,
			'style'           => true,
			'class'           => true,
		];

		return $allowed;
	}
}

if ( ! function_exists( 'b_accordion_iframe_src_allowed' ) ) {
	/**
	 * Whether an iframe address is a video or map embed that accordions may show.
	 *
	 * Allowed: YouTube, Vimeo and Google Maps, over http, https or a protocol-
	 * relative "//" address, which is what embeds saved by earlier versions use.
	 * The host is compared whole (wp_parse_url), so an address such as
	 * youtube.com.example.net is not allowed. Sites can add hosts with the
	 * `b_accordion_allowed_iframe_hosts` filter (host => required path start).
	 *
	 * @param string $src The iframe's src, as wp_kses() printed it.
	 * @return bool
	 */
	function b_accordion_iframe_src_allowed( $src ) {
		$src = trim( html_entity_decode( (string) $src, ENT_QUOTES, 'UTF-8' ) );

		if ( 0 === strpos( $src, '//' ) ) {
			$src = 'https:' . $src;
		}

		$parts = wp_parse_url( $src );

		if ( empty( $parts['host'] ) || empty( $parts['scheme'] ) || ! in_array( strtolower( $parts['scheme'] ), [ 'http', 'https' ], true ) ) {
			return false;
		}

		$hosts = apply_filters(
			'b_accordion_allowed_iframe_hosts',
			[
				'www.youtube.com'          => '',
				'youtube.com'              => '',
				'm.youtube.com'            => '',
				'www.youtube-nocookie.com' => '',
				'youtube-nocookie.com'     => '',
				'player.vimeo.com'         => '',
				'www.google.com'           => '/maps',
				'maps.google.com'          => '',
			]
		);

		$host = strtolower( $parts['host'] );

		if ( ! is_array( $hosts ) || ! array_key_exists( $host, $hosts ) ) {
			return false;
		}

		$path_start = (string) $hosts[ $host ];
		$path       = isset( $parts['path'] ) ? $parts['path'] : '';

		return '' === $path_start || 0 === strpos( $path, $path_start );
	}
}

if ( ! function_exists( 'b_accordion_filter_iframes' ) ) {
	/**
	 * Removes every iframe whose address is not an allowed video or map embed
	 * (see b_accordion_iframe_src_allowed()). Runs on output only: saved
	 * accordions are not changed, and their YouTube, Vimeo and Google Maps
	 * embeds show as before.
	 *
	 * @param string $html Title or content, already cleaned by wp_kses().
	 * @return string
	 */
	function b_accordion_filter_iframes( $html ) {
		if ( false === stripos( $html, '<iframe' ) ) {
			return $html;
		}

		// One iframe: its opening tag, plus its body and closing tag when they come
		// before the next iframe, so a removed iframe never takes other text with it.
		$filtered = preg_replace_callback(
			'#<iframe\b[^>]*>(?:(?:(?!<iframe\b).)*?</iframe>)?#is',
			function ( $match ) {
				if ( preg_match( '#\ssrc\s*=\s*(["\'])(.*?)\1#is', $match[0], $src ) && b_accordion_iframe_src_allowed( $src[2] ) ) {
					return $match[0];
				}

				return '';
			},
			$html
		);

		// If the pattern fails, fall back to the post-content rules (no iframes).
		return null === $filtered ? wp_kses( $html, wp_kses_allowed_html( 'post' ) ) : $filtered;
	}
}

if ( ! function_exists( 'bab_sanitize_accordion_attributes' ) ) {
	/**
	 * Sanitizes the block attributes before they are printed for the front-end
	 * script. Saved data is not changed; only the output is cleaned, so blocks
	 * saved by any older version render the same, minus unsafe markup.
	 */
	function bab_sanitize_accordion_attributes( $attributes ) {
		$attributes = is_array( $attributes ) ? $attributes : [];
		$allowed    = bab_accordion_allowed_html();

		foreach ( $attributes as $key => $value ) {
			if ( 'accordions' === $key ) {
				$items = [];

				foreach ( (array) $value as $item ) {
					if ( ! is_array( $item ) ) {
						continue;
					}

					foreach ( $item as $field => $field_value ) {
						if ( ! is_string( $field_value ) ) {
							continue;
						}

						$item[ $field ] = in_array( $field, [ 'title', 'content' ], true )
							? b_accordion_filter_iframes( wp_kses( $field_value, $allowed ) )
							: sanitize_text_field( $field_value );
					}

					$items[] = $item;
				}

				$attributes[ $key ] = $items;
			} elseif ( 'TimelineIcon' === $key ) {
				// Not used by the free themes; kept for Pro, limited to plain SVG.
				$attributes[ $key ] = wp_kses(
					(string) $value,
					[
						'svg'  => [ 'xmlns' => true, 'viewbox' => true, 'width' => true, 'height' => true, 'fill' => true ],
						'path' => [ 'd' => true, 'fill' => true ],
					]
				);
			} elseif ( 'buttonText' === $key ) {
				$attributes[ $key ] = sanitize_text_field( (string) $value );
			} else {
				$attributes[ $key ] = bab_sanitize_style_attrs( $value );
			}
		}

		return $attributes;
	}
}

$bab_attributes = bab_sanitize_accordion_attributes( $attributes );
$bab_id         = wp_unique_id( 'babAccordion-' );
?>
<div
    <?php // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- get_block_wrapper_attributes() escapes its output. ?>
    <?php echo get_block_wrapper_attributes(); ?>
    id="<?php echo esc_attr( $bab_id ); ?>"
    data-attributes="<?php echo esc_attr( wp_json_encode( $bab_attributes ) ); ?>">
</div>
