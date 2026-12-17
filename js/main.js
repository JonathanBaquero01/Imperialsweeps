/**
 * main.js – Page rendering.
 *
 * Each renderer has a single responsibility (SRP):
 *   - Icons:          shared inline-SVG factory helpers
 *   - CasinoRenderer: casino data -> offer cards
 *   - FooterRenderer: dynamic copyright year
 *   - NewsletterForm: signup form (validation, HubSpot lead capture,
 *                     SendGrid welcome email, Scaleo postback, toast)
 */

/* ---------------------------------------------------------------- Icons */

const Icons = {
  /** @returns {string} SVG markup for a star icon. */
  star(cls = "casino-card__star") {
    return `<svg class="${cls}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
  },
};

/* -------------------------------------------------------- CasinoRenderer */

const CasinoRenderer = {
  render() {
    const container = document.getElementById("casino-list");
    if (!container) return;
    container.innerHTML = CASINOS.map((casino, index) =>
      this.card(casino, index + 1)
    ).join("");
  },

  /**
   * @param {Casino} casino
   * @param {number} rank 1-based position in the list
   * @returns {string} card HTML
   */
  card(casino, rank) {
    return `
      <article class="casino-card${rank === 1 ? " casino-card--top" : ""}">
        <span class="casino-card__rank">#${rank}</span>
        ${casino.badge ? `<span class="casino-card__badge">${casino.badge}</span>` : ""}
        <a href="${casino.url}" class="casino-card__media" target="_blank" rel="noopener sponsored">
          <img src="${casino.logo}" alt="${casino.name}" class="casino-card__logo" width="220" height="90" loading="lazy" />
        </a>
        <div class="casino-card__body">
          <div class="casino-card__header">
            <h3 class="casino-card__name">${casino.name}</h3>
            <span class="casino-card__score-pill" title="${casino.votes} Votes">
              ${Icons.star()}
              <span>${casino.score}</span>
            </span>
          </div>
          <a href="${casino.url}" class="casino-card__offer" target="_blank" rel="noopener sponsored">${casino.offer}</a>
          <p class="casino-card__tagline">${casino.tagline}</p>
          <div class="casino-card__actions">
            <a href="${casino.url}" class="btn btn--cta btn--glow" target="_blank" rel="noopener sponsored" aria-label="Get Bonus at ${casino.name}">Get Bonus</a>
          </div>
        </div>
        <p class="casino-card__terms">${casino.terms}</p>
      </article>`;
  },
};

/* ------------------------------------------------------- NewsletterForm */

// Shared SendGrid welcome-email proxy (same endpoint as sweepzkings.com)
const SENDGRID_PROXY_URL = "https://superslotz.net/sendgrid-proxy.php";

// ISO country code -> country name (fallback map for the geo APIs)
const CODE2NAME = {
  US: "United States", GB: "United Kingdom", CA: "Canada", AU: "Australia", NZ: "New Zealand", IE: "Ireland",
  DE: "Germany", FR: "France", ES: "Spain", IT: "Italy", NL: "Netherlands", SE: "Sweden", NO: "Norway", DK: "Denmark", FI: "Finland",
  PL: "Poland", PT: "Portugal", GR: "Greece", RO: "Romania", HU: "Hungary", CZ: "Czechia", SK: "Slovakia", BG: "Bulgaria", HR: "Croatia",
  SI: "Slovenia", AT: "Austria", CH: "Switzerland", BE: "Belgium", LU: "Luxembourg", MK: "North Macedonia", RS: "Serbia",
  BA: "Bosnia and Herzegovina", AL: "Albania", ME: "Montenegro", XK: "Kosovo", TR: "Turkiye", UA: "Ukraine", BR: "Brazil", MX: "Mexico",
  AR: "Argentina", CL: "Chile", CO: "Colombia", PE: "Peru", IN: "India", JP: "Japan", KR: "South Korea", SG: "Singapore", MY: "Malaysia",
  TH: "Thailand", VN: "Vietnam", PH: "Philippines", ID: "Indonesia", AE: "United Arab Emirates", SA: "Saudi Arabia", EG: "Egypt",
  ZA: "South Africa", NG: "Nigeria", KE: "Kenya", MA: "Morocco",
};

/** Resolves the visitor's country name (geo IP APIs, then browser locale). */
async function detectCountry() {
  async function tryFetch(url, pick, apiName) {
    try {
      const r = await fetch(url, { mode: "cors" });
      if (!r.ok) throw new Error("API request failed");
      const j = await r.json();
      const v = pick(j);
      if (v) return String(v).trim();
    } catch (e) {
      console.warn(apiName + " error:", e.message);
    }
    return null;
  }

  let c =
    (await tryFetch("https://ipapi.co/json/", (d) => d.country_name || d.country, "ipapi.co")) ||
    (await tryFetch("https://get.geojs.io/v1/ip/geo.json", (d) => d.country || d.country_code, "geojs.io")) ||
    (await tryFetch("https://ipwho.is/?fields=country,country_code", (d) => d.country || d.country_code, "ipwho.is"));

  if (!c) {
    const lang = (navigator.language || "").toUpperCase();
    const m = lang.match(/-([A-Z]{2})$/);
    if (m) c = CODE2NAME[m[1]] || m[1];
  }

  if (c && c.length === 2) c = CODE2NAME[c.toUpperCase()] || c;

  return c || "";
}

/** Sends the SendGrid welcome email through the shared PHP proxy. */
function sendWelcomeEmail(firstname, email) {
  fetch(SENDGRID_PROXY_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: firstname, email: email }),
  })
    .then((response) => response.json())
    .then((data) => {
      if (data.success) console.log("Welcome email sent to:", email);
      else console.warn("Welcome email failed:", data.error);
    })
    .catch((error) => console.error("Welcome email error:", error));
}

/** Shows a transient toast at the bottom of the page. */
function showToast(message) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<span class="toast-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#22c55e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg></span><span>${message}</span>`;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 4000);
}

