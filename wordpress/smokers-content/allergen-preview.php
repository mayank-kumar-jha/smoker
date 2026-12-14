<?php
defined('ABSPATH') || exit;

add_action('template_redirect', function () {
    if ((!isset($_GET['smokers_allergen_preview']) && !isset($_GET['smokers_dish_preview']))
        || !smokers_active_theme() || basename(smokers_data_dir()) !== 'local') {
        return;
    }
    $slug = isset($_GET['smokers_dish_preview']) && is_string($_GET['smokers_dish_preview'])
        ? sanitize_key(wp_unslash($_GET['smokers_dish_preview'])) : '';
    $lang = smokers_lang();
    if ($slug) {
        foreach (smokers_manifest()['pages'] as $route => $page) {
            if (($page['draftDish'] ?? null) === $slug && $page['lang'] === $lang) {
                wp_safe_redirect(smokers_route_url($route).'#ss-flavour-details');
                exit;
            }
        }
    }
    foreach (smokers_manifest()['pages'] as $route => $page) {
        if ($page['mode'] === 'casa' && $page['lang'] === $lang) {
            wp_safe_redirect(smokers_route_url($route).'#ss-menu-ingredients');
            exit;
        }
    }
}, 9);

add_filter('wp_robots', function ($robots) {
    if (smokers_active_theme() && basename(smokers_data_dir()) === 'local') {
        unset($robots['index'], $robots['follow']);
        $robots['noindex'] = true;
    }
    return $robots;
});
