export class BaseComponent extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    this.render();
  }

  static get observedAttributes() {
    return [];
  }

  attributeChangedCallback(name, oldValue, newValue) {
    this.render();
  }

  // To be overridden in subclasses
  render() {
    this.innerHTML = '';
  }

  getAttr(name, fallback = '') {
    return this.getAttribute(name) || fallback;
  }
}
