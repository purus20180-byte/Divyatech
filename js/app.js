/**
 * DivyaTech Solutions — site scripts.
 *
 * products.html: when the page is opened with a product hash
 * (#docdoor or #focus), show only that product's section. Without a
 * matching hash, every section is displayed as usual.
 */
(function () {
  "use strict";

  const productSections = Array.from(document.querySelectorAll(".product-section"));
  if (productSections.length === 0) return; // Not the products page.

  const pageSections = Array.from(document.querySelectorAll("main > section"));

  function applyHashFilter() {
    const hash = window.location.hash.replace("#", "");
    const target = productSections.find((section) => section.id === hash) || null;

    pageSections.forEach((section) => {
      section.hidden = target !== null && section.id !== target.id;
    });

    // Hiding sections above the target shifts the page, so make sure
    // the requested product is still in view.
    if (target) {
      target.scrollIntoView();
    }
  }

  window.addEventListener("hashchange", applyHashFilter);
  applyHashFilter();
})();
