import { BaseComponent } from '../base-class/base-class.js';

class MyElement extends BaseComponent {
  static get observedAttributes() {
    return ['name']; 
  }
  render() {
    const name = this.getAttr('name', 'World');
    this.innerHTML = `<p>Hello ni nea testing , ${name}!</p>`;
  }
}

customElements.define('my-element', MyElement);

