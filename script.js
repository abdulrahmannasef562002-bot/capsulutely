(function () {
  "use strict";

  var doc = document;
  var root = doc.documentElement;
  var isArabic = (root.getAttribute("lang") || "").indexOf("ar") === 0;

  function text(node, value) {
    if (node && value !== undefined && value !== null) node.textContent = String(value);
  }

  function validHttps(value) {
    return typeof value === "string" && /^https:\/\//.test(value);
  }

  function loadRelease() {
    if (!window.fetch) return;
    fetch("version.json", { cache: "no-store" })
      .then(function (response) {
        if (!response.ok) throw new Error("version manifest unavailable");
        return response.json();
      })
      .then(function (data) {
        if (!data || typeof data !== "object") return;
        var version = String(data.version || "").trim();
        if (!/^\d{1,4}(\.\d{1,4}){0,2}$/.test(version)) return;

        doc.querySelectorAll("[data-version]").forEach(function (node) { text(node, version); });
        doc.querySelectorAll("[data-release-date]").forEach(function (node) {
          if (data.released) text(node, data.released);
        });

        var downloads = data.downloads || {};
        doc.querySelectorAll("[data-download]").forEach(function (link) {
          var url = downloads[link.getAttribute("data-download")];
          if (validHttps(url)) link.setAttribute("href", url);
        });

        var sizes = data.sizes_mb || {};
        doc.querySelectorAll("[data-size]").forEach(function (node) {
          var value = sizes[node.getAttribute("data-size")];
          if (typeof value === "number" && isFinite(value) && value > 0) text(node, value);
        });

        var hashes = data.sha256 || {};
        doc.querySelectorAll("[data-hash]").forEach(function (node) {
          var value = hashes[node.getAttribute("data-hash")];
          if (typeof value === "string" && /^[a-f0-9]{64}$/i.test(value)) text(node, value.toLowerCase());
        });

        if (validHttps(data.release_url)) {
          doc.querySelectorAll("[data-release-link]").forEach(function (link) {
            link.setAttribute("href", data.release_url);
          });
        }
      })
      .catch(function () {
        /* Keep the static fallbacks already present in the HTML. */
      });
  }

  function restoreButtonLabel(button, original) {
    window.setTimeout(function () { button.textContent = original; }, 1500);
  }

  function fallbackCopy(value) {
    var area = doc.createElement("textarea");
    area.value = value;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    doc.body.appendChild(area);
    area.select();
    var copied = false;
    try { copied = doc.execCommand("copy"); } catch (error) { copied = false; }
    doc.body.removeChild(area);
    return copied;
  }

  function wireCopyButtons() {
    doc.querySelectorAll("[data-copy]").forEach(function (button) {
      button.addEventListener("click", function () {
        var key = button.getAttribute("data-copy");
        var hashNode = doc.querySelector('[data-hash="' + key + '"]');
        if (!hashNode) return;
        var value = (hashNode.textContent || "").trim();
        if (!/^[a-f0-9]{64}$/i.test(value)) return;
        var original = button.textContent;
        var copiedLabel = isArabic ? "تم النسخ" : "Copied";
        var done = function (ok) {
          if (!ok) return;
          button.textContent = copiedLabel;
          restoreButtonLabel(button, original);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(value).then(function () { done(true); }, function () {
            done(fallbackCopy(value));
          });
        } else {
          done(fallbackCopy(value));
        }
      });
    });
  }

  function revealSections() {
    var nodes = doc.querySelectorAll(".reveal");
    if (!nodes.length) return;
    if (!("IntersectionObserver" in window)) {
      nodes.forEach(function (node) { node.classList.add("in"); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    nodes.forEach(function (node) { observer.observe(node); });
  }

  doc.querySelectorAll("[data-year]").forEach(function (node) { text(node, new Date().getFullYear()); });
  wireCopyButtons();
  revealSections();
  loadRelease();
})();
