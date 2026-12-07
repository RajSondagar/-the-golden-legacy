// Theme flow: read the saved choice, apply it to the page, and save each new choice.
const THEME_STORAGE_KEY = "goldenLegacyTheme";

// localStorage keeps this choice after a page reload; unavailable storage uses dark mode.
const getSavedTheme = () => {
  try {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    return savedTheme === "light" || savedTheme === "dark"
      ? savedTheme
      : "dark";
  } catch (error) {
    console.warn("Unable to read the saved theme preference.", error);
    return "dark";
  }
};

const updateThemeToggle = (theme) => {
  const toggle = document.querySelector(".theme-toggle");
  if (!toggle) {
    return;
  }

  const lightMode = theme === "light";
  toggle.textContent = lightMode ? "\u263E" : "\u2600";
  toggle.setAttribute("aria-label", "Light mode");
  toggle.setAttribute(
    "title",
    `Switch to ${lightMode ? "dark" : "light"} mode`,
  );
  toggle.setAttribute("aria-pressed", String(lightMode));
};

// Setting data-theme lets CSS choose colors; persist=true saves the new choice.
const applyTheme = (theme, persist = false) => {
  const selectedTheme = theme === "light" ? "light" : "dark";
  document.documentElement.dataset.theme = selectedTheme;
  updateThemeToggle(selectedTheme);

  if (persist) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, selectedTheme);
    } catch (error) {
      console.warn("Unable to save the theme preference.", error);
    }
  }
};

const footerMarkup = `
  <div class="container footer-container">
    <div class="footer-columns">
      <section class="footer-brand" aria-label="The Golden Legacy">
        <a href="home.html" class="footer-logo">THE <span>GOLDEN</span> LEGACY</a>
        <p class="footer-description">A considered collection of watches, apparel, and fragrance, brought together through craftsmanship, character, and enduring design.</p>
        <p class="footer-tagline">Where Legacy Meets Style</p>
      </section>

      <nav class="footer-column" aria-label="Quick navigation">
        <h2>Quick Navigation</h2>
        <ul>
          <li><a href="home.html">Home</a></li>
          <li><a href="shop.html">Shop</a></li>
          <li><a href="about.html">About Us</a></li>
          <li><a href="contact.html">Contact Us</a></li>
        </ul>
      </nav>

      <nav class="footer-column" aria-label="Customer support">
        <h2>Customer Support</h2>
        <ul>
          <li><a href="contact.html">Contact Us</a></li>
          <li><a href="cart.html">Shopping Cart</a></li>
          <li><a href="login.html">Login</a></li>
          <li><a href="login.html#register">Register</a></li>
        </ul>
      </nav>

      <section class="footer-column footer-contact" aria-labelledby="footer-contact-title">
        <h2 id="footer-contact-title">Contact Information</h2>
        <p>This educational project uses illustrative contact details.</p>
        <a href="contact.html">Visit our Contact Us page</a>
      </section>
    </div>

    <div class="footer-bottom">
      <p>&copy; 2026 The Golden Legacy.</p>
      <a href="#">Back to Top</a>
    </div>
  </div>`;

document.querySelectorAll(".site-footer").forEach((footer) => {
  footer.innerHTML = footerMarkup;
});

applyTheme(getSavedTheme());

// Create a theme button in each header and switch themes when it is clicked.
document.querySelectorAll(".header-icons").forEach((headerIcons) => {
  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "theme-toggle";
  toggle.addEventListener("click", () => {
    const currentTheme = document.documentElement.dataset.theme;
    applyTheme(currentTheme === "light" ? "dark" : "light", true);
  });
  headerIcons.appendChild(toggle);
  updateThemeToggle(document.documentElement.dataset.theme);
});

// Navigation flow: click to open or close, choose a link to close, or press Escape.
document.querySelectorAll(".mobile-menu-toggle").forEach((menuToggle) => {
  const header = menuToggle.closest(".header-inner");
  const navigation = header?.querySelector(".navbar");
  if (!navigation) {
    return;
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navigation.classList.contains("is-open")) {
      navigation.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.focus();
    }
  });
});

window.addEventListener("storage", (event) => {
  if (event.key === THEME_STORAGE_KEY) {
    applyTheme(event.newValue === "light" ? "light" : "dark");
  }
});

// Show the educational notice once per browser tab session on main site pages.
const showEducationalDisclaimer = () => {
  const mainPageIds = [
    "page-home",
    "page-shop",
    "page-product-details",
    "page-cart",
    "page-about",
    "page-contact",
    "page-login",
    "page-register",
  ];
  const acceptanceKey = "goldenLegacyDisclaimerAccepted";

  if (!mainPageIds.includes(document.body.id)) {
    return;
  }

  try {
    if (sessionStorage.getItem(acceptanceKey) === "true") {
      return;
    }
  } catch (error) {
    // If session storage is unavailable, keep the notice usable for this page.
  }

  const overlay = document.createElement("div");
  overlay.className = "site-disclaimer-overlay";

  const dialog = document.createElement("section");
  dialog.className = "site-disclaimer-dialog";
  dialog.setAttribute("role", "dialog");
  dialog.setAttribute("aria-modal", "true");
  dialog.setAttribute("aria-labelledby", "site-disclaimer-title");

  const brand = document.createElement("p");
  brand.className = "site-disclaimer-brand";
  brand.textContent = "THE GOLDEN LEGACY";

  const title = document.createElement("h2");
  title.id = "site-disclaimer-title";
  title.textContent = "Educational Project";

  const welcome = document.createElement("p");
  welcome.textContent =
    "Welcome to The Golden Legacy. This website has been created as an educational project for learning and demonstrating web development.";

  const notice = document.createElement("p");
  notice.className = "site-disclaimer-notice";
  notice.textContent =
    "This is not a real online store. No real purchases, payments or orders are processed.";

  const continueButton = document.createElement("button");
  continueButton.type = "button";
  continueButton.className = "site-disclaimer-continue";
  continueButton.textContent = "Continue to Website";

  const footer = document.createElement("p");
  footer.className = "site-disclaimer-footer";
  footer.textContent = "Educational Demonstration Only";

  dialog.append(brand, title, welcome, notice, continueButton, footer);
  overlay.appendChild(dialog);
  document.body.appendChild(overlay);
  document.body.classList.add("disclaimer-open");

  continueButton.addEventListener("click", () => {
    try {
      sessionStorage.setItem(acceptanceKey, "true");
    } catch (error) {
      // The popup can still close if the browser blocks session storage.
    }

    overlay.classList.add("is-closing");
    document.body.classList.remove("disclaimer-open");
    window.setTimeout(() => overlay.remove(), 180);
  });

  continueButton.focus();
};

