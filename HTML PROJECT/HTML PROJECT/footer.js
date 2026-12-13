class GlobalFooter extends HTMLElement {
  connectedCallback() {
    const currentYear = new Date().getFullYear();

    this.innerHTML = `
      <footer>
        <p>&copy; ${currentYear} RETRO REWIND. All rights reserved.</p>
        <nav>
          <p>Privacy Policy</p>
          <p>Terms of Service</p>
          <a href="contact.html">Contact</a>
        </nav>
      </footer>
    `;
  }
}

customElements.define('global-footer', GlobalFooter);