// Measurement for the site. Records page views and button taps in the same table the app uses
// (see docs/measurement.md in the app repo). Sends no phone number and sets no cookie.
// Both values below are blank until launch; while blank, nothing is sent.
(function () {
  var API_URL = "";  // the Supabase project address, e.g. https://xxxx.supabase.co
  var API_KEY = "";  // the project's public (anon) key, the same one the app ships with

  function id(key, store) {
    try {
      var v = store.getItem(key);
      if (!v) { v = ""; for (var i = 0; i < 24; i++) v += Math.floor(Math.random() * 36).toString(36); store.setItem(key, v); }
      return v;
    } catch (e) { return null; }
  }

  window.picknowTrack = function (event, props) {
    if (!API_URL || !API_KEY) return;
    try {
      fetch(API_URL + "/rest/v1/rpc/log_event", {
        method: "POST",
        keepalive: true,
        headers: { "Content-Type": "application/json", apikey: API_KEY, Authorization: "Bearer " + API_KEY },
        body: JSON.stringify({
          p_event: event,
          p_source: "site",
          p_anon_id: id("picknow_visitor", window.localStorage),
          p_session_id: id("picknow_visit", window.sessionStorage),
          p_props: props || {}
        })
      }).catch(function () {});
    } catch (e) {}
  };

  window.picknowTrack("site_page_view", { page: location.pathname.slice(0, 40), invited: /[?&]ref=/.test(location.search) });
})();