showEducationalDisclaimer();

// The cart is saved between visits. Login status remains separate in sessionStorage.
const CART_STORAGE_KEY = "cart";
const LEGACY_CART_SESSION_KEY = "goldenLegacyCart";
const AUTH_SESSION_KEY = "goldenLegacyUser";

// Registration credentials intentionally remain in memory and are not saved.
let demoAccount = null;

const getSignedInUser = () => {
  try {
    return JSON.parse(sessionStorage.getItem(AUTH_SESSION_KEY) || "null");
  } catch (error) {
    return null;
  }
};

const updateAuthenticationNavigation = () => {
  const signedInUser = getSignedInUser();

  document
    .querySelectorAll('a[href="login.html"].icon')
    .forEach((loginLink) => {
      if (!signedInUser) {
        return;
      }

      const sessionControls = document.createElement("div");
      sessionControls.className = "auth-session-controls";

      const welcomeLabel = document.createElement("span");
      welcomeLabel.textContent = `Welcome, ${signedInUser.name}`;

      const logoutButton = document.createElement("button");
      logoutButton.type = "button";
      logoutButton.className = "auth-logout-button";
      logoutButton.textContent = "Logout";

      sessionControls.append(welcomeLabel, logoutButton);
      loginLink.replaceWith(sessionControls);
    });

  const welcomeMessage = document.getElementById("auth-welcome");
  if (welcomeMessage && signedInUser) {
    welcomeMessage.textContent = `Welcome, ${signedInUser.name}. You are signed in.`;
    welcomeMessage.hidden = false;
  }
};

updateAuthenticationNavigation();

document.addEventListener("click", (event) => {
  if (!event.target.closest(".auth-logout-button")) {
    return;
  }

  sessionStorage.removeItem(AUTH_SESSION_KEY);
  window.location.href = "login.html";
});

// Login and registration share one page so the demo account can stay in memory.
if (document.body.id === "page-login") {
  const loginForm = document.getElementById("login-form");
  const registrationForm = document.getElementById("registration-form");
  const authMessage = document.getElementById("auth-message");
  const loginEmail = document.getElementById("login-email");
  const loginPassword = document.getElementById("login-password");
  const authWelcome = document.getElementById("auth-welcome");
  // This pattern checks for text before and after @ and a dot in the email.
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let loginAttempted = false;

  document.querySelectorAll(".password-toggle").forEach((toggle) => {
    const passwordField = document.getElementById(
      toggle.getAttribute("aria-controls"),
    );
    const passwordIcon = toggle.querySelector(".password-toggle-icon");

    toggle.addEventListener("click", () => {
      const showPassword = passwordField.type === "password";
      passwordField.type = showPassword ? "text" : "password";
      passwordIcon.classList.toggle("fa-eye", showPassword);
      passwordIcon.classList.toggle("fa-eye-slash", !showPassword);
      toggle.setAttribute(
        "aria-label",
        `${showPassword ? "Hide" : "Show"} password`,
      );
      toggle.setAttribute("aria-pressed", String(showPassword));
    });
  });

  // Show an error beside its field and mark the field invalid for assistive tools.
  const setFieldError = (fieldId, message) => {
    const field = document.getElementById(fieldId);
    const errorMessage = document.getElementById(`${fieldId}-error`);
    field.classList.toggle("is-invalid", Boolean(message));
    field.setAttribute("aria-invalid", String(Boolean(message)));
    errorMessage.textContent = message;
  };

  // Check one login or registration field and return true only when it passes.
  const validateField = (fieldId) => {
    const field = document.getElementById(fieldId);
    const value = field.value.trim();
    let error = "";

    if (fieldId === "reg-name") {
      if (!value) error = "Enter your full name.";
    } else if (fieldId === "reg-email" || fieldId === "login-email") {
      if (!value) {
        error = "Enter your email address.";
      } else if (!emailPattern.test(value)) {
        error = "Enter a valid email address.";
      } else if (
        fieldId === "reg-email" &&
        demoAccount &&
        value.toLowerCase() === demoAccount.email
      ) {
        error =
          "An account with this email already exists in this page session.";
      }
    } else if (fieldId === "reg-password") {
      if (!field.value) error = "Enter a password.";
      else if (field.value.length < 8)
        error = "Password must be at least 8 characters long.";
    } else if (fieldId === "reg-confirm") {
      const password = document.getElementById("reg-password").value;
      if (!field.value) error = "Confirm your password.";
      else if (field.value !== password) error = "Passwords do not match.";
    } else if (fieldId === "login-password") {
      if (!field.value) {
        error = "Enter your password.";
      } else if (
        loginAttempted &&
        demoAccount &&
        (loginEmail.value.trim().toLowerCase() !== demoAccount.email ||
          field.value !== demoAccount.password)
      ) {
        error = "Email address or password is incorrect.";
      }
    }

    setFieldError(fieldId, error);
    return error === "";
  };

  // Check every listed field; the submit handler uses this before continuing.
  const validateFields = (fieldIds) => {
    let formIsValid = true;
    fieldIds.forEach((fieldId) => {
      if (!validateField(fieldId)) formIsValid = false;
    });
    return formIsValid;
  };

  const clearFormErrors = (form) => {
    form
      .querySelectorAll("input")
      .forEach((field) => setFieldError(field.id, ""));
  };

  const clearAuthMessage = () => {
    authMessage.textContent = "";
    authMessage.hidden = true;
  };

  const showAuthMessage = (message, type) => {
    authMessage.textContent = message;
    authMessage.className = `auth-message ${type}`;
    authMessage.hidden = false;
  };

  const showAuthView = (view) => {
    const showRegistration = view === "register";
    loginAttempted = false;
    loginForm.hidden = showRegistration;
    registrationForm.hidden = !showRegistration;
    authWelcome.hidden = Boolean(getSignedInUser());
    clearAuthMessage();
    clearFormErrors(loginForm);
    clearFormErrors(registrationForm);
    document.getElementById("auth-heading").textContent = showRegistration
      ? "Create Account"
      : "Welcome";
    document.getElementById("auth-subtext").textContent = showRegistration
      ? "Create your new account"
      : "Sign in to your account";
    history.replaceState(null, "", showRegistration ? "#register" : "#login");
  };

  document.querySelectorAll("[data-auth-view]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      showAuthView(link.dataset.authView);
    });
  });

  // The input event checks fields while typing, so mistakes are shown early.
  [loginForm, registrationForm].forEach((form) => {
    form.querySelectorAll("input").forEach((field) => {
      field.addEventListener("input", () => {
        validateField(field.id);
        clearAuthMessage();

        if (
          (field.id === "reg-password" || field.id === "reg-confirm") &&
          document.getElementById("reg-confirm").value
        ) {
          validateField("reg-confirm");
        }
        if (
          loginAttempted &&
          (field.id === "login-email" || field.id === "login-password")
        ) {
          validateField("login-email");
          validateField("login-password");
        }
      });
    });
  });

  // Stop the normal page submit, validate the entries, then create the in-page demo account.
  registrationForm.addEventListener("submit", (event) => {
    event.preventDefault();
    clearAuthMessage();

    const fullName = document.getElementById("reg-name").value.trim();
    const email = document
      .getElementById("reg-email")
      .value.trim()
      .toLowerCase();
    const password = document.getElementById("reg-password").value;
    const confirmedPassword = document.getElementById("reg-confirm").value;
    if (
      !validateFields(["reg-name", "reg-email", "reg-password", "reg-confirm"])
    ) {
      const firstInvalidField = registrationForm.querySelector(".is-invalid");
      if (firstInvalidField) firstInvalidField.focus();
      return;
    }

    demoAccount = { name: fullName, email, password };
    loginEmail.value = email;
    loginPassword.value = "";
    registrationForm.reset();
    showAuthView("login");
    showAuthMessage(
      "Account created for this page session. Please sign in.",
      "is-success",
    );
  });

  // Validate the login details before storing a signed-in session.
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    clearAuthMessage();

    const email = loginEmail.value.trim().toLowerCase();
    const password = loginPassword.value;
    if (!validateFields(["login-email", "login-password"])) {
      const firstInvalidField = loginForm.querySelector(".is-invalid");
      if (firstInvalidField) firstInvalidField.focus();
      return;
    }

    if (!demoAccount) {
      setFieldError(
        "login-email",
        "No demo account is registered in this page session. Register first.",
      );
    } else if (
      email !== demoAccount.email ||
      password !== demoAccount.password
    ) {
      loginAttempted = true;
      setFieldError(
        "login-password",
        "Email address or password is incorrect.",
      );
    } else {
      loginAttempted = false;
      sessionStorage.setItem(
        AUTH_SESSION_KEY,
        JSON.stringify({
          name: demoAccount.name,
          email: demoAccount.email,
        }),
      );
      loginForm.hidden = true;
      registrationForm.hidden = true;
      showAuthMessage("Login successful.", "is-success");
      updateAuthenticationNavigation();
    }
  });

  if (getSignedInUser()) {
    loginForm.hidden = true;
    registrationForm.hidden = true;
  } else {
    showAuthView(window.location.hash === "#register" ? "register" : "login");
  }
}

