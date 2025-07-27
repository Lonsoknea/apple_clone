import { BaseComponent } from '../base-class/base-class.js';
import "../index.js";

class BannerCard extends BaseComponent {
  static get observedAttributes() {
    return ['title', 'subtitle', 'button1', 'button2', 'img', 'link', 'theme'];
  }

  render() {
    const title = this.getAttr('title', null);
    const subtitle = this.getAttr('subtitle', null);
    const button1 = this.getAttr('button1', null);
    const button2 = this.getAttr('button2', null);
    const img = this.getAttr('img', null);
    const link = this.getAttr('link', '#');
    const theme = this.getAttr('theme', 'white').toLowerCase();

    let cardClass = 'banner-white';
    switch (theme) {
      case 'black':
        cardClass = 'banner-black';
        break;
      case 'white':
      default:
        cardClass = 'banner-white';
        break;
    }

    this.innerHTML = `
      <div class="banner ${cardClass}">
        <div class="banner-content">
          ${title ? `<h1 class="banner-title">${title}</h1>` : ''}
          ${subtitle ? `<p class="banner-subtitle">${subtitle}</p>` : ''}
          ${(button1 || button2) ? `
            <div class="button-group-banner">
              ${button1 ? `<base-button name="${button1}" variant="primary" href="${link}"></base-button>` : ''}
              ${button2 ? `<base-button name="${button2}" variant="secondary" href="${link}"></base-button>` : ''}
            </div>
          ` : ''}
          ${img ? `<img class="banner-img" src="${img}" alt="img banner"/>` : ''}
        </div>
      </div>
    `;
  }
}

customElements.define('banner-card-top', BannerCard);