const NewsletterForm = {
  HUBSPOT_PORTAL_ID: "45590864",
  HUBSPOT_FORM_ID: "c996318b-cff0-4a22-87d4-1ca7aae8d7ed",

  countryPromise: null,

  /** Starts the geo lookup once (lazily, so it stays off the page-load path). */
  getCountry() {
    if (!this.countryPromise) this.countryPromise = detectCountry();
    return this.countryPromise;
  },

  init() {
    const form = document.getElementById("newsletter-form");
    if (!form) return;

    // Resolve the visitor's country as soon as they start filling the form
    form.addEventListener("focusin", () => this.getCountry(), { once: true });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!this.validate()) {
        console.log("Form validation failed");
        return;
      }
      this.submit(form);
    });
  },

  /**
   * Inline validation: name is required and cannot contain numbers;
   * email is required, must be well-formed and cannot be a .gov/.edu/.org
   * address.
   */
  validate() {
    const nameInput = document.getElementById("firstname");
    const emailInput = document.getElementById("email");
    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");

    let isValid = true;

    nameInput.classList.remove("error");
    emailInput.classList.remove("error");
    nameError.style.display = "none";
    emailError.style.display = "none";

    const nameValue = nameInput.value.trim();
    const emailValue = emailInput.value.trim();

    if (!nameValue) {
      nameError.textContent = "Name is required.";
      nameError.style.display = "block";
      nameInput.classList.add("error");
      isValid = false;
    } else if (/\d/.test(nameValue)) {
      nameError.textContent = "Name cannot contain numbers.";
      nameError.style.display = "block";
      nameInput.classList.add("error");
      isValid = false;
    }

    if (!emailValue) {
      emailError.textContent = "Email is required.";
      emailError.style.display = "block";
      emailInput.classList.add("error");
      isValid = false;
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailValue)) {
        emailError.textContent = "Please enter a valid email address.";
        emailError.style.display = "block";
        emailInput.classList.add("error");
        isValid = false;
      } else {
        const lowerEmail = emailValue.toLowerCase();
        if (lowerEmail.endsWith(".gov") || lowerEmail.endsWith(".edu") || lowerEmail.endsWith(".org")) {
          emailError.textContent = "Personal email addresses only (.gov, .edu, and .org are not allowed).";
          emailError.style.display = "block";
          emailInput.classList.add("error");
          isValid = false;
        }
      }
    }

    return isValid;
  },

  /**
   * Posts the lead to HubSpot through a hidden iframe (avoids CORS), then
   * sends the SendGrid welcome email, fires the Scaleo conversion postback
   * (needs a stored click_id) and shows the success UI.
   */
  async submit(form) {
    const firstname = document.getElementById("firstname").value.trim();
    const email = document.getElementById("email").value.trim();
    const submitBtn = form.querySelector(".newsletter__submit");

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Submitting...";
      submitBtn.style.opacity = "0.6";
      submitBtn.style.cursor = "not-allowed";
    }

    let iframe = document.getElementById("hubspot-iframe");
    if (!iframe) {
      iframe = document.createElement("iframe");
      iframe.id = "hubspot-iframe";
      iframe.name = "hubspot-iframe";
      iframe.style.display = "none";
      document.body.appendChild(iframe);
    }

    const tempForm = document.createElement("form");
    tempForm.action = `https://forms.hubspot.com/uploads/form/v2/${this.HUBSPOT_PORTAL_ID}/${this.HUBSPOT_FORM_ID}`;
    tempForm.method = "POST";
    tempForm.target = "hubspot-iframe";
    tempForm.style.display = "none";

    const fullURL = window.location.href;
    const fields = {
      firstname: firstname,
      email: email,
      country: await this.getCountry(),
      first_page_seen: fullURL,
      page_uri: fullURL,
    };

    const clickId = getCookie("click_id");
    const source = getCookie("source") || getCookie("src") || getCookie("sub_id1");
    const sourceCampaign = getCookie("src_cam") || getCookie("sub_id2");

    if (clickId) fields.click_id = clickId;
    if (source) fields.traffic_source = source;
    if (sourceCampaign) fields.traffic_campaign = sourceCampaign;

    Object.keys(fields).forEach((key) => {
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = key;
      input.value = fields[key];
      tempForm.appendChild(input);
    });

    const hsContext = { pageUri: fullURL, pageName: document.title };
    const hsCtxInput = document.createElement("input");
    hsCtxInput.type = "hidden";
    hsCtxInput.name = "hs_context";
    hsCtxInput.value = JSON.stringify(hsContext);
    tempForm.appendChild(hsCtxInput);

    document.body.appendChild(tempForm);
    tempForm.submit();

    setTimeout(() => document.body.removeChild(tempForm), 1000);

    sendWelcomeEmail(firstname, email);
    Tracking.firePostback();

    showToast("You're subscribed! Check your inbox for the latest bonuses.");

    if (submitBtn) {
      submitBtn.textContent = "\u2713 Subscribed";
      submitBtn.style.background = "#22c55e";
      submitBtn.style.opacity = "1";
      submitBtn.style.cursor = "default";
    }
  },
};

/* -------------------------------------------------------- FooterRenderer */

const FooterRenderer = {
  render() {
    const el = document.getElementById("copyright-year");
    if (el) el.textContent = new Date().getFullYear();
  },
};

/* -------------------------------------------------------------- Bootstrap */

document.addEventListener("DOMContentLoaded", () => {
  CasinoRenderer.render();
  FooterRenderer.render();
  NewsletterForm.init();
  Tracking.init();
});