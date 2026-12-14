class GlobalFooter extends HTMLElement {
  connectedCallback() {
    const currentYear = new Date().getFullYear();

    this.innerHTML = `
      <footer>
        <p>&copy; ${currentYear} RETRO REWIND. All rights reserved.</p> <!-- Interpolates the current year into the copyright notice -->
        <nav>
          <p>Privacy Policy</p> <!-- No page is required for this link -->
          <p>Terms of Service</p> <!-- No page is required for this link -->
          <a href="contact.html">Contact</a> <!-- Targets the "contact" page for html -->
        </nav>
      </footer>
    `;
  }
}

customElements.define('global-footer', GlobalFooter);