const normalizeCartItems = (items) => {
  if (!Array.isArray(items)) {
    return [];
  }

  const validItems = new Map();

  items.forEach((item) => {
    if (!item || typeof item !== "object") {
      return;
    }

    const id = Number(item.id);
    const price = Number(item.price);
    const quantity = Number(item.quantity);
    const name = typeof item.name === "string" ? item.name.trim() : "";
    const image = typeof item.image === "string" ? item.image.trim() : "";

    if (
      !Number.isInteger(id) ||
      id < 1 ||
      !Number.isFinite(price) ||
      price < 0 ||
      !Number.isFinite(quantity) ||
      !name ||
      !image
    ) {
      return;
    }

    const existingItem = validItems.get(id);
    if (existingItem) {
      existingItem.quantity += Math.max(1, Math.floor(quantity));
    } else {
      validItems.set(id, {
        id,
        name,
        price,
        image,
        quantity: Math.max(1, Math.floor(quantity)),
      });
    }
  });

  return Array.from(validItems.values());
};

const getCartItems = () => {
  try {
    const savedCartText = localStorage.getItem(CART_STORAGE_KEY);

    if (savedCartText === null) {
      // One-time migration preserves a cart from the previous Task 8 session key.
      let migratedItems = [];
      try {
        const previousSessionCart = sessionStorage.getItem(
          LEGACY_CART_SESSION_KEY,
        );
        migratedItems = normalizeCartItems(
          previousSessionCart ? JSON.parse(previousSessionCart) : [],
        );
        if (previousSessionCart !== null) {
          sessionStorage.removeItem(LEGACY_CART_SESSION_KEY);
        }
      } catch (error) {
        migratedItems = [];
      }

      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(migratedItems));
      return migratedItems;
    }

    const parsedCart = JSON.parse(savedCartText);
    const validItems = normalizeCartItems(parsedCart);

    // Replace malformed data with a safe, normalized cart for future page loads.
    if (JSON.stringify(parsedCart) !== JSON.stringify(validItems)) {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(validItems));
    }

    return validItems;
  } catch (error) {
    // Invalid JSON, blocked storage, or a quota/security error won't break the page.
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify([]));
    } catch (storageError) {
      // Storage may be unavailable; the page can still render an empty cart.
    }
    return [];
  }
};

const formatPrice = (price) => `$${Number(price).toLocaleString("en-US")}`;

const updateCartCounts = () => {
  const itemCount = getCartItems().reduce(
    (total, item) => total + item.quantity,
    0,
  );

  document.querySelectorAll('a[href="cart.html"].icon').forEach((cartLink) => {
    let countBadge = cartLink.querySelector(".cart-count-badge");

    if (!countBadge) {
      countBadge = document.createElement("span");
      countBadge.className = "cart-count-badge";
      countBadge.setAttribute("aria-label", "Items in cart");
      cartLink.appendChild(countBadge);
    }

    countBadge.textContent = String(itemCount);
  });
};

const saveCartItems = (cartItems) => {
  try {
    localStorage.setItem(
      CART_STORAGE_KEY,
      JSON.stringify(normalizeCartItems(cartItems)),
    );
  } catch (error) {
    // Keep cart controls usable if the browser blocks Local Storage.
  }
  updateCartCounts();
};

// Keep other open tabs in sync when the shared Local Storage cart changes.
let refreshCartPage = null;
window.addEventListener("storage", (event) => {
  if (event.key !== CART_STORAGE_KEY && event.key !== null) {
    return;
  }

  updateCartCounts();
  if (refreshCartPage) {
    refreshCartPage();
  }
});

