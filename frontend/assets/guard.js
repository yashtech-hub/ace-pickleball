/* Ace — route helper & optional auth redirect (demo auth allows guest preview) */
(function () {
  window.aceNext = function () {
    var n = new URLSearchParams(location.search).get("next");
    return /^[a-z0-9_-]+\.html$/.test(n || "") ? n : "dashboard.html";
  };
})();
