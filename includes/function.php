<?php

if (!defined('ABSPATH')) {
    exit;
}

function bab_is_premium()
{
    return BAB_HAS_PRO ? ba_fs()->can_use_premium_code() : false;
}