const showCartMessage = (message) => {
  let statusMessage = document.getElementById("cart-status-message");

  if (!statusMessage) {
    statusMessage = document.createElement("p");
    statusMessage.id = "cart-status-message";
    statusMessage.className = "cart-status-message";
    statusMessage.setAttribute("role", "status");
    statusMessage.setAttribute("aria-live", "polite");
    document.body.appendChild(statusMessage);
  }

  statusMessage.textContent = message;
  statusMessage.classList.add("is-visible");
  window.clearTimeout(showCartMessage.timer);
  showCartMessage.timer = window.setTimeout(() => {
    statusMessage.classList.remove("is-visible");
  }, 2600);
};

const addProductToCart = (product, quantity = 1) => {
  const cartItems = getCartItems();
  const existingItem = cartItems.find((item) => item.id === product.id);

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cartItems.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity,
    });
  }

  saveCartItems(cartItems);
  showCartMessage(`${product.name} added to your cart.`);
};

// Keep the header count current on every page that includes the shared script.
updateCartCounts();

// Product detail rendering runs only on the product detail page.
if (document.body.id === "page-product-details") {
  const quantityInput = document.getElementById("qty");
  const decreaseQuantityButton = document.getElementById("quantity-decrease");
  const increaseQuantityButton = document.getElementById("quantity-increase");

  // Keep the quantity as a positive whole number.
  const getValidQuantity = () => {
    const enteredQuantity = Number(quantityInput.value);
    const validQuantity = Number.isFinite(enteredQuantity)
      ? Math.max(1, Math.floor(enteredQuantity))
      : 1;

    quantityInput.value = validQuantity;
    return validQuantity;
  };

  decreaseQuantityButton.addEventListener("click", () => {
    quantityInput.value = Math.max(1, getValidQuantity() - 1);
  });

  increaseQuantityButton.addEventListener("click", () => {
    quantityInput.value = getValidQuantity() + 1;
  });

  quantityInput.addEventListener("change", getValidQuantity);

  const showProductNotFound = () => {
    document.getElementById("product-category").textContent = "";
    document.getElementById("product-image").removeAttribute("src");
    document.getElementById("product-image").alt = "Product Not Found";
    document.getElementById("product-name").textContent = "Product Not Found";
    document.getElementById("product-price").textContent = "";
    document.getElementById("product-description").textContent =
      "The requested product could not be found.";
    document.getElementById("product-features").replaceChildren();

    const thumbnailContainer = document.getElementById(
      "product-image-thumbnails",
    );
    if (thumbnailContainer) {
      thumbnailContainer.replaceChildren();
      thumbnailContainer.hidden = true;
    }
  };

  const displayProduct = () => {
    const productIdText = new URLSearchParams(window.location.search).get("id");

    // Only accept a whole-number ID before looking up the product.
    if (!productIdText || !/^\d+$/.test(productIdText)) {
      showProductNotFound();
      return;
    }

    const productId = Number(productIdText);
    const selectedProduct = products.find(
      (product) => product.id === productId,
    );

    if (!selectedProduct) {
      showProductNotFound();
      return;
    }

    const mainImage = document.getElementById("product-image");
    mainImage.src = selectedProduct.image;
    mainImage.alt = selectedProduct.name;

    // Gallery flow: build thumbnail buttons from extra images and show the clicked image.
    // Phase 2 gallery and cart feedback.
    let imageSwitchTimer = 0;

    const thumbnailContainer = document.getElementById(
      "product-image-thumbnails",
    );
    if (thumbnailContainer) {
      thumbnailContainer.replaceChildren();

      // Additional images are optional. The existing image remains the default view.
      const additionalImages = Array.isArray(selectedProduct.images)
        ? [
            ...new Set(
              selectedProduct.images.filter(
                (image) =>
                  typeof image === "string" &&
                  image.trim() !== "" &&
                  image !== selectedProduct.image,
              ),
            ),
          ]
        : [];

      if (additionalImages.length > 0) {
        thumbnailContainer.hidden = false;
        const galleryImages = [selectedProduct.image, ...additionalImages];

        galleryImages.forEach((imageUrl, index) => {
          const thumbnailButton = document.createElement("button");
          thumbnailButton.type = "button";
          thumbnailButton.className = "product-detail-thumbnail";
          thumbnailButton.setAttribute(
            "aria-label",
            `Show product image ${index + 1}`,
          );
          thumbnailButton.setAttribute("aria-pressed", String(index === 0));

          if (index === 0) {
            thumbnailButton.classList.add("is-active");
          }

          const thumbnailImage = document.createElement("img");
          thumbnailImage.src = imageUrl;
          thumbnailImage.alt = `${selectedProduct.name} view ${index + 1}`;
          thumbnailButton.appendChild(thumbnailImage);

          thumbnailButton.addEventListener("click", () => {
            window.clearTimeout(imageSwitchTimer);
            mainImage.classList.add("is-switching");
            imageSwitchTimer = window.setTimeout(() => {
              mainImage.src = imageUrl;
              mainImage.classList.remove("is-switching");
            }, 120);
            mainImage.alt = selectedProduct.name;

            thumbnailContainer
              .querySelectorAll(".product-detail-thumbnail")
              .forEach((button) => {
                button.classList.remove("is-active");
                button.setAttribute("aria-pressed", "false");
              });

            thumbnailButton.classList.add("is-active");
            thumbnailButton.setAttribute("aria-pressed", "true");
          });

          thumbnailContainer.appendChild(thumbnailButton);
        });
      } else {
        thumbnailContainer.hidden = true;
      }
    }

    document.getElementById("product-name").textContent = selectedProduct.name;
    document.getElementById("product-price").textContent =
      `$${selectedProduct.price.toLocaleString("en-US")}`;
    document.getElementById("product-category").textContent =
      selectedProduct.category;
    document.getElementById("product-description").textContent =
      selectedProduct.description;

    const featureList = document.getElementById("product-features");
    featureList.replaceChildren();

    if (
      Array.isArray(selectedProduct.features) &&
      selectedProduct.features.length > 0
    ) {
      selectedProduct.features.forEach((feature) => {
        const featureItem = document.createElement("li");
        featureItem.textContent = feature;
        featureList.appendChild(featureItem);
      });
    } else {
      const emptyFeatureItem = document.createElement("li");
      emptyFeatureItem.textContent = "No key features available.";
      featureList.appendChild(emptyFeatureItem);
    }

    document.title = `${selectedProduct.name} | The Golden Legacy`;

    const addToCartButton = document.querySelector(".add-to-cart-btn");
    if (addToCartButton) {
      addToCartButton.addEventListener("click", () => {
        addProductToCart(selectedProduct, getValidQuantity());
        addToCartButton.classList.add("is-added");
        window.clearTimeout(addToCartButton.feedbackTimer);
        addToCartButton.feedbackTimer = window.setTimeout(() => {
          addToCartButton.classList.remove("is-added");
        }, 900);
      });
    }

    const buyNowButton = document.querySelector(".buy-now-btn");
    if (buyNowButton) {
      buyNowButton.addEventListener("click", () => {
        addProductToCart(selectedProduct, getValidQuantity());
        window.location.href = "cart.html";
      });
    }
  };

  // product_detail.html currently loads script.js alone. Load the existing
  // product data first, then render the selected item when it becomes available.
  if (typeof products !== "undefined") {
    displayProduct();
  } else {
    const productDataScript = document.createElement("script");
    productDataScript.src = new URL("products.js", document.baseURI).href;
    productDataScript.onload = displayProduct;
    productDataScript.onerror = showProductNotFound;
    document.head.appendChild(productDataScript);
  }
}

