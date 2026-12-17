/**
 * tracking.js – Scaleo affiliate tracking.
 *
 * Responsibilities:
 *   - Cookies:        small get/set helpers
 *   - captureURLParams: store click_id / source / src_cam etc. from the
 *                       landing URL into cookies (30 days)
 *   - Tracking.resolveOfferUrl: fill {source}/{src_cam}/{click_id} macros
 *                       and rewrite the affiliate ID in offer links
 *   - Tracking.init:   rewrite rendered offer links with stored tracking
 *   - Tracking.firePostback: Scaleo conversion postback (fired on
 *                       newsletter signup when a click_id was captured)
 */

/* --------------------------------------------------------------- Cookies */

function setCookie(name, value, days) {
  const expires = days ? `; expires=${new Date(Date.now() + days * 864e5).toUTCString()}` : "";
  document.cookie = `${name}=${encodeURIComponent(value)}${expires}; path=/`;
}

function getCookie(name) {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return decodeURIComponent(parts.pop().split(";").shift());
  return null;
}

/* ------------------------------------------------- URL parameter capture */

(function captureURLParams() {
  console.log("[tracking] Starting URL parameter capture...");

  try {
    const urlParams = new URLSearchParams(window.location.search);
    console.log("[tracking] Full URL:", window.location.href);
    console.log("[tracking] Search params:", window.location.search);

    const clickId = urlParams.get("click_id") || urlParams.get("clickid") || urlParams.get("CID");
    console.log("[tracking] Looking for click_id...");
    console.log("  - click_id:", urlParams.get("click_id"));
    console.log("  - clickid:", urlParams.get("clickid"));
    console.log("  - CID:", urlParams.get("CID"));
    console.log("  - Final clickId value:", clickId);

    if (clickId) {
      setCookie("click_id", clickId, 30);
      console.log("[tracking] Successfully set click_id cookie:", clickId);
      console.log("[tracking] Verify click_id cookie:", getCookie("click_id"));
    } else {
      console.warn("[tracking] No click_id found in URL parameters");
    }

    const paramsToCapture = [
      "affiliate_id", "offer_id", "sub_id1", "sub_id2", "sub_id3",
      "snippet", "SID", "source", "src_cam", "src", "aff_param1",
    ];

    paramsToCapture.forEach((param) => {
      const value = urlParams.get(param);
      if (value) {
        setCookie(param, value, 30);
        console.log(`[tracking] Captured ${param}:`, value);
      }
    });

    console.log("[tracking] All cookies:", document.cookie);
  } catch (error) {
    console.error("[tracking] Error in captureURLParams:", error);
  }
})();

/* -------------------------------------------------------------- Tracking */

const Tracking = {
  POSTBACK_TOKEN: "5e9d64ff",

  /**
   * Replace the hardcoded a= (affiliate) in Scaleo links with the original
   * publisher's ID passed by Scaleo via aff_param1 on the landing URL.
   * @param {string} url
   * @returns {string}
   */
  applyAffiliateId(url) {
    const affId = getCookie("aff_param1") || getCookie("affiliate_id");
    if (!affId || !/^\d+$/.test(affId)) return url; // numeric only; ignore missing/unresolved macros
    return (url || "").replace(/([?&])a=\d+/, "$1a=" + affId);
  },

  /**
   * Resolve tracking macros in a Scaleo offer URL using stored cookies.
   * @param {string} href
   * @returns {string}
   */
  resolveOfferUrl(href) {
    const url = this.applyAffiliateId(href || "");
    const source = getCookie("source") || getCookie("src") || getCookie("sub_id1") || "";
    const srcCam = getCookie("src_cam") || getCookie("sub_id2") || "";
    const clickId = getCookie("click_id") || "";
    return url
      .replace("{source}", encodeURIComponent(source))
      .replace("{src_cam}", encodeURIComponent(srcCam))
      .replace("{click_id}", encodeURIComponent(clickId));
  },

  /** Fire the Scaleo conversion postback (needs a stored click_id). */
  firePostback() {
    const clickId = getCookie("click_id");

    if (!clickId) {
      console.warn("[tracking] No click_id found in cookies. Postback not fired.");
      return;
    }

    const postbackUrl = `https://wisekapital.scaletrk.com/track/conv?click_id=${clickId}&token=${this.POSTBACK_TOKEN}`;

    console.log("[tracking] Firing Scaleo postback:", postbackUrl);

    fetch(postbackUrl, { method: "GET", mode: "no-cors" })
      .then(() => console.log("[tracking] Scaleo postback fired successfully"))
      .catch((error) => console.error("[tracking] Scaleo postback error:", error));

    const img = new Image();
    img.src = postbackUrl;
  },

  /**
   * Rewrite all rendered Scaleo offer links (affiliate ID + tracking macros)
   * so middle-click / open-in-new-tab also carries the right attribution.
   * Call after the casino cards have been rendered.
   */
  init() {
    document.querySelectorAll('a[href*="scaletrk.com"]').forEach((a) => {
      a.setAttribute("href", this.resolveOfferUrl(a.getAttribute("href")));
    });
    console.log("[tracking] Scaleo offer links rewritten with stored tracking values");
  },
};
