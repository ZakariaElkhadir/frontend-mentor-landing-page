// Burger Menu Functionality
document.addEventListener("DOMContentLoaded", function () {
  const burgerMenu = document.getElementById("burgerMenu");
  const mobileNav = document.getElementById("mobileNav");
  const body = document.body;

  // Create overlay element
  const overlay = document.createElement("div");
  overlay.className = "mobile-nav-overlay";
  overlay.id = "mobileNavOverlay";
  body.appendChild(overlay);

  // Toggle mobile menu
  function toggleMobileMenu() {
    burgerMenu.classList.toggle("active");
    mobileNav.classList.toggle("active");
    overlay.classList.toggle("active");
    body.style.overflow = mobileNav.classList.contains("active")
      ? "hidden"
      : "";
  }

  // Event listeners
  burgerMenu.addEventListener("click", toggleMobileMenu);
  overlay.addEventListener("click", toggleMobileMenu);

  // Mobile dropdown functionality
  const mobileDropdownToggles = document.querySelectorAll(
    ".mobile-dropdown-toggle",
  );

  mobileDropdownToggles.forEach((toggle) => {
    toggle.addEventListener("click", function (e) {
      e.preventDefault();

      // Close other dropdowns
      mobileDropdownToggles.forEach((otherToggle) => {
        if (otherToggle !== toggle) {
          otherToggle.classList.remove("active");
          otherToggle.nextElementSibling.classList.remove("active");
        }
      });

      // Toggle current dropdown
      toggle.classList.toggle("active");
      const dropdownMenu = toggle.nextElementSibling;
      dropdownMenu.classList.toggle("active");
    });
  });

  // Close menu when clicking on regular nav links
  const mobileNavLinks = document.querySelectorAll(
    ".mobile-nav-link:not(.mobile-dropdown-toggle)",
  );
  mobileNavLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (mobileNav.classList.contains("active")) {
        toggleMobileMenu();
      }
    });
  });

  // Close menu on window resize if screen becomes larger
  window.addEventListener("resize", () => {
    if (window.innerWidth > 768 && mobileNav.classList.contains("active")) {
      toggleMobileMenu();
    }
  });
});
