import { BaseComponent } from '../base-class/base-class.js';

class BaseButton extends BaseComponent {
  static get observedAttributes() {
    return ['name', 'variant', 'href']; 
  }

  render() {
    const name = this.getAttr('name', 'World');
    const variant = this.getAttr('variant', 'primary');
    const href = this.getAttribute('href');
    const known = ['name', 'variant', 'href'];
    const extraAttributes = Array.from(this.attributes)
      .filter(attr => !known.includes(attr.name))
      .map(attr => `${attr.name}="${attr.value}"`)
      .join(' ');

    if (href) {
      this.innerHTML = `
        <a class="btn ${variant}" href="${href}" ${extraAttributes}>
          ${name}
        </a>
      `;
    } else {
      this.innerHTML = `
        <button class="btn ${variant}" ${extraAttributes}>
          ${name}
        </button>
      `;
    }
  }
}

customElements.define('base-button', BaseButton);

// usage

//  <base-button name="Submit" variant="primary"></base-button>
// <base-button name="Delete" variant="danger" disabled></base-button>
// <base-button name="Google" variant="secondary" href="https://google.com" target="_blank"></base-button>