// Set up live search after the deferred product data script has loaded.
window.addEventListener(
  "load",
  () => {
    if (document.body.id !== "page-shop") {
      return;
    }

    const searchInput = document.querySelector(".search-input");
    const categoryFilters = Array.from(
      document.querySelectorAll(".category-filter"),
    );
    const allCategoriesFilter = categoryFilters.find(
      (filter) => filter.value === "all",
    );
    const sortPrice = document.querySelector("#sort-price");
    const searchForm = document.querySelector(".search-form");
    const shopContent = document.querySelector(".shop-content");
    const sidebar = document.querySelector(".sidebar");
    const clearFiltersButton = document.querySelector(".clear-filters");
    const priceMinSlider = document.querySelector(".price-min");
    const priceMaxSlider = document.querySelector(".price-max");
    const priceMinValue = document.querySelector("#price-min-value");
    const priceMaxValue = document.querySelector("#price-max-value");
    const priceRangeTrack = document.querySelector(".price-range-track");
    const pricePresets = Array.from(document.querySelectorAll(".price-preset"));
    const productCount = document.querySelector("#shop-product-count");
    const productCards = Array.from(
      document.querySelectorAll(".limited-card, .product-card"),
    );

    if (
      !searchInput ||
      !allCategoriesFilter ||
      !sortPrice ||
      !shopContent ||
      !sidebar ||
      !clearFiltersButton ||
      !priceMinSlider ||
      !priceMaxSlider ||
      !priceMinValue ||
      !priceMaxValue ||
      !priceRangeTrack ||
      !productCount ||
      productCards.length !== products.length
    ) {
      return;
    }

    const queryParameters = new URLSearchParams(window.location.search);
    const requestedCategory = queryParameters.get("category");
    const requestedCategoryFilter = categoryFilters.find(
      (filter) => filter.value === requestedCategory && filter.value !== "all",
    );
    if (requestedCategoryFilter) {
      allCategoriesFilter.checked = false;
      requestedCategoryFilter.checked = true;
    }

    const requestedSearch = queryParameters.get("q");
    if (requestedSearch) {
      searchInput.value = requestedSearch;
    }

    const maximumProductPrice = Math.max(
      ...products.map((product) => product.price),
    );
    priceMinSlider.max = String(maximumProductPrice);
    priceMaxSlider.max = String(maximumProductPrice);
    priceMaxSlider.value = String(maximumProductPrice);
    pricePresets.forEach((preset) => {
      if (preset.dataset.min === "0" && preset.dataset.max === "250000") {
        preset.dataset.max = String(maximumProductPrice);
      } else if (preset.dataset.min === "15001") {
        preset.dataset.max = String(maximumProductPrice);
      }
    });

    const categoryCounts = products.reduce((counts, product) => {
      counts[product.category] = (counts[product.category] || 0) + 1;
      return counts;
    }, {});
    document
      .querySelectorAll("[data-category-count]")
      .forEach((countElement) => {
        const category = countElement.dataset.categoryCount;
        countElement.textContent = String(
          category === "all" ? products.length : categoryCounts[category] || 0,
        );
      });

    document
      .querySelectorAll("[data-filter-group] .filter-toggle")
      .forEach((toggle) => {
        toggle.addEventListener("click", () => {
          const isExpanded = toggle.getAttribute("aria-expanded") === "true";
          const panel = document.getElementById(
            toggle.getAttribute("aria-controls"),
          );
          toggle.setAttribute("aria-expanded", String(!isExpanded));
          toggle
            .closest("[data-filter-group]")
            .classList.toggle("is-collapsed", isExpanded);
          panel.setAttribute("aria-hidden", String(isExpanded));
          panel.inert = isExpanded;
        });
      });

    const productSections = Array.from(
      shopContent.querySelectorAll(".limited-section, .category-section"),
    );

    // Keep each card connected to its product and original category grid.
    const productForCard = new Map();
    const originalParentForCard = new Map();

    productCards.forEach((card) => {
      const productLink = card.querySelector('a[href*="product_detail.html"]');
      const productUrl = productLink
        ? new URL(productLink.href, document.baseURI)
        : null;
      const productId = productUrl
        ? Number(productUrl.searchParams.get("id"))
        : NaN;
      productForCard.set(
        card,
        products.find((item) => item.id === productId),
      );
      originalParentForCard.set(card, card.parentElement);
    });

    // Add a message beside the existing product sections for empty results.
    const noResultsMessage = document.createElement("p");
    noResultsMessage.className = "shop-subtext";
    noResultsMessage.setAttribute("role", "status");
    noResultsMessage.textContent = "No products found.";
    noResultsMessage.style.display = "none";
    shopContent.insertBefore(noResultsMessage, shopContent.firstChild);

    const getSelectedCategories = () =>
      categoryFilters
        .filter((filter) => filter.value !== "all" && filter.checked)
        .map((filter) => filter.value);

    const updatePriceControls = () => {
      const minimumPrice = Number(priceMinSlider.value);
      const maximumPrice = Number(priceMaxSlider.value);
      const sliderMaximum = Number(priceMaxSlider.max);
      const minimumPercent = sliderMaximum
        ? (minimumPrice / sliderMaximum) * 100
        : 0;
      const maximumPercent = sliderMaximum
        ? (maximumPrice / sliderMaximum) * 100
        : 100;

      priceMinValue.textContent = formatPrice(minimumPrice);
      priceMaxValue.textContent = formatPrice(maximumPrice);
      priceMinSlider.setAttribute("aria-valuetext", formatPrice(minimumPrice));
      priceMaxSlider.setAttribute("aria-valuetext", formatPrice(maximumPrice));
      priceRangeTrack.style.background =
        `linear-gradient(to right, #34312a ${minimumPercent}%, var(--color-accent) ${minimumPercent}%, ` +
        `var(--color-accent) ${maximumPercent}%, #34312a ${maximumPercent}%)`;

      pricePresets.forEach((preset) => {
        const isSelected =
          Number(preset.dataset.min) === minimumPrice &&
          Number(preset.dataset.max) === maximumPrice;
        preset.setAttribute("aria-pressed", String(isSelected));
      });
    };

    const updateFilterState = () => {
      categoryFilters.forEach((filter) => {
        filter
          .closest(".filter-option")
          .classList.toggle("is-selected", filter.checked);
      });

      const selectedCategories = getSelectedCategories();
      const hasCategoryFilter =
        !allCategoriesFilter.checked && selectedCategories.length > 0;
      const hasPriceFilter =
        Number(priceMinSlider.value) !== 0 ||
        Number(priceMaxSlider.value) !== Number(priceMaxSlider.max);
      const hasActiveFilters =
        searchInput.value.trim() !== "" ||
        hasCategoryFilter ||
        hasPriceFilter ||
        sortPrice.value !== "default";

      sidebar.classList.toggle("has-active-filters", hasActiveFilters);
      clearFiltersButton.hidden = !hasActiveFilters;
      updatePriceControls();
    };

    // Event delegation keeps Add Cart buttons working after filtering or sorting.
    shopContent.addEventListener("click", (event) => {
      const addButton = event.target.closest(".add-cart-btn");
      if (!addButton) {
        return;
      }

      const productCard = addButton.closest(".limited-card, .product-card");
      const selectedProduct = productForCard.get(productCard);
      if (selectedProduct) {
        addProductToCart(selectedProduct);
      }
    });

    // A shared grid lets price sorting order cards across all categories.
    const sortedSection = document.createElement("section");
    sortedSection.className = "category-section sorted-products-section";
    sortedSection.style.display = "none";

    const sortedHeading = document.createElement("h2");
    sortedHeading.className = "section-title";
    sortedHeading.textContent = "Sorted Products";

    const sortedGrid = document.createElement("div");
    sortedGrid.className = "product-columns";
    sortedSection.appendChild(sortedHeading);
    sortedSection.appendChild(sortedGrid);
    shopContent.appendChild(sortedSection);

    const updateProductOrder = (visibleProductCount) => {
      const sortingOption = sortPrice.value;

      if (sortingOption === "default") {
        sortedSection.style.display = "none";
        productSections.forEach((section) => {
          section.style.display = "";
        });

        // Appending cards in their original order restores each original grid.
        productCards.forEach((card) => {
          originalParentForCard.get(card).appendChild(card);
        });
        return;
      }

      const matchingCards = productCards.filter(
        (card) => card.style.display !== "none",
      );
      matchingCards.sort((cardA, cardB) => {
        const priceA = productForCard.get(cardA).price;
        const priceB = productForCard.get(cardB).price;

        return sortingOption === "price-low-high"
          ? priceA - priceB
          : priceB - priceA;
      });

      // Keep filtered-out cards hidden after the matching cards in the sorted grid.
      const hiddenCards = productCards.filter(
        (card) => card.style.display === "none",
      );
      matchingCards.concat(hiddenCards).forEach((card) => {
        sortedGrid.appendChild(card);
      });

      productSections.forEach((section) => {
        section.style.display = "none";
      });
      sortedSection.style.display = visibleProductCount > 0 ? "" : "none";
    };

    // Filter cards by the typed words, selected categories, and chosen price range.
    const searchProducts = () => {
      const searchTerm = searchInput.value.trim().toLowerCase();
      const selectedCategories = getSelectedCategories();
      const minimumPrice = Number(priceMinSlider.value);
      const maximumPrice = Number(priceMaxSlider.value);
      let visibleProductCount = 0;

      productCards.forEach((card) => {
        const product = productForCard.get(card);

        const searchableText = product
          ? `${product.name} ${product.category} ${product.description}`.toLowerCase()
          : card.textContent.toLowerCase();
        // includes() checks whether the lower-case product text contains the query.
        const matchesSearch =
          searchTerm === "" || searchableText.includes(searchTerm);
        const matchesCategory =
          allCategoriesFilter.checked ||
          (product && selectedCategories.includes(product.category));
        const matchesPrice =
          product &&
          product.price >= minimumPrice &&
          product.price <= maximumPrice;

        const matches = matchesSearch && matchesCategory && matchesPrice;

        // Inline display reliably overrides the card classes' CSS display rules.
        card.style.display = matches ? "" : "none";
        visibleProductCount += matches ? 1 : 0;
      });

      productCount.textContent =
        `Showing ${visibleProductCount} of ${products.length} ` +
        `${products.length === 1 ? "piece" : "pieces"}`;
      noResultsMessage.style.display =
        visibleProductCount === 0 ? "block" : "none";
      updateProductOrder(visibleProductCount);
      updateFilterState();
    };

    // Re-run the filter each time the search text changes.
    searchInput.addEventListener("input", searchProducts);
    categoryFilters.forEach((filter) => {
      filter.addEventListener("change", () => {
        if (filter === allCategoriesFilter) {
          if (filter.checked) {
            categoryFilters.forEach((categoryFilter) => {
              if (categoryFilter !== allCategoriesFilter) {
                categoryFilter.checked = false;
              }
            });
          } else if (getSelectedCategories().length === 0) {
            allCategoriesFilter.checked = true;
          }
        } else if (filter !== allCategoriesFilter) {
          allCategoriesFilter.checked = false;
          if (getSelectedCategories().length === 0) {
            allCategoriesFilter.checked = true;
          }
        }

        searchProducts();
      });
    });

    priceMinSlider.addEventListener("input", () => {
      if (Number(priceMinSlider.value) > Number(priceMaxSlider.value)) {
        priceMaxSlider.value = priceMinSlider.value;
      }
      searchProducts();
    });

    priceMaxSlider.addEventListener("input", () => {
      if (Number(priceMaxSlider.value) < Number(priceMinSlider.value)) {
        priceMinSlider.value = priceMaxSlider.value;
      }
      searchProducts();
    });

    pricePresets.forEach((preset) => {
      preset.addEventListener("click", () => {
        priceMinSlider.value = preset.dataset.min;
        priceMaxSlider.value = preset.dataset.max;
        searchProducts();
      });
    });

    clearFiltersButton.addEventListener("click", () => {
      searchInput.value = "";
      categoryFilters.forEach((filter) => {
        filter.checked = filter === allCategoriesFilter;
      });
      priceMinSlider.value = "0";
      priceMaxSlider.value = priceMaxSlider.max;
      sortPrice.value = "default";
      const clearedUrl = new URL(window.location.href);
      clearedUrl.searchParams.delete("q");
      clearedUrl.searchParams.delete("category");
      window.history.replaceState(
        window.history.state,
        "",
        `${clearedUrl.pathname}${clearedUrl.search}${clearedUrl.hash}`,
      );
      searchProducts();
    });

    sortPrice.addEventListener("change", searchProducts);

    // Keep Enter and the search button on the current page while filtering.
    if (searchForm) {
      searchForm.addEventListener("submit", (event) => event.preventDefault());
    }

    const quickViewModal = document.getElementById("quick-view-modal");
    const quickViewImage = document.getElementById("quick-view-image");
    const quickViewName = document.getElementById("quick-view-name");
    const quickViewPrice = document.getElementById("quick-view-price");
    const quickViewDescription = document.getElementById(
      "quick-view-description",
    );
    const quickViewDetails = document.getElementById("quick-view-details");
    const quickViewClose = document.getElementById("quick-view-close");

    if (
      quickViewModal &&
      quickViewImage &&
      quickViewName &&
      quickViewPrice &&
      quickViewDescription &&
      quickViewDetails &&
      quickViewClose
    ) {
      let closeAnimationTimer;

      const closeQuickView = () => {
        if (quickViewModal.hidden) {
          return;
        }

        quickViewModal.classList.remove("is-open");
        quickViewModal.classList.add("is-closing");
        quickViewModal.setAttribute("aria-hidden", "true");

        window.clearTimeout(closeAnimationTimer);
        closeAnimationTimer = window.setTimeout(() => {
          quickViewModal.classList.remove("is-closing");
          quickViewModal.hidden = true;
        }, 180);
      };

      // Listen on the shared shop area so sorting or filtering does not break buttons.
      shopContent.addEventListener("click", (event) => {
        const quickViewButton = event.target.closest(".quick-view-btn");

        if (!quickViewButton) {
          return;
        }

        const productId = Number(quickViewButton.dataset.productId);
        const selectedProduct = products.find(
          (product) => product.id === productId,
        );

        if (!selectedProduct) {
          return;
        }

        window.clearTimeout(closeAnimationTimer);
        quickViewImage.src = selectedProduct.image;
        quickViewImage.alt = selectedProduct.name;
        quickViewName.textContent = selectedProduct.name;
        quickViewPrice.textContent = `$${selectedProduct.price.toLocaleString("en-US")}`;
        quickViewDescription.textContent = selectedProduct.description;
        quickViewDetails.href = `product_detail.html?id=${selectedProduct.id}`;

        quickViewModal.hidden = false;
        quickViewModal.setAttribute("aria-hidden", "false");
        quickViewModal.classList.remove("is-closing");
        quickViewModal.classList.add("is-open");
        quickViewClose.focus();
      });

      quickViewClose.addEventListener("click", closeQuickView);

      quickViewModal.addEventListener("click", (event) => {
        if (event.target === quickViewModal) {
          closeQuickView();
        }
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
          closeQuickView();
        }
      });
    }

    searchProducts();
  },
  { once: true },
);

