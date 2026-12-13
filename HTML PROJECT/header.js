class GlobalHeader extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <header>
        <!-- Targets the whole item of the navbar -->
        <nav class="navbar">
        
          <!-- Separate my main logo from my other text links, so I can place them like this -->
          <!-- (LOGO/HOME BUTTON)            (SHOP) --- (ABOUT) --- (CONTACT) -->

          <a href="index.html" class="Brand Logo">
            <img src="img/retro_rewind-ai_logo.jpg" alt="Retro Rewind - Home">
          </a>

          <ul class="nav-links">
            <!-- TEXT LINKS -->
            <li><a href="about.html">About</a></li> <!-- Targets the "about" page for html -->
            <li><a href="shop.html">Shop</a></li> <!-- Targets the "shop" page for html -->
            <li><a href="contact.html">Contact</a></li> <!-- Targets the "contact" page for html -->
          </ul>
        </nav>
      </header>
    `;
  }
}

// The custom tag name must contain a hyphen
customElements.define('global-header', GlobalHeader);