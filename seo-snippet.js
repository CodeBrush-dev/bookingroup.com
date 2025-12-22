// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.bookingroup.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.bookinlanduse.com/","title_tag":"Land Use Portland | Bookin Land Use + Planning","meta_description":"Land Use Portland consultants offering planning services, land use entitlements, zoning requirements, environmental review and project management to guide development review across Portland."},{"page_url":"https://www.bookinlanduse.com/planning-services-portland","title_tag":"Planning Services Portland | Bookin Land Use + Planning","meta_description":"Planning Services Portland: site research Portland, due diligence Portland, zoning ordinances Portland and community planning Portland to streamline development review and approvals."},{"page_url":"https://www.bookinlanduse.com/land-use-entitlements","title_tag":"Land Use Entitlements Portland | Bookin Land Use + Planning","meta_description":"Land Use Entitlements Portland: conditional use Portland, land division Portland, environmental review Portland and design review representation to secure approvals."},{"page_url":"https://www.bookinlanduse.com/project-management-portland","title_tag":"Project Management Portland | Bookin Land Use + Planning","meta_description":"Project Management Portland: interdisciplinary coordination, site research Portland and due diligence Portland to manage development review, consultants and city processes on time and on budget."},{"page_url":"https://www.bookinlanduse.com/about-urban-planning-portland","title_tag":"Urban Planning Portland | Bookin Land Use + Planning","meta_description":"Urban Planning Portland experts providing community planning Portland, zoning requirements Portland and land use entitlements Portland to guide complex development projects."},{"page_url":"https://www.bookinlanduse.com/contact","title_tag":"Contact Land Use Portland | Bookin Land Use + Planning","meta_description":"Contact Bookin Land Use + Planning for Land Use Portland planning services, project management Portland and guidance on zoning requirements Portland and development review."}],"keywords":["Land Use Portland","Planning Services Portland","Land Use Entitlements Portland","Project Management Portland","Zoning Requirements Portland","Development Review Portland","Conditional Use Portland","Environmental Review Portland","Land Division Portland","Site Research Portland","Due Diligence Portland","Zoning Ordinances Portland","Community Planning Portland","Urban Planning Portland"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "The Bookin Group",
  "alternateName": "Bookin Land Use + Planning",
  "url": "https://www.bookinlanduse.com/",
  "logo": "https://www.bookinlanduse.com/quality_auto/logo-on-transparent-background.png",
  "image": "https://www.bookinlanduse.com/quality_auto/29bca8_a952277f3daf40e69d62e5bd641def4a~mv2_d_2800_1869_s_2.jpg",
  "description": "Bookin Land Use + Planning moves projects from concept to approval. With decades of experience managing planning projects across the Portland region, we assist both public and private clients in understanding zoning requirements and navigating development review with clarity and confidence.",
  "foundingDate": "1990",
  "founder": {
    "@type": "Person",
    "name": "Beverly Bookin, AICP"
  },
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "745 NW Hoyt St. #5961",
    "addressLocality": "Portland",
    "addressRegion": "OR",
    "postalCode": "97208",
    "addressCountry": "US"
  },
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "email": "cleek@bookingroup.com"
    },
    {
      "@type": "ContactPoint",
      "email": "hagerman@bookingroup.com"
    }
  ],
  "areaServed": {
    "@type": "Place",
    "name": "Portland, Oregon"
  },
  "service": [
    {
      "@type": "Service",
      "name": "Project Management",
      "description": "Head up interdisciplinary teams for complex projects, assemble project teams and deliver projects on time and on budget."
    },
    {
      "@type": "Service",
      "name": "Planning Services",
      "description": "Help public and private-sector clients navigate the land use planning process — from preliminary research to final approval, coordinating technical studies and outreach."
    },
    {
      "@type": "Service",
      "name": "Land Use Reviews & Entitlements",
      "description": "Manage the entire review process from application to approval, prepare narratives, represent clients at public hearings, and coordinate with jurisdiction staff."
    },
    {
      "@type": "Service",
      "name": "Site Research & Due Diligence",
      "description": "Assessment of site characteristics, zoning requirements and development potential, producing detailed reports outlining issues, timelines, and costs."
    },
    {
      "@type": "Service",
      "name": "Policy Analysis",
      "description": "Monitor potential changes to development codes and zoning ordinances and provide strategic insights, written analysis, and testimony."
    },
    {
      "@type": "Service",
      "name": "Advocacy",
      "description": "Provide advocacy through participation on advisory boards and panels and representing client interests in planning and policy discussions."
    }
  ]
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
