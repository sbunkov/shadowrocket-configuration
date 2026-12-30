(function () {
    'use strict';

    if (typeof $response === 'undefined' || !$response || typeof $response.body !== 'string' || !$response.body.trim()) {
        $done({});
        return;
    }

    let obj;
    try {
        obj = JSON.parse($response.body);
    } catch (e) {
        $done({});
        return;
    }

    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) {
        $done({});
        return;
    }

    obj.plan = {
        vendor: 'apple',
        id: 'high_tier',
        manageable: true,
        plan_upsells: [],
        plan_id: 'go-plus',
        upsells: [],
        plan_name: 'SoundCloud Go+'
    };

    obj.features = [
        { name: 'offline_sync', enabled: true, plans: ['mid_tier', 'high_tier'] },
        { name: 'no_audio_ads', enabled: true, plans: ['mid_tier', 'high_tier'] },
        { name: 'hq_audio', enabled: true, plans: ['high_tier'] },
        { name: 'system_playlist_in_library', enabled: true, plans: [] },
        { name: 'ads_krux', enabled: false, plans: [] },
        { name: 'new_home', enabled: true, plans: [] },
        { name: 'spotlight', enabled: false, plans: [] }
    ];

    $done({ body: JSON.stringify(obj) });
})();
