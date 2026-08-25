(function () {
  var STORAGE_KEY = "cc-nav-collapsed";
  if (localStorage.getItem(STORAGE_KEY) === "1") {
    document.body.classList.add("nav-collapsed");
  }

  document.addEventListener("DOMContentLoaded", function () {
    var nav = document.querySelector(".nav");
    if (!nav) return;

    // ---- collapsible sidebar ----
    var collapseBtn = document.createElement("button");
    collapseBtn.type = "button";
    collapseBtn.className = "nav-toggle-inline";
    collapseBtn.title = "Collapse sidebar";
    collapseBtn.textContent = "«";
    nav.insertBefore(collapseBtn, nav.firstChild);

    var reopenBtn = document.createElement("button");
    reopenBtn.type = "button";
    reopenBtn.className = "nav-toggle";
    reopenBtn.title = "Expand sidebar";
    reopenBtn.textContent = "»";
    document.body.appendChild(reopenBtn);

    function setCollapsed(collapsed) {
      document.body.classList.toggle("nav-collapsed", collapsed);
      localStorage.setItem(STORAGE_KEY, collapsed ? "1" : "0");
    }
    collapseBtn.addEventListener("click", function () { setCollapsed(true); });
    reopenBtn.addEventListener("click", function () { setCollapsed(false); });

    // ---- site-wide search ----
    var brand = nav.querySelector(".nav-brand");
    if (!brand || !window.SEARCH_INDEX) return;

    var wrap = document.createElement("div");
    wrap.className = "nav-search";
    wrap.innerHTML =
      '<input id="site-search" type="text" placeholder="Search... ( / )" autocomplete="off">' +
      '<div id="site-search-results" class="search-results"></div>';
    brand.insertAdjacentElement("afterend", wrap);

    var box = wrap.querySelector("#site-search");
    var results = wrap.querySelector("#site-search-results");
    var activeIndex = -1;

    function render(items) {
      results.innerHTML = "";
      activeIndex = -1;
      if (!items.length) {
        results.classList.remove("open");
        return;
      }
      items.slice(0, 8).forEach(function (item) {
        var a = document.createElement("a");
        a.href = item.page;
        a.innerHTML =
          '<span class="sr-label">' + item.label + "</span>" +
          '<span class="sr-desc">' + item.desc + "</span>";
        results.appendChild(a);
      });
      results.classList.add("open");
    }

    function updateActive(links) {
      links.forEach(function (l, i) { l.classList.toggle("active", i === activeIndex); });
      if (activeIndex >= 0) links[activeIndex].scrollIntoView({ block: "nearest" });
    }

    box.addEventListener("input", function () {
      var q = box.value.trim().toLowerCase();
      if (!q) { render([]); return; }
      var matches = window.SEARCH_INDEX.filter(function (item) {
        return item.label.toLowerCase().indexOf(q) !== -1 ||
               item.desc.toLowerCase().indexOf(q) !== -1;
      });
      render(matches);
    });

    box.addEventListener("keydown", function (e) {
      var links = results.querySelectorAll("a");
      if (e.key === "ArrowDown" && links.length) {
        e.preventDefault();
        activeIndex = Math.min(activeIndex + 1, links.length - 1);
        updateActive(links);
      } else if (e.key === "ArrowUp" && links.length) {
        e.preventDefault();
        activeIndex = Math.max(activeIndex - 1, 0);
        updateActive(links);
      } else if (e.key === "Enter" && links.length) {
        window.location = links[activeIndex >= 0 ? activeIndex : 0].href;
      } else if (e.key === "Escape") {
        box.value = "";
        render([]);
        box.blur();
      }
    });

    document.addEventListener("click", function (e) {
      if (!wrap.contains(e.target)) render([]);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "/" && document.activeElement !== box) {
        e.preventDefault();
        box.focus();
      }
    });
  });
})();
