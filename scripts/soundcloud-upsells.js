(function () {
  "use strict";

  var MARKER = '"appleUpsellsLegacy"';
  var body = $response && $response.body;

  if (typeof body !== "string" || body.indexOf(MARKER) === -1) {
    $done({});
    return;
  }

  var obj;
  try {
    obj = JSON.parse(body);
  } catch (e) {
    $done({});
    return;
  }

  var upsells = obj && obj.data && obj.data.appleUpsellsLegacy;
  if (!upsells || typeof upsells !== "object" || Array.isArray(upsells)) {
    $done({});
    return;
  }

  upsells.navBar = null;
  upsells.tabBar = null;

  $done({ body: JSON.stringify(obj) });
})();
