import { BaseComponent } from '../base-class/base-class.js';
import "../index.js"; 


class BannerCard extends BaseComponent {
  static get observedAttributes() {
    return ['title', 'subtitle'];
  }

  render() {
    const title = this.getAttr('title', 'Apple Product');
    const subtitle = this.getAttr('subtitle', 'Innovation at its best');

    this.innerHTML = `
      <div class="banner">
        <div class="banner-content">
            <img class="banner-img" src="/src/assets/img/3-iphone.jpg" alt="logo"/>
            <h1 class="banner__title">${title}</h1>
            <p class="banner__subtitle">${subtitle}</p>v
            <div class="button-group-banner">
                <base-button name="Learn more" variant="secondary" href="#learn"></base-button>
                <base-button name="Buy" variant="primary" href="#buy"></base-button>
            </div>
        </div>
      </div>
    `;
  }
}   

customElements.define('banner-card', BannerCard);