// Build the cart page from the saved Local Storage cart.
window.addEventListener(
  "load",
  () => {
    updateCartCounts();

    if (document.body.id !== "page-cart") {
      return;
    }

    const cartContainer = document.getElementById("cart-items");
    const emptyMessage = document.getElementById("empty-cart-message");
    const cartLayout = document.querySelector(".cart-layout");
    const itemCountElement = document.getElementById("cart-item-count");
    const subtotalElement = document.getElementById("cart-subtotal");
    if (
      !cartContainer ||
      !emptyMessage ||
      !cartLayout ||
      !itemCountElement ||
      !subtotalElement
    ) {
      return;
    }

    const renderCart = (animation = {}) => {
      const cartItems = getCartItems();
      cartContainer.replaceChildren();
      emptyMessage.hidden = cartItems.length > 0;
      cartLayout.classList.toggle("is-empty", cartItems.length === 0);

      cartItems.forEach((item) => {
        const row = document.createElement("article");
        row.className = "cart-item";
        if (animation.updatedId === item.id) {
          row.classList.add("is-updating");
        } else if (animation.updatedId === undefined) {
          row.classList.add("is-entering");
        }

        const image = document.createElement("img");
        image.className = "cart-item-image";
        image.src = item.image;
        image.alt = item.name;

        const info = document.createElement("div");
        info.className = "cart-item-info";
        const name = document.createElement("h3");
        name.className = "product-name";
        name.textContent = item.name;
        const price = document.createElement("p");
        price.className = "product-price";
        price.textContent = `${formatPrice(item.price)} each`;
        info.append(name, price);

        const quantity = document.createElement("div");
        quantity.className = "cart-item-qty cart-item-quantity";

        const quantityLabel = document.createElement("span");
        quantityLabel.className = "cart-quantity-label";
        quantityLabel.textContent = "Qty";

        const decreaseButton = document.createElement("button");
        decreaseButton.type = "button";
        decreaseButton.className = "cart-quantity-button";
        decreaseButton.textContent = "-";
        decreaseButton.setAttribute(
          "aria-label",
          `Decrease ${item.name} quantity`,
        );

        const quantityValue = document.createElement("span");
        quantityValue.className = "cart-quantity-value";
        quantityValue.textContent = String(item.quantity);
        quantityValue.setAttribute("aria-live", "polite");

        const increaseButton = document.createElement("button");
        increaseButton.type = "button";
        increaseButton.className = "cart-quantity-button";
        increaseButton.textContent = "+";
        increaseButton.setAttribute(
          "aria-label",
          `Increase ${item.name} quantity`,
        );

        const changeQuantity = (amount) => {
          const updatedCart = getCartItems();
          const cartItem = updatedCart.find((entry) => entry.id === item.id);
          if (!cartItem) {
            return;
          }

          cartItem.quantity = Math.max(1, Number(cartItem.quantity) + amount);
          saveCartItems(updatedCart);
          renderCart({ updatedId: item.id });
        };

        decreaseButton.addEventListener("click", () => changeQuantity(-1));
        increaseButton.addEventListener("click", () => changeQuantity(1));
        quantity.append(
          quantityLabel,
          decreaseButton,
          quantityValue,
          increaseButton,
        );

        const lineTotal = document.createElement("p");
        lineTotal.className = "cart-item-total";
        lineTotal.textContent = formatPrice(item.price * item.quantity);

        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.className = "remove-btn";
        removeButton.textContent = "Remove";
        removeButton.setAttribute(
          "aria-label",
          `Remove ${item.name} from cart`,
        );
        removeButton.addEventListener("click", () => {
          removeButton.disabled = true;
          row.classList.add("is-removing");
          const removalDelay = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
          ).matches
            ? 0
            : 220;
          window.setTimeout(() => {
            saveCartItems(
              getCartItems().filter((cartItem) => cartItem.id !== item.id),
            );
            renderCart();
          }, removalDelay);
        });

        row.append(image, info, quantity, lineTotal, removeButton);
        cartContainer.appendChild(row);
      });

      const subtotal = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0,
      );
      const itemCount = cartItems.reduce(
        (total, item) => total + item.quantity,
        0,
      );
      itemCountElement.textContent = String(itemCount);
      subtotalElement.textContent = formatPrice(subtotal);
      updateCartCounts();
    };

    refreshCartPage = renderCart;
    renderCart();
  },
  { once: true },
);

