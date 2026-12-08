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
	 * Scripts, inline event handlers and <style> are always removed.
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
							? wp_kses( $field_value, $allowed )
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
