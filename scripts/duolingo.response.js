(function () {
    'use strict';

    if (typeof $response === 'undefined' || !$response || typeof $response.body !== 'string' || !$response.body.trim()) {
        $done({});
        return;
    }

    let data;
    try {
        data = JSON.parse($response.body);
    } catch (e) {
        $done({});
        return;
    }

    if (!data || typeof data !== 'object' || Array.isArray(data)) {
        $done({});
        return;
    }

    const CUSTOM_SHOP_ITEMS = {
        gold_subscription: {
            itemName: 'gold_subscription',
            subscriptionInfo: {
                vendor: 'STRIPE',
                renewing: true,
                isFamilyPlan: true,
                expectedExpiration: 4092599349000
            }
        }
    };

    function patchUser(u) {
        if (!u || typeof u !== 'object' || Array.isArray(u)) return;

        if (!u.health || typeof u.health !== 'object') {
            u.health = {};
        }
        u.health.unlimitedHeartsAvailable = true;
        u.health.hearts = 5;
        u.health.eligibleForFreeRefill = true;
        u.health.secondsUntilNextHeart = 0;

        u.hasPlus = true;
        u.hasSuper = true;

        if (!u.trackingProperties || typeof u.trackingProperties !== 'object') {
            u.trackingProperties = {};
        }
        u.trackingProperties.has_item_gold_subscription = true;
        u.trackingProperties.has_plus = true;
        u.trackingProperties.has_super = true;

        if (!u.shopItems || typeof u.shopItems !== 'object' || Array.isArray(u.shopItems)) {
            u.shopItems = {};
        }
        u.shopItems = Object.assign({}, u.shopItems, CUSTOM_SHOP_ITEMS);
    }

    patchUser(data);
    if (Array.isArray(data.users)) {
        data.users.forEach(patchUser);
    }

    $done({ body: JSON.stringify(data) });
})();