// Let visitors enable the hero video's original audio after a user gesture.
const heroVideo = document.querySelector(".hero-video");
const heroSoundToggle = document.querySelector(".hero-sound-toggle");

if (heroVideo && heroSoundToggle) {
  heroSoundToggle.addEventListener("click", () => {
    heroVideo.muted = !heroVideo.muted;
    heroSoundToggle.textContent = heroVideo.muted
      ? "Enable sound"
      : "Mute sound";
    heroSoundToggle.setAttribute(
      "aria-label",
      heroVideo.muted ? "Enable video sound" : "Mute video sound",
    );
    heroSoundToggle.setAttribute("aria-pressed", String(!heroVideo.muted));

    if (!heroVideo.muted) {
      const playback = heroVideo.play();
      if (playback && typeof playback.catch === "function") {
        playback.catch(() => {
          heroVideo.muted = true;
          heroSoundToggle.textContent = "Enable sound";
          heroSoundToggle.setAttribute("aria-label", "Enable video sound");
          heroSoundToggle.setAttribute("aria-pressed", "false");
        });
      }
    }
  });
}

// Homepage scroll reveals use one observer and remain visible without motion support.
(() => {
  if (
    document.body.id !== "page-home" ||
    !("IntersectionObserver" in window) ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  const revealTargets = document.querySelectorAll(
    "#page-home .categories .section-title, " +
      "#page-home .category-card, " +
      "#page-home .featured-products .section-title, " +
      "#page-home .product-card, " +
      "#page-home .brand-teaser",
  );

  if (!revealTargets.length) {
    return;
  }

  revealTargets.forEach((element, index) => {
    element.classList.add("home-reveal");
    element.style.setProperty("--home-reveal-delay", `${(index % 3) * 85}ms`);
  });

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -36px 0px" },
  );

  revealTargets.forEach((element) => revealObserver.observe(element));
})();

