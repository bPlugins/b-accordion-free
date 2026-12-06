<?php

if (!defined('ABSPATH')) {
    exit;
}

/**
 * The free plugin has no premium code. Kept because the dashboard reads it.
 */
function bab_is_premium()
{
    return false;
}
