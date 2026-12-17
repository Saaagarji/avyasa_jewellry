/* AVYASA storefront behaviour. No dependencies. */
(() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const cfg = window.avyasa || { routes: { cart: "/cart", cartAdd: "/cart/add", cartChange: "/cart/change" }, cartType: "page" };

  /* ---------- Focus trap helpers ---------- */
  let lastFocus = null;
  const focusables = (root) => $$('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select, textarea, [tabindex]:not([tabindex="-1"])', root).filter((el) => el.offsetParent !== null);
  const trap = (root) => (e) => {
    if (e.key !== "Tab") return;
    const f = focusables(root);
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  };

  const openLayer = (layer, trigger) => {
    if (!layer) return;
    lastFocus = trigger || document.activeElement;
    layer.classList.add("is-open");
    layer.setAttribute("aria-hidden", "false");
    document.body.classList.add("drawer-open");
    layer._trap = trap(layer);
    layer.addEventListener("keydown", layer._trap);
    $$("[aria-controls='" + layer.id + "']").forEach((b) => b.setAttribute("aria-expanded", "true"));
    window.setTimeout(() => focusables(layer)[0]?.focus(), 60);
  };
  const closeLayer = (layer) => {
    if (!layer || !layer.classList.contains("is-open")) return;
    layer.classList.remove("is-open");
    layer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("drawer-open");
    if (layer._trap) layer.removeEventListener("keydown", layer._trap);
    $$("[aria-controls='" + layer.id + "']").forEach((b) => b.setAttribute("aria-expanded", "false"));
    lastFocus?.focus?.();
  };

  /* ---------- Sticky header ---------- */
  const initHeader = () => {
    const header = $("[data-site-header]");
    if (!header) return;
    const section = header.closest(".shopify-section-group-header-group") || header.parentElement;
    let spacer = null;
    let frame = 0;
    const update = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        const stick = window.scrollY > 140;
        header.classList.toggle("is-scrolled", window.scrollY > 24);
        if (stick && !section.classList.contains("site-header-section--fixed")) {
          spacer = document.createElement("div");
          spacer.setAttribute("aria-hidden", "true");
          spacer.style.height = section.getBoundingClientRect().height + "px";
          section.after(spacer);
          section.classList.add("site-header-section--fixed");
        } else if (!stick && section.classList.contains("site-header-section--fixed")) {
          section.classList.remove("site-header-section--fixed");
          spacer?.remove();
          spacer = null;
        }
        frame = 0;
      });
    };
    window.addEventListener("scroll", update, { passive: true });
    update();

    // Keyboard support for mega menus
    $$(".desktop-nav__item").forEach((item) => {
      item.addEventListener("keydown", (e) => { if (e.key === "Escape") { item.classList.remove("is-open"); $(".desktop-nav__link", item)?.focus(); } });
      item.addEventListener("focusout", (e) => { if (!item.contains(e.relatedTarget)) item.classList.remove("is-open"); });
    });
  };

  /* ---------- Mobile drawer ---------- */
  const initDrawers = () => {
    document.addEventListener("click", (e) => {
      const opener = e.target.closest("[data-drawer-open]");
      if (opener) { e.preventDefault(); openLayer(document.getElementById(opener.dataset.drawerOpen), opener); return; }
      const closer = e.target.closest("[data-drawer-close]");
      if (closer) closeLayer(closer.closest("[data-drawer]"));
    });
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      $$("[data-drawer].is-open, [data-cart-drawer].is-open").forEach(closeLayer);
      closeSearch();
      closeLightbox();
    });
  };

  /* ---------- Search drawer ---------- */
  const searchDrawer = () => $("#SearchDrawer");
  const closeSearch = () => {
    const d = searchDrawer();
    if (!d || d.hidden) return;
    d.hidden = true;
    $$("[data-search-toggle]").forEach((b) => b.setAttribute("aria-expanded", "false"));
  };
  const initSearchToggle = () => {
    document.addEventListener("click", (e) => {
      const t = e.target.closest("[data-search-toggle]");
      const d = searchDrawer();
      if (t && d) {
        e.preventDefault();
        const willOpen = d.hidden;
        d.hidden = !willOpen;
        $$("[data-search-toggle]").forEach((b) => b.setAttribute("aria-expanded", String(willOpen)));
        if (willOpen) $("input[type='search']", d)?.focus();
        return;
      }
      if (e.target.closest("[data-search-close]")) closeSearch();
    });
  };

  /* ---------- Predictive search ---------- */
  const initPredictive = (root = document) => {
    $$("[data-predictive-search]", root).forEach((form) => {
      const input = $('input[name="q"]', form);
      const results = $("[data-predictive-results]", form);
      if (!input || !results || form._predictive) return;
      form._predictive = true;
      let timer;
      let ctrl;
      const close = () => { results.replaceChildren(); results.hidden = true; input.setAttribute("aria-expanded", "false"); };
      input.addEventListener("input", () => {
        clearTimeout(timer);
        const q = input.value.trim();
        if (q.length < 2) return close();
        timer = setTimeout(async () => {
          ctrl?.abort();
          ctrl = new AbortController();
          const url = new URL(form.dataset.predictiveUrl, location.origin);
          url.searchParams.set("q", q);
          url.searchParams.set("resources[type]", "product,collection");
          url.searchParams.set("resources[limit]", "6");
          url.searchParams.set("resources[options][unavailable_products]", "last");
          try {
            const res = await fetch(url, { headers: { Accept: "application/json" }, signal: ctrl.signal });
            if (!res.ok) throw new Error("search");
            const data = await res.json();
            const products = data.resources?.results?.products || [];
            const collections = data.resources?.results?.collections || [];
            const frag = document.createDocumentFragment();
            collections.slice(0, 3).forEach((c) => {
              const a = document.createElement("a");
              a.className = "predictive-search__result";
              a.href = c.url;
              a.setAttribute("role", "option");
              a.textContent = "Collection · " + c.title;
              frag.append(a);
            });
            products.forEach((p) => {
              const a = document.createElement("a");
              a.className = "predictive-search__result";
              a.href = p.url;
              a.setAttribute("role", "option");
              if (p.featured_image?.url) {
                const img = document.createElement("img");
                img.src = p.featured_image.url + (p.featured_image.url.includes("?") ? "&" : "?") + "width=120";
                img.alt = "";
                img.loading = "lazy";
                a.append(img);
              }
              const span = document.createElement("span");
              span.textContent = p.title;
              a.append(span);
              frag.append(a);
            });
            if (!products.length && !collections.length) {
              const p = document.createElement("p");
              p.className = "predictive-search__empty";
              p.textContent = form.dataset.emptyMessage || "No results";
              frag.append(p);
            }
            results.replaceChildren(frag);
            results.hidden = false;
            input.setAttribute("aria-expanded", "true");
          } catch (err) {
            if (err.name !== "AbortError") close();
          }
        }, 200);
      });
      input.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
      document.addEventListener("click", (e) => { if (!form.contains(e.target)) close(); });
    });
  };

  /* ---------- Marquee ---------- */
  const initMarquee = () => {
    $$("[data-marquee]").forEach((m) => {
      const t = $("[data-marquee-toggle]", m);
      if (!t) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) { m.classList.add("is-paused"); t.setAttribute("aria-pressed", "true"); t.setAttribute("aria-label", t.dataset.playLabel); }
      t.addEventListener("click", () => {
        const paused = m.classList.toggle("is-paused");
        t.setAttribute("aria-pressed", String(paused));
        t.setAttribute("aria-label", paused ? t.dataset.playLabel : t.dataset.pauseLabel);
      });
    });
  };

  /* ---------- Collection sort ---------- */
  const initSort = () => $$("[data-sort-by]").forEach((s) => s.addEventListener("change", () => s.form?.requestSubmit()));

  /* ---------- Recommendations ---------- */
  const initRecommendations = () => {
    $$("[data-product-recommendations]").forEach((c) => {
      const load = async () => {
        try {
          const res = await fetch(new URL(c.dataset.url, location.origin));
          if (!res.ok) throw new Error();
          const html = new DOMParser().parseFromString(await res.text(), "text/html");
          const next = $("[data-product-recommendations]", html);
          if (next && $(".product-card", next)) c.replaceWith(next); else c.remove();
        } catch { c.remove(); }
      };
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((en) => { if (en.some((x) => x.isIntersecting)) { io.disconnect(); load(); } }, { rootMargin: "300px" });
        io.observe(c);
      } else load();
    });
  };

  /* ---------- Product gallery ---------- */
  let lightboxSources = [];
  let lightboxIndex = 0;
  const lightbox = () => $("[data-lightbox]");
  const showLightbox = (i) => {
    const lb = lightbox();
    if (!lb || !lightboxSources.length) return;
    lightboxIndex = (i + lightboxSources.length) % lightboxSources.length;
    const img = $("[data-lightbox-img]", lb);
    img.src = lightboxSources[lightboxIndex].src;
    img.alt = lightboxSources[lightboxIndex].alt;
    lb.classList.remove("is-zoomed");
  };
  const closeLightbox = () => {
    const lb = lightbox();
    if (!lb || lb.hidden) return;
    lb.hidden = true;
    document.body.classList.remove("drawer-open");
    lastFocus?.focus?.();
  };
  const initGallery = (root = document) => {
    $$("[data-gallery]", root).forEach((g) => {
      const track = $("[data-gallery-track]", g);
      if (!track) return;
      const slides = $$(".product-gallery__slide", track);
      const thumbs = $$("[data-gallery-thumb]", g);
      const counter = $("[data-gallery-current]", g);
      const go = (i) => {
        const idx = Math.max(0, Math.min(slides.length - 1, i));
        track.scrollTo({ left: slides[idx].offsetLeft, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      };
      const current = () => Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
      let raf = 0;
      track.addEventListener("scroll", () => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          const i = current();
          if (counter) counter.textContent = String(i + 1);
          thumbs.forEach((t, n) => t.setAttribute("aria-current", String(n === i)));
        });
      }, { passive: true });
      thumbs.forEach((t) => t.addEventListener("click", () => go(Number(t.dataset.galleryThumb))));
      $("[data-gallery-prev]", g)?.addEventListener("click", () => go(current() - 1));
      $("[data-gallery-next]", g)?.addEventListener("click", () => go(current() + 1));
      track.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") { e.preventDefault(); go(current() + 1); }
        if (e.key === "ArrowLeft") { e.preventDefault(); go(current() - 1); }
      });
      const zoomable = slides.filter((s) => s.dataset.zoomSrc);
      zoomable.forEach((s, n) => {
        s.setAttribute("tabindex", "0");
        s.setAttribute("role", "button");
        s.setAttribute("aria-label", "Zoom image " + (n + 1));
        const open = () => {
          lightboxSources = zoomable.map((z) => ({ src: z.dataset.zoomSrc, alt: $("img", z)?.alt || "" }));
          const lb = lightbox();
          if (!lb) return;
          lastFocus = s;
          lb.hidden = false;
          document.body.classList.add("drawer-open");
          showLightbox(n);
          $("[data-lightbox-close]", lb)?.focus();
        };
        s.addEventListener("click", open);
        s.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
      });
      // Jump to the selected variant's media
      const selected = g.closest("[data-product-section]")?.dataset.selectedMedia;
      if (selected) { const i = slides.findIndex((s) => s.dataset.mediaId === selected); if (i > 0) track.scrollLeft = slides[i].offsetLeft; }
    });
  };
  const initLightbox = () => {
    const lb = lightbox();
    if (!lb || lb._init) return;
    lb._init = true;
    lb._trap = trap(lb);
    lb.addEventListener("keydown", (e) => {
      lb._trap(e);
      if (e.key === "ArrowRight") showLightbox(lightboxIndex + 1);
      if (e.key === "ArrowLeft") showLightbox(lightboxIndex - 1);
    });
    $("[data-lightbox-close]", lb)?.addEventListener("click", closeLightbox);
    $("[data-lightbox-prev]", lb)?.addEventListener("click", () => showLightbox(lightboxIndex - 1));
    $("[data-lightbox-next]", lb)?.addEventListener("click", () => showLightbox(lightboxIndex + 1));
    $("[data-lightbox-stage]", lb)?.addEventListener("click", (e) => {
      if (e.target.tagName !== "IMG") { closeLightbox(); return; }
      lb.classList.toggle("is-zoomed");
    });
  };

  /* ---------- Quantity steppers on PDP ---------- */
  const initQty = (root = document) => {
    $$(".quantity", root).forEach((q) => {
      if (q._init || q.closest("[data-line]")) return;
      q._init = true;
      const input = $("input", q);
      $("[data-qty-minus]", q)?.addEventListener("click", () => { input.value = Math.max(1, Number(input.value || 1) - 1); });
      $("[data-qty-plus]", q)?.addEventListener("click", () => { input.value = Number(input.value || 1) + 1; });
    });
  };

  /* ---------- Sticky add to cart ---------- */
  const initStickyAtc = (root = document) => {
    const bar = $("[data-sticky-atc]", root);
    const btn = $("[data-add-button]", root);
    if (!bar || !btn || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([en]) => {
      const show = !en.isIntersecting && en.boundingClientRect.top < 0;
      bar.classList.toggle("is-visible", show);
      bar.setAttribute("aria-hidden", String(!show));
      $("button", bar).tabIndex = show ? 0 : -1;
    });
    io.observe(btn);
  };

  /* ---------- Variant picker (Section Rendering, high-variant safe) ---------- */
  const initVariantPicker = (root = document) => {
    $$("[data-option-value-selectors]", root).forEach((picker) => {
      picker.addEventListener("change", async (event) => {
        const input = event.target.closest('input[type="radio"][data-option-value-id]');
        if (!input) return;
        const product = picker.closest("[data-product-section]");
        const sectionId = picker.dataset.sectionId;
        const values = $$('input[type="radio"]:checked', picker).map((i) => i.dataset.optionValueId);
        const productUrl = input.dataset.productUrl || product.dataset.productUrl;
        const req = new URL(productUrl, location.origin);
        req.searchParams.set("section_id", sectionId);
        req.searchParams.set("option_values", values.join(","));
        const submit = $('button[name="add"]', product);
        const err = $("[data-variant-error]", product);
        if (submit) submit.disabled = true;
        if (err) err.hidden = true;
        try {
          const res = await fetch(req);
          if (!res.ok) throw new Error();
          const html = new DOMParser().parseFromString(await res.text(), "text/html");
          const next = $("[data-product-section]", html);
          if (!next) throw new Error();
          const nextUrl = new URL(productUrl, location.origin);
          nextUrl.searchParams.set("option_values", values.join(","));
          history.replaceState({}, "", nextUrl);
          const nextLightbox = $("[data-lightbox]", html);
          product.replaceWith(next);
          if (nextLightbox && !lightbox()) document.body.append(nextLightbox);
          initProduct(next);
          $("#" + CSS.escape(input.id))?.focus();
        } catch {
          if (submit) submit.disabled = true;
          if (err) err.hidden = false;
        }
      });
    });
  };

  /* ---------- Cart ---------- */
  const updateCount = (count) => $$("[data-cart-count]").forEach((c) => { c.textContent = count; c.dataset.count = count; });
  const renderDrawer = async (sectionsHtml) => {
    let html = sectionsHtml?.["cart-drawer"];
    if (!html) {
      const res = await fetch(location.pathname + "?sections=cart-drawer");
      html = (await res.json())["cart-drawer"];
    }
    const doc = new DOMParser().parseFromString(html, "text/html");
    const next = $("[data-cart-drawer-content]", doc);
    const cur = $("[data-cart-drawer-content]");
    if (next && cur) cur.replaceWith(next);
  };
  const refreshCartPage = async () => {
    const page = $("[data-cart-page]");
    if (!page) return;
    const res = await fetch(cfg.routes.cart);
    const doc = new DOMParser().parseFromString(await res.text(), "text/html");
    const next = $("[data-cart-page]", doc);
    if (next) page.replaceWith(next);
  };
  const cartDrawer = () => $("[data-cart-drawer]");
  const changeLine = async (line, quantity) => {
    const scope = $("[data-cart-page]") || cartDrawer();
    scope?.classList.add("is-updating");
    try {
      const res = await fetch(cfg.routes.cartChange + ".js", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ line, quantity, sections: "cart-drawer", sections_url: location.pathname }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.description || "Cart update failed");
      updateCount(data.item_count);
      if (cartDrawer()) await renderDrawer(data.sections);
      await refreshCartPage();
    } catch (e) {
      alert(e.message);
    } finally {
      ($("[data-cart-page]") || cartDrawer())?.classList.remove("is-updating");
    }
  };
  const initCart = () => {
    document.addEventListener("click", (e) => {
      const opener = e.target.closest("[data-cart-open]");
      if (opener && cartDrawer() && cfg.cartType === "drawer") { e.preventDefault(); openLayer(cartDrawer(), opener); return; }
      if (e.target.closest("[data-cart-close]")) { closeLayer(cartDrawer()); return; }
      const rm = e.target.closest("[data-cart-remove]");
      if (rm) { e.preventDefault(); changeLine(Number(rm.dataset.cartRemove), 0); return; }
      const step = e.target.closest("[data-cart-qty]");
      if (step) {
        const line = Number(step.dataset.cartQty);
        const input = step.parentElement.querySelector("[data-cart-input]");
        const q = Math.max(0, Number(input.value || 0) + Number(step.dataset.qtyDelta));
        input.value = q;
        changeLine(line, q);
      }
    });
    document.addEventListener("change", (e) => {
      const input = e.target.closest("[data-cart-input]");
      if (input) changeLine(Number(input.dataset.cartInput), Math.max(0, Number(input.value || 0)));
    });

    // AJAX add to cart (product form + quick add) when the drawer is enabled
    document.addEventListener("submit", async (e) => {
      const form = e.target.closest('form[action*="/cart/add"]');
      if (!form || cfg.cartType !== "drawer" || !cartDrawer()) return;
      if (e.submitter && e.submitter.name !== "add" && !e.submitter.closest(".sticky-atc")) return;
      e.preventDefault();
      const btn = e.submitter || $('button[name="add"]', form);
      const errorBox = $("[data-cart-error]", form);
      if (errorBox) errorBox.hidden = true;
      btn?.setAttribute("aria-busy", "true");
      if (btn) btn.disabled = true;
      try {
        const fd = new FormData(form);
        fd.append("sections", "cart-drawer");
        fd.append("sections_url", location.pathname);
        const res = await fetch(cfg.routes.cartAdd + ".js", { method: "POST", headers: { Accept: "application/json" }, body: fd });
        const data = await res.json();
        if (!res.ok || data.status) throw new Error(data.description || data.message || "Could not add to bag");
        await renderDrawer(data.sections);
        const cart = await (await fetch(cfg.routes.cart + ".js")).json();
        updateCount(cart.item_count);
        openLayer(cartDrawer(), btn);
      } catch (err) {
        if (errorBox) { errorBox.textContent = err.message; errorBox.hidden = false; } else alert(err.message);
      } finally {
        btn?.removeAttribute("aria-busy");
        if (btn) btn.disabled = false;
      }
    });
  };

  /* ---------- Videos: pause off-screen, toggle ---------- */
  const initVideos = () => {
    const vids = $$("video[autoplay]");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => entries.forEach((en) => {
        const v = en.target;
        if (v.dataset.userPaused) return;
        if (en.isIntersecting && !matchMedia("(prefers-reduced-motion: reduce)").matches) v.play().catch(() => {}); else v.pause();
      }), { threshold: 0.2 });
      vids.forEach((v) => io.observe(v));
    }
    document.addEventListener("click", (e) => {
      const b = e.target.closest("[data-video-toggle]");
      if (!b) return;
      const v = b.parentElement.querySelector("video");
      if (!v) return;
      if (v.paused) { v.play(); delete v.dataset.userPaused; b.setAttribute("aria-label", "Pause video"); }
      else { v.pause(); v.dataset.userPaused = "1"; b.setAttribute("aria-label", "Play video"); }
    });
  };

  /* ---------- Reveal on scroll ---------- */
  const initReveal = () => {
    if (!document.body.classList.contains("has-reveal") || !("IntersectionObserver" in window)) return;
    const targets = $$("#MainContent .shopify-section:not(:first-child) .section-heading, #MainContent .shopify-section:not(:first-child) .edit-feature__grid, #MainContent .shopify-section:not(:first-child) .category-rail, #MainContent .shopify-section:not(:first-child) .mosaic, #MainContent .shopify-section:not(:first-child) .editorial-split__grid, #MainContent .shopify-section:not(:first-child) .brand-story");
    const io = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px" });
    targets.forEach((t) => { if (t.getBoundingClientRect().top > innerHeight) { t.classList.add("reveal"); io.observe(t); } });
    // Safety net: never leave content hidden (e.g. print, full-page capture, slow observers)
    const revealAll = () => targets.forEach((t) => t.classList.add("is-visible"));
    window.addEventListener("beforeprint", revealAll);
    window.addEventListener("load", () => setTimeout(() => {
      targets.forEach((t) => { const r = t.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) t.classList.add("is-visible"); });
    }, 400));
  };

  // ---------------------------------------------------------------- hero slider
  const initHeroSlider = (root) => {
    (root || document).querySelectorAll("[data-hero-slider]").forEach((slider) => {
      if (slider.dataset.heroReady === "1") return;
      const slides = Array.from(slider.querySelectorAll("[data-hero-slide]"));
      if (slides.length < 2) return;
      slider.dataset.heroReady = "1";
      const dots = Array.from(slider.querySelectorAll("[data-hero-dot]"));
      const reduce = matchMedia("(prefers-reduced-motion: reduce)");
      const delay = Math.max(4000, parseInt(slider.dataset.interval, 10) || 6000);
      let index = slides.findIndex((s) => s.classList.contains("is-active"));
      if (index < 0) index = 0;
      let timer = null;

      const show = (next) => {
        const to = (next + slides.length) % slides.length;
        if (to === index) return;
        slides.forEach((slide, i) => {
          const on = i === to;
          slide.classList.toggle("is-active", on);
          if (on) slide.removeAttribute("aria-hidden"); else slide.setAttribute("aria-hidden", "true");
          slide.querySelectorAll("a").forEach((a) => { if (on) a.removeAttribute("tabindex"); else a.setAttribute("tabindex", "-1"); });
        });
        dots.forEach((dot, i) => {
          dot.classList.toggle("is-active", i === to);
          dot.setAttribute("aria-selected", i === to ? "true" : "false");
        });
        index = to;
      };

      const stop = () => { if (timer) { clearInterval(timer); timer = null; } };
      const start = () => {
        stop();
        if (slider.dataset.autoplay !== "true" || reduce.matches || document.hidden) return;
        timer = setInterval(() => show(index + 1), delay);
      };
      const restart = () => { stop(); start(); };

      const prev = slider.querySelector("[data-hero-prev]");
      const next = slider.querySelector("[data-hero-next]");
      if (prev) prev.addEventListener("click", () => { show(index - 1); restart(); });
      if (next) next.addEventListener("click", () => { show(index + 1); restart(); });
      dots.forEach((dot) => dot.addEventListener("click", () => { show(parseInt(dot.dataset.index, 10) || 0); restart(); }));

      slider.addEventListener("mouseenter", stop);
      slider.addEventListener("mouseleave", start);
      slider.addEventListener("focusin", stop);
      slider.addEventListener("focusout", (e) => { if (!slider.contains(e.relatedTarget)) start(); });
      slider.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") { show(index - 1); restart(); }
        if (e.key === "ArrowRight") { show(index + 1); restart(); }
      });
      document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
      if (reduce.addEventListener) reduce.addEventListener("change", restart);

      let startX = null;
      slider.addEventListener("touchstart", (e) => { startX = e.changedTouches[0].clientX; stop(); }, { passive: true });
      slider.addEventListener("touchend", (e) => {
        if (startX === null) return;
        const dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 45) show(dx < 0 ? index + 1 : index - 1);
        startX = null;
        start();
      }, { passive: true });

      start();
    });
  };

  const initProduct = (root) => { initGallery(root); initQty(root); initStickyAtc(root); initVariantPicker(root); };

  document.addEventListener("DOMContentLoaded", () => {
    initHeader();
    initDrawers();
    initSearchToggle();
    initPredictive();
    initMarquee();
    initHeroSlider(document);
    initSort();
    initRecommendations();
    initLightbox();
    initProduct(document);
    initCart();
    initVideos();
    initReveal();
  });

  // Theme editor: re-run initialisers when sections reload
  document.addEventListener("shopify:section:load", (e) => { initPredictive(e.target); initProduct(e.target); initLightbox(); initHeroSlider(e.target); });
})();
