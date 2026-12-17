document.addEventListener("DOMContentLoaded", () => {
  const siteHeader = document.querySelector("[data-site-header]");
  if (siteHeader) {
    const headerSection = siteHeader.closest(".shopify-section-group-header-group") || siteHeader.parentElement;
    let headerSpacer;
    let scrollFrame = 0;
    const updateHeader = () => {
      if (scrollFrame) return;
      scrollFrame = window.requestAnimationFrame(() => {
        const shouldStick = window.scrollY > 24;
        siteHeader.classList.toggle("is-scrolled", shouldStick);
        if (shouldStick && headerSection && !headerSection.classList.contains("site-header-section--fixed")) {
          headerSpacer = document.createElement("div");
          headerSpacer.className = "site-header-spacer";
          headerSpacer.setAttribute("aria-hidden", "true");
          headerSpacer.style.height = `${headerSection.getBoundingClientRect().height}px`;
          headerSection.parentNode.insertBefore(headerSpacer, headerSection.nextSibling);
          headerSection.classList.add("site-header-section--fixed");
        } else if (!shouldStick && headerSection?.classList.contains("site-header-section--fixed")) {
          headerSection.classList.remove("site-header-section--fixed");
          headerSpacer?.remove();
          headerSpacer = null;
        }
        scrollFrame = 0;
      });
    };
    window.addEventListener("scroll", updateHeader, { passive: true });
    updateHeader();
  }

  document.querySelectorAll("[data-marquee]").forEach((marquee) => {
    const toggle = marquee.querySelector("[data-marquee-toggle]");
    if (!toggle) return;

    toggle.addEventListener("click", () => {
      const paused = marquee.classList.toggle("is-paused");
      toggle.setAttribute("aria-pressed", String(paused));
      toggle.setAttribute("aria-label", paused ? toggle.dataset.playLabel : toggle.dataset.pauseLabel);
    });
  });

  document.querySelectorAll("[data-sort-by]").forEach((select) => {
    select.addEventListener("change", () => select.form?.requestSubmit());
  });

  document.querySelectorAll("[data-product-recommendations]").forEach((container) => {
    const loadRecommendations = async () => {
      try {
        const response = await fetch(new URL(container.dataset.url, window.location.origin), {
          headers: { Accept: "text/html" },
        });
        if (!response.ok) throw new Error("Recommendations unavailable");
        const html = new DOMParser().parseFromString(await response.text(), "text/html");
        const nextContainer = html.querySelector("[data-product-recommendations]");
        if (nextContainer?.querySelector(".product-card")) container.replaceWith(nextContainer);
        else container.remove();
      } catch {
        container.remove();
      }
    };

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          loadRecommendations();
        }
      });
      observer.observe(container);
    } else {
      loadRecommendations();
    }
  });

  document.querySelectorAll("[data-option-value-selectors]").forEach((picker) => {
    picker.addEventListener("change", async (event) => {
      const input = event.target.closest('input[type="radio"][data-option-value-id]');
      if (!input) return;

      const product = picker.closest("[data-product-section]");
      const sectionId = picker.dataset.sectionId;
      const selectedOptionValues = Array.from(
        picker.querySelectorAll('input[type="radio"]:checked')
      ).map(({ dataset }) => dataset.optionValueId);
      const selectedProductUrl = input.dataset.productUrl || product.dataset.productUrl;
      const requestUrl = new URL(selectedProductUrl, window.location.origin);
      requestUrl.searchParams.set("section_id", sectionId);
      requestUrl.searchParams.set("option_values", selectedOptionValues.join(","));

      const submitButton = product.querySelector('button[name="add"]');
      const errorMessage = product.querySelector("[data-variant-error]");
      if (submitButton) submitButton.disabled = true;
      if (errorMessage) errorMessage.hidden = true;

      try {
        const response = await fetch(requestUrl, { headers: { Accept: "text/html" } });
        if (!response.ok) throw new Error("Variant request failed");
        const responseText = await response.text();
        const documentFragment = new DOMParser().parseFromString(responseText, "text/html");
        const nextProduct = documentFragment.querySelector("[data-product-section]");
        if (!nextProduct) throw new Error("Product section was missing from the response");

        const nextProductUrl = new URL(selectedProductUrl, window.location.origin);
        nextProductUrl.searchParams.set("option_values", selectedOptionValues.join(","));
        window.history.replaceState({}, "", nextProductUrl);
        product.replaceWith(nextProduct);
        nextProduct.querySelector(`#${CSS.escape(input.id)}`)?.focus();
      } catch {
        if (submitButton) submitButton.disabled = true;
        if (errorMessage) errorMessage.hidden = false;
      }
    });
  });

  document.querySelectorAll("[data-predictive-search]").forEach((searchForm) => {
    const input = searchForm.querySelector('input[name="q"]');
    const results = searchForm.querySelector("[data-predictive-results]");
    if (!input || !results) return;

    let debounceTimer;
    let currentController;
    const closeResults = () => {
      results.replaceChildren();
      results.hidden = true;
      input.setAttribute("aria-expanded", "false");
    };

    input.addEventListener("input", () => {
      window.clearTimeout(debounceTimer);
      const query = input.value.trim();
      if (query.length < 2) return closeResults();

      debounceTimer = window.setTimeout(async () => {
        currentController?.abort();
        currentController = new AbortController();
        const endpoint = new URL(searchForm.dataset.predictiveUrl, window.location.origin);
        endpoint.searchParams.set("q", query);
        endpoint.searchParams.set("resources[type]", "product");
        endpoint.searchParams.set("resources[limit]", "5");
        endpoint.searchParams.set("resources[options][unavailable_products]", "hide");

        try {
          const response = await fetch(endpoint, {
            headers: { Accept: "application/json" },
            signal: currentController.signal,
          });
          if (!response.ok) throw new Error("Search suggestions unavailable");
          const data = await response.json();
          const products = data.resources?.results?.products || [];
          const fragment = document.createDocumentFragment();

          products.forEach((product) => {
            const link = document.createElement("a");
            link.className = "predictive-search__result";
            link.setAttribute("role", "option");
            link.href = product.url;
            link.textContent = product.title;
            fragment.append(link);
          });

          if (products.length === 0) {
            const empty = document.createElement("p");
            empty.className = "predictive-search__empty";
            empty.textContent = searchForm.dataset.emptyMessage;
            fragment.append(empty);
          }

          results.replaceChildren(fragment);
          results.hidden = false;
          input.setAttribute("aria-expanded", "true");
        } catch (error) {
          if (error.name !== "AbortError") closeResults();
        }
      }, 180);
    });

    input.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeResults();
    });
    document.addEventListener("click", (event) => {
      if (!searchForm.contains(event.target)) closeResults();
    });
  });
});
