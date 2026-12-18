(function () {
  var menuBtn = document.getElementById("menu-toggle");
  var drawer = document.getElementById("mobile-nav-drawer");

  if (window.__filoSyncThemeUi) {
    window.__filoSyncThemeUi();
  }

  function setDrawerOpen(open) {
    if (!drawer || !menuBtn) return;
    drawer.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.setAttribute(
      "aria-label",
      open ? "Close navigation menu" : "Open navigation menu"
    );
  }

  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      setDrawerOpen(!drawer.classList.contains("is-open"));
    });

    drawer.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        setDrawerOpen(false);
      }
    });

    document.addEventListener("click", function (e) {
      if (
        drawer.classList.contains("is-open") &&
        !drawer.contains(e.target) &&
        !menuBtn.contains(e.target)
      ) {
        setDrawerOpen(false);
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        setDrawerOpen(false);
        menuBtn.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 720 && drawer.classList.contains("is-open")) {
        setDrawerOpen(false);
      }
    });
  }

  if (window.matchMedia && window.__filoApplyTheme) {
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    if (mq.addEventListener) {
      mq.addEventListener("change", function (e) {
        var manual = null;
        try {
          manual = localStorage.getItem("filo_docs_theme");
        } catch (_) {}
        if (manual !== "dark" && manual !== "light") {
          window.__filoApplyTheme(e.matches ? "dark" : "light", false);
        }
      });
    }
  }

  var ua = navigator.userAgent || "";
  var isIos = /iPhone|iPad|iPod/i.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  if (isIos) {
    var apkCta = document.getElementById("apk-download-cta");
    var iosCta = document.getElementById("ios-guide-cta");
    var iosWarn = document.getElementById("ios-hero-warning");
    if (apkCta && iosCta) {
      apkCta.className = "btn-secondary";
      apkCta.textContent = "Android APK Only (Not for iOS)";
      iosCta.className = "btn-primary";
      iosCta.textContent = "How to Install on iOS (.ipa)";
    }
    if (iosWarn) {
      iosWarn.innerHTML =
        "<strong>iOS detected:</strong> Android <code>.apk</code> files cannot install on iPhone or iPad, and Safari cannot install <code>.ipa</code> files directly. Tap <strong>How to Install on iOS (.ipa)</strong> above to install free from a PC/Mac using Sideloadly or AltStore.";
    }
  }
})();
