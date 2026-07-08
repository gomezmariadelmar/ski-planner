/* Epic Local Pass Planner — app logic (vanilla JS, no build step) */
(function () {
  "use strict";

  var REGION_ORDER = ["Rockies", "West", "Canada", "Northeast", "Mid-Atlantic", "Midwest", "International"];
  var REGION_EMOJI = {
    "Rockies": "🏔️", "West": "🌲", "Canada": "🍁", "Northeast": "🍂",
    "Mid-Atlantic": "🏙️", "Midwest": "🌽", "International": "🌍"
  };

  // Official resort websites (kept here so the data-file refresh can't clobber them).
  var WEBSITE = {
    "vail": "https://www.vail.com",
    "beaver-creek": "https://www.beavercreek.com",
    "whistler-blackcomb": "https://www.whistlerblackcomb.com",
    "park-city": "https://www.parkcitymountain.com",
    "breckenridge": "https://www.breckenridge.com",
    "keystone": "https://www.keystoneresort.com",
    "crested-butte": "https://www.skicb.com",
    "heavenly": "https://www.skiheavenly.com",
    "northstar": "https://www.northstarcalifornia.com",
    "kirkwood": "https://www.kirkwood.com",
    "stevens-pass": "https://www.stevenspass.com",
    "stowe": "https://www.stowe.com",
    "mount-snow": "https://www.mountsnow.com",
    "okemo": "https://www.okemo.com",
    "mount-sunapee": "https://www.mountsunapee.com",
    "attitash-mountain-resort": "https://www.attitash.com",
    "wildcat-mountain": "https://www.skiwildcat.com",
    "crotched-mountain": "https://www.crotchedmtn.com",
    "hunter-mountain": "https://www.huntermtn.com",
    "liberty-mountain": "https://www.libertymountainresort.com",
    "roundtop-mountain": "https://www.skiroundtop.com",
    "whitetail-resort": "https://www.skiwhitetail.com",
    "jack-frost": "https://www.jfbb.com",
    "big-boulder": "https://www.jfbb.com",
    "seven-springs": "https://www.7springs.com",
    "laurel-mountain": "https://www.laurelmountainski.com",
    "hidden-valley-pa": "https://www.hiddenvalleyresort.com",
    "afton-alps": "https://www.aftonalps.com",
    "mt-brighton": "https://www.mtbrighton.com",
    "wilmot-mountain": "https://www.wilmotmountain.com",
    "alpine-valley-oh": "https://www.alpinevalleyohio.com",
    "boston-mills": "https://www.bmbw.com",
    "brandywine": "https://www.bmbw.com",
    "mad-river-mountain": "https://www.skimadriver.com",
    "hidden-valley-mo": "https://www.hiddenvalleyski.com",
    "snow-creek": "https://www.skisnowcreek.com",
    "paoli-peaks": "https://www.paolipeaks.com",
    "andermatt-sedrun-disentis": "https://www.andermatt-sedrun-disentis.ch",
    "crans-montana": "https://www.crans-montana.ch",
    "verbier-4-vallees": "https://www.verbier.ch",
    "hakuba-valley": "https://www.hakubavalley.com",
    "rusutsu-resort": "https://rusutsu.com"
  };
  function siteUrl(r) {
    return WEBSITE[r.id] ||
      "https://www.google.com/search?q=" + encodeURIComponent(r.name + " " + r.location + " official ski resort website");
  }

  var state = { origin: "chicago", region: "all", search: "", sort: "region" };

  var el = {
    grid: document.getElementById("resortGrid"),
    filters: document.getElementById("regionFilters"),
    search: document.getElementById("search"),
    sort: document.getElementById("sort"),
    count: document.getElementById("resultCount"),
    backdrop: document.getElementById("modalBackdrop"),
    modalContent: document.getElementById("modalContent"),
    modalClose: document.getElementById("modalClose")
  };

  /* ---------- helpers ---------- */
  function originData(r) { return state.origin === "chicago" ? r.travelFromChicago : r.travelFromMilwaukee; }
  function originName() { return state.origin === "chicago" ? "Chicago" : "Milwaukee"; }
  function money(n) { return "$" + Number(n).toLocaleString("en-US"); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function stars(rating) {
    var full = Math.round(rating);
    return "★★★★★☆☆☆☆☆".slice(5 - full, 10 - full);
  }
  // rough "trip cost" proxy for sorting: cheapest of drive-total vs (flight low * 5)
  function tripCostProxy(r) {
    var t = originData(r);
    var costs = [];
    if (t.suvRoundTrip5pax && t.suvRoundTrip5pax.totalCost) costs.push(t.suvRoundTrip5pax.totalCost);
    var m = String(t.flightRoundTripPerPerson || "").match(/\$([\d,]+)/);
    if (m) costs.push(parseInt(m[1].replace(/,/g, ""), 10) * 5);
    return costs.length ? Math.min.apply(null, costs) : 999999;
  }
  function distanceProxy(r) {
    var t = originData(r);
    return t.driveMiles || 99999; // international (null) sorts last
  }

  /* ---------- filtering + sorting ---------- */
  function visibleResorts() {
    var list = RESORTS.slice();
    if (state.region !== "all") list = list.filter(function (r) { return r.region === state.region; });
    if (state.search) {
      var q = state.search.toLowerCase();
      list = list.filter(function (r) {
        return (r.name + " " + r.location + " " + r.region + " " + (r.lodging.nearestTown || "")).toLowerCase().indexOf(q) > -1;
      });
    }
    switch (state.sort) {
      case "name": list.sort(function (a, b) { return a.name.localeCompare(b.name); }); break;
      case "rating": list.sort(function (a, b) { return b.reviews.googleRating - a.reviews.googleRating; }); break;
      case "vertical": list.sort(function (a, b) { return b.pistes.verticalDropFt - a.pistes.verticalDropFt; }); break;
      case "acres": list.sort(function (a, b) { return b.pistes.skiableAcres - a.pistes.skiableAcres; }); break;
      case "costLow": list.sort(function (a, b) { return tripCostProxy(a) - tripCostProxy(b); }); break;
      case "closest": list.sort(function (a, b) { return distanceProxy(a) - distanceProxy(b); }); break;
      default: list.sort(function (a, b) {
        var d = REGION_ORDER.indexOf(a.region) - REGION_ORDER.indexOf(b.region);
        return d !== 0 ? d : a.name.localeCompare(b.name);
      });
    }
    return list;
  }

  /* ---------- difficulty bar ---------- */
  function diffBar(p) {
    var d = p.runsByDifficulty;
    var total = d.green.count + d.blue.count + d.black.count + d.doubleBlack.count || 1;
    function pct(n) { return (n / total * 100).toFixed(1) + "%"; }
    return '<div class="diffbar">' +
      '<span class="seg-green" style="width:' + pct(d.green.count) + '"></span>' +
      '<span class="seg-blue" style="width:' + pct(d.blue.count) + '"></span>' +
      '<span class="seg-black" style="width:' + pct(d.black.count) + '"></span>' +
      '<span class="seg-dblack" style="width:' + pct(d.doubleBlack.count) + '"></span>' +
      '</div>';
  }

  /* ---------- card ---------- */
  function cardHTML(r) {
    var t = originData(r);
    var mode = t.recommendedMode;
    var modeLabel = mode === "fly" ? "✈ Fly" : "🚗 Drive";
    var travelLine;
    if (mode === "fly" && t.flightTimeHours) {
      travelLine = "~" + t.flightTimeHours + " hr flight · " + esc(r.nearestAirport.code);
    } else if (t.driveTimeHours) {
      travelLine = "~" + t.driveTimeHours + " hr drive";
    } else {
      travelLine = esc((String(t.flightRoundTripPerPerson || "")).split("(")[0]);
    }
    return '<article class="card" data-id="' + esc(r.id) + '" tabindex="0" role="button" aria-label="View ' + esc(r.name) + '">' +
      '<div class="card-head">' +
        '<div><h2 class="card-title">' + esc(r.name) + '</h2>' +
        '<div class="card-loc">' + REGION_EMOJI[r.region] + " " + esc(r.location) + '</div></div>' +
        '<div class="rating-badge">★ ' + r.reviews.googleRating.toFixed(1) + '</div>' +
      '</div>' +
      '<span class="tier-tag">' + esc(r.passTier) + '</span>' +
      diffBar(r.pistes) +
      '<div class="card-stats">' +
        '<span><b>' + r.pistes.verticalDropFt.toLocaleString() + '</b> ft vert</span>' +
        '<span><b>' + r.pistes.skiableAcres.toLocaleString() + '</b> ac</span>' +
        '<span><b>' + r.pistes.totalTrails + '</b> runs</span>' +
        '<span><b>' + r.pistes.summitElevationFt.toLocaleString() + '</b> ft peak</span>' +
      '</div>' +
      '<div class="card-travel">' +
        '<span class="mode-pill ' + (mode === "fly" ? "mode-fly" : "mode-drive") + '">' + modeLabel + '</span>' +
        '<span>' + travelLine + '</span>' +
      '</div>' +
    '</article>';
  }

  function render() {
    var list = visibleResorts();
    if (!list.length) {
      el.grid.innerHTML = '<div class="empty">No resorts match your search.</div>';
    } else {
      el.grid.innerHTML = list.map(cardHTML).join("");
    }
    el.count.textContent = list.length + " of " + RESORTS.length + " resorts · costs shown from " + originName();
  }

  /* ---------- detail modal ---------- */
  function travelBlock(r) {
    var t = originData(r);
    var suv = t.suvRoundTrip5pax;
    var html = '<div class="origin-banner">📍 Travel from <b>' + originName() + '</b> · use the header toggle to switch</div>';

    // cost callout
    html += '<div class="cost-callout" style="margin-top:12px">';
    if (suv) {
      html += '<div class="cost-item"><div class="cl">🚗 SUV round trip (5 pax)</div>' +
        '<div class="cv">' + money(suv.totalCost) + '</div>' +
        '<div class="cs">' + money(suv.costPerPerson) + '/person · ' + (t.driveMiles ? t.driveMiles.toLocaleString() + " mi each way · " : "") +
        (t.driveTimeHours ? "~" + t.driveTimeHours + " hr" : "") + '</div>' +
        '<div class="cs">fuel ' + money(suv.fuelCost) + (suv.tollsCost ? " + tolls " + money(suv.tollsCost) : " · no tolls") + '</div></div>';
      html += '<div class="cost-vs">vs</div>';
    }
    html += '<div class="cost-item"><div class="cl">✈ Flights (per person)</div>' +
      '<div class="cv" style="font-size:16px">' + esc((String(t.flightRoundTripPerPerson || "")).split("(")[0]) + '</div>' +
      '<div class="cs">' + esc(paren(t.flightRoundTripPerPerson)) + (t.flightTimeHours ? " · ~" + t.flightTimeHours + " hr travel" : "") + '</div>' +
      '<div class="cs">nearest airport: <b>' + esc(r.nearestAirport.code) + '</b> — ' + esc(r.nearestAirport.name) + ' (' + esc(r.nearestAirport.driveTimeFromAirport) + ')</div></div>';
    html += '</div>';

    var recPill = t.recommendedMode === "fly"
      ? '<span class="mode-pill mode-fly">✈ Recommended: Fly</span>'
      : '<span class="mode-pill mode-drive">🚗 Recommended: Drive</span>';
    html += '<p class="note" style="margin-top:12px">' + recPill + ' &nbsp; ' + esc(t.notes) + '</p>';
    return html;
  }
  function paren(s) { var m = String(s || "").match(/\(([^)]*)\)/); return m ? m[1] : ""; }
  function mapsUrl(r) {
    // link straight to the resort's Google Maps place/reviews page
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(r.name + " " + r.location);
  }
  function airbnbUrl(r) {
    // Airbnb search centered on the resort's real coordinates (map bounding box ~±15 km),
    // so results are guaranteed to be near the ski zone regardless of town-name geocoding.
    var town = String(r.lodging.nearestTown || r.name).split("(")[0].split("/")[0].trim();
    var query = encodeURIComponent(town + ", " + r.location);
    var dLat = 0.14;                                   // ~15.5 km north-south
    var dLng = 0.14 / Math.max(0.2, Math.cos(r.lat * Math.PI / 180)); // ~15.5 km east-west
    var f = function (n) { return n.toFixed(4); };
    return "https://www.airbnb.com/s/" + query + "/homes" +
      "?search_type=user_map_move&search_by_map=true" +
      "&ne_lat=" + f(r.lat + dLat) + "&ne_lng=" + f(r.lng + dLng) +
      "&sw_lat=" + f(r.lat - dLat) + "&sw_lng=" + f(r.lng - dLng) +
      "&zoom=12";
  }
  function bookingUrl(r) {
    // Booking.com hotel search centered on the resort's real coordinates (map view),
    // so results are near the ski zone rather than a same-named town elsewhere.
    var town = String(r.lodging.nearestTown || r.name).split("(")[0].split("/")[0].trim();
    return "https://www.booking.com/searchresults.html?ss=" + encodeURIComponent(town + ", " + r.location) +
      "&latitude=" + r.lat.toFixed(5) + "&longitude=" + r.lng.toFixed(5) +
      "&nflt=" + encodeURIComponent("distance=15000") + // prefer within 15 km of the pin
      "&order=distance_from_search";
  }

  function pisteBlock(r) {
    var p = r.pistes, d = p.runsByDifficulty;
    var rows = [
      ["Green (beginner)", "var(--green)", d.green],
      ["Blue (intermediate)", "var(--blue)", d.blue],
      ["Black / Red (advanced)", "var(--black-run)", d.black],
      ["Double-black (expert)", "#e5e7eb", d.doubleBlack]
    ];
    var tableRows = rows.map(function (row) {
      return '<tr><td><span class="dot" style="background:' + row[1] + '"></span>' + row[0] + '</td>' +
        '<td class="num">' + row[2].count + '</td>' +
        '<td class="num">' + row[2].totalLengthMiles + ' mi</td></tr>';
    }).join("");

    // altitude visualization
    var base = p.baseElevationFt, summit = p.summitElevationFt;
    var altViz = '<div class="alt-viz">' +
      barCol("Base", base, base, summit) +
      barCol("Vertical " + p.verticalDropFt.toLocaleString() + " ft", (base + summit) / 2, base, summit, true) +
      barCol("Summit", summit, base, summit) +
      '</div>';

    return '<div class="kv-grid" style="margin-bottom:14px">' +
        kv("Base elevation", base.toLocaleString() + " ft") +
        kv("Summit elevation", summit.toLocaleString() + " ft") +
        kv("Vertical drop", p.verticalDropFt.toLocaleString() + " ft") +
        kv("Skiable area", p.skiableAcres.toLocaleString() + " acres") +
      '</div>' +
      '<table class="piste-table"><thead><tr><th>Run color</th><th class="num"># runs</th><th class="num">~length</th></tr></thead>' +
      '<tbody>' + tableRows +
      '<tr style="font-weight:700"><td>Total</td><td class="num">' + p.totalTrails + '</td><td class="num">' +
        (d.green.totalLengthMiles + d.blue.totalLengthMiles + d.black.totalLengthMiles + d.doubleBlack.totalLengthMiles).toFixed(1) + ' mi</td></tr>' +
      '</tbody></table>' +
      '<p class="note">' + esc(p.qualityNotes) + '</p>';
  }

  function barCol(label, val, min, max, highlight) {
    var range = (max - min) || 1;
    var h = Math.max(8, Math.round((val - min) / range * 72)) + 8;
    return '<div style="display:flex;flex-direction:column;align-items:center;justify-content:flex-end;flex:1;height:100%">' +
      '<div style="font-size:10.5px;color:var(--muted);margin-bottom:4px;text-align:center">' + esc(label) + '</div>' +
      '<div style="width:70%;height:' + h + 'px;border-radius:5px 5px 0 0;background:' +
      (highlight ? 'linear-gradient(180deg,var(--accent),#2563eb)' : 'var(--card)') +
      ';border:1px solid var(--line)"></div></div>';
  }

  function lodgingBlock(r) {
    var l = r.lodging;
    return '<p class="note" style="margin:0 0 12px"><b>Nearest base:</b> ' + esc(l.nearestTown) + '</p>' +
      '<div class="lodge-compare">' +
        '<div class="lodge-card hotel"><div class="lt">🏨 Hotel</div><div class="lp">' + esc((String(l.hotelAvgPerNight)).split("(")[0]) + '</div><div class="ls">' + esc(paren(l.hotelAvgPerNight) || "per night, in-season") + '</div></div>' +
        '<div class="lodge-card airbnb"><div class="lt">🏡 Airbnb</div><div class="lp">' + esc((String(l.airbnbAvgPerNight)).split("(")[0]) + '</div><div class="ls">' + esc(paren(l.airbnbAvgPerNight) || "per night, in-season") + '</div></div>' +
      '</div>' +
      '<p class="note"><b>For a group of 5:</b> ' + esc(l.comparisonNote) + '</p>' +
      '<div class="lodge-actions">' +
        '<a class="maps-link booking-link" href="' + esc(bookingUrl(r)) + '" target="_blank" rel="noopener">🏨 Search hotels on Booking.com →</a>' +
        '<a class="maps-link airbnb-link" href="' + esc(airbnbUrl(r)) + '" target="_blank" rel="noopener">🏡 Search Airbnb near ' + esc(String(l.nearestTown).split("(")[0].split("/")[0].trim()) + ' →</a>' +
      '</div>';
  }

  function kv(k, v, small) {
    return '<div class="kv"><div class="k">' + esc(k) + '</div><div class="v' + (small ? " small" : "") + '">' + esc(v) + '</div></div>';
  }

  function openModal(r) {
    var rv = r.reviews;
    var html =
      '<div class="m-hero">' +
        '<h2>' + esc(r.name) + '</h2>' +
        '<div class="m-loc">' + REGION_EMOJI[r.region] + " " + esc(r.location) + '</div>' +
        '<div class="m-hero-badges">' +
          '<span class="tier-tag">' + esc(r.passTier) + '</span>' +
          '<span class="rating-badge">★ ' + rv.googleRating.toFixed(1) + ' · ' + rv.numRatings.toLocaleString() + ' reviews</span>' +
          '<a class="site-btn" href="' + esc(siteUrl(r)) + '" target="_blank" rel="noopener">🌐 Official website ↗</a>' +
        '</div>' +
      '</div>' +
      '<div class="m-body">' +

        '<div class="m-section"><h3><span class="h-emoji">🧭</span>Getting there &amp; trip costs</h3>' + travelBlock(r) + '</div>' +

        '<div class="m-section"><h3><span class="h-emoji">📅</span>Season dates</h3>' +
          '<div class="kv-grid">' +
            kv("Typical opening", r.seasonDates.typicalOpening) +
            kv("Typical closing", r.seasonDates.typicalClosing) +
          '</div><p class="note">' + esc(r.seasonDates.note) + '</p></div>' +

        '<div class="m-section"><h3><span class="h-emoji">🎿</span>Pistes, colors &amp; altitude</h3>' +
          '<div class="piste-legend">' +
            legend("var(--green)", "Green") + legend("var(--blue)", "Blue") +
            legend("var(--black-run)", "Black / Red") + legend("#e5e7eb", "Double-black") +
          '</div>' + pisteBlock(r) + '</div>' +

        '<div class="m-section"><h3><span class="h-emoji">⭐</span>The verdict <span class="h-sub">— synthesized from recent Google reviews</span></h3>' +
          '<div class="stars">' + stars(rv.googleRating) + ' &nbsp;<span style="color:var(--text);font-weight:700">' + rv.googleRating.toFixed(1) + '</span> <span style="color:var(--muted);font-weight:400">· based on ~' + rv.numRatings.toLocaleString() + ' ratings</span></div>' +
          '<div class="review-quote">' + esc(rv.recentReviewHighlights) + '</div>' +
          '<a class="maps-link" href="' + esc(mapsUrl(r)) + '" target="_blank" rel="noopener">📍 View ' + esc(r.name) + ' on Google Maps →</a>' +
        '</div>' +

        '<div class="m-section"><h3><span class="h-emoji">🛏️</span>Accommodation — Hotel vs Airbnb</h3>' + lodgingBlock(r) + '</div>' +

      '</div>';

    el.modalContent.innerHTML = html;
    el.backdrop.hidden = false;
    document.body.style.overflow = "hidden";
    el.modalClose.focus();
  }
  function legend(color, label) {
    return '<span class="legend-item"><span class="swatch" style="background:' + color + '"></span>' + label + '</span>';
  }

  function closeModal() {
    el.backdrop.hidden = true;
    document.body.style.overflow = "";
  }

  /* ---------- events ---------- */
  function buildFilters() {
    var counts = {};
    RESORTS.forEach(function (r) { counts[r.region] = (counts[r.region] || 0) + 1; });
    var chips = ['<button class="chip active" data-region="all">All (' + RESORTS.length + ')</button>'];
    REGION_ORDER.forEach(function (reg) {
      if (counts[reg]) chips.push('<button class="chip" data-region="' + reg + '">' + REGION_EMOJI[reg] + " " + reg + " (" + counts[reg] + ")</button>");
    });
    el.filters.innerHTML = chips.join("");
  }

  el.filters.addEventListener("click", function (e) {
    var btn = e.target.closest(".chip"); if (!btn) return;
    state.region = btn.getAttribute("data-region");
    Array.prototype.forEach.call(el.filters.children, function (c) { c.classList.toggle("active", c === btn); });
    render();
  });

  document.querySelectorAll(".origin-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.origin = btn.getAttribute("data-origin");
      document.querySelectorAll(".origin-btn").forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("active", on); b.setAttribute("aria-selected", on ? "true" : "false");
      });
      render();
    });
  });

  el.search.addEventListener("input", function () { state.search = el.search.value.trim(); render(); });
  el.sort.addEventListener("change", function () { state.sort = el.sort.value; render(); });

  el.grid.addEventListener("click", function (e) {
    var card = e.target.closest(".card"); if (!card) return;
    var r = RESORTS.find(function (x) { return x.id === card.getAttribute("data-id"); });
    if (r) openModal(r);
  });
  el.grid.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" && e.key !== " ") return;
    var card = e.target.closest(".card"); if (!card) return;
    e.preventDefault();
    var r = RESORTS.find(function (x) { return x.id === card.getAttribute("data-id"); });
    if (r) openModal(r);
  });

  el.modalClose.addEventListener("click", closeModal);
  el.backdrop.addEventListener("click", function (e) { if (e.target === el.backdrop) closeModal(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !el.backdrop.hidden) closeModal(); });

  /* ---------- init ---------- */
  buildFilters();
  render();
})();
