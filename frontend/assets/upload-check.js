/* Ace — upload validation: MP4, AVI, MOV, WebM, max 500 MB */
(function () {
  var MAX = 500 * 1024 * 1024;
  var ALLOWED_EXT = /\.(mp4|avi|mov|webm|mkv)$/i;
  var input = document.getElementById("file-input");
  var zone = document.getElementById("upload-zone");
  var remove = document.getElementById("remove-file");
  if (!input || !zone) return;

  var msg = document.createElement("p");
  msg.setAttribute("role", "alert");
  msg.style.cssText = "color:#fda4af;font-family:var(--font-mono);font-size:0.76rem;margin-top:12px;display:none;";
  zone.insertAdjacentElement("afterend", msg);

  window.aceValidateVideoFile = function (file) {
    msg.style.display = "none";
    if (!file) return false;
    var okType = /^video\//.test(file.type || "") || ALLOWED_EXT.test(file.name || "");
    if (!okType) {
      msg.textContent = "Unsupported file type. Please choose MP4, AVI, MOV, or WebM.";
      msg.style.display = "block";
      if (remove) remove.click();
      return false;
    }
    if (file.size > MAX) {
      msg.textContent = "File exceeds the 500 MB demo limit.";
      msg.style.display = "block";
      if (remove) remove.click();
      return false;
    }
    return true;
  };
})();