// About page reveals stay visible when scripts, observers, or motion are unavailable.
(() => {
  if (
    document.body.id !== "page-about" ||
    !("IntersectionObserver" in window) ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  const revealTargets = document.querySelectorAll("#page-about .about-reveal");
  if (!revealTargets.length) {
    return;
  }

  document.body.classList.add("about-motion-enabled");
  revealTargets.forEach((element, index) => {
    element.style.setProperty("--about-reveal-delay", `${(index % 2) * 90}ms`);
  });

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -36px 0px" },
  );

  revealTargets.forEach((element) => revealObserver.observe(element));
})();

// Contact validation uses the required fields; valid details are placed in a Gmail draft.
// The Contact form opens a pre-filled Gmail draft after validating locally.
(() => {
  if (document.body.id !== "page-contact") {
    return;
  }

  const contactForm = document.getElementById("contact-form");
  const statusMessage = document.getElementById("contact-status");
  if (!contactForm || !statusMessage) {
    return;
  }

  const recipientEmail = "rajsondagar11@gmail.com";
  const submitButton = contactForm.querySelector('button[type="submit"]');
  const formFields = contactForm.querySelectorAll(
    "input[required], textarea[required]",
  );
  let submissionHandled = false;

  const clearStatus = () => {
    statusMessage.textContent = "";
    statusMessage.hidden = true;
    submissionHandled = false;
    if (submitButton) {
      submitButton.disabled = false;
    }
  };

  contactForm.addEventListener("input", clearStatus);

  // Prevent a page reload, trim entries, and let the browser report missing or invalid values.
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    formFields.forEach((field) => {
      field.value = field.value.trim();
    });

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    if (submissionHandled) {
      return;
    }

    const name = contactForm.elements.name.value;
    const email = contactForm.elements.email.value;
    const subject = contactForm.elements.subject.value;
    const message = contactForm.elements.message.value;
    const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
    const gmailUrl =
      "https://mail.google.com/mail/?view=cm&fs=1" +
      `&to=${encodeURIComponent(recipientEmail)}` +
      `&su=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    submissionHandled = true;
    if (submitButton) {
      submitButton.disabled = true;
    }

    const gmailWindow = window.open(gmailUrl, "_blank");
    statusMessage.replaceChildren();

    if (gmailWindow) {
      gmailWindow.opener = null;
      statusMessage.textContent =
        "Gmail Compose opened in a new tab. Review the draft and press Send in Gmail.";
    } else {
      statusMessage.append(
        document.createTextNode(
          "Your browser blocked the Gmail tab. Open Gmail manually and copy this message into the draft: ",
        ),
      );

      const fallbackLink = document.createElement("a");
      fallbackLink.href = gmailUrl;
      fallbackLink.target = "_blank";
      fallbackLink.rel = "noopener noreferrer";
      fallbackLink.textContent = "open Gmail";
      statusMessage.appendChild(fallbackLink);

      const fallbackMessage = document.createElement("div");
      fallbackMessage.style.whiteSpace = "pre-wrap";
      fallbackMessage.textContent = body;
      statusMessage.appendChild(fallbackMessage);
    }

    statusMessage.hidden = false;
  });
})();
