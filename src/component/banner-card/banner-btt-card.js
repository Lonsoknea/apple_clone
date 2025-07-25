import { BaseComponent } from '../base-class/base-class.js';
import "../index.js"; 


class BannerCard extends BaseComponent {
  static get observedAttributes() {
    return ['title', 'subtitle','button1','button2','img','link'];
  }

  render() {
  const title = this.getAttr('title', null);
  const subtitle = this.getAttr('subtitle', null);
  const button1 = this.getAttr('button1', null);
  const button2 = this.getAttr('button2', null);
  const img = this.getAttr('img', null);
  const link = this.getAttr('link', '#');

  this.innerHTML = `
    <div class="banner">
      <div class="banner-content">
        ${img ? `<img class="banner-img" src="${img}" alt="img banner"/>` : ''}

        ${title ? `<h1 class="banner-title">${title}</h1>` : ''}
        ${subtitle ? `<p class="banner-subtitle">${subtitle}</p>` : ''}

        ${button1 || button2 ? `
          <div class="button-group-banner">
            ${button1 ? `<base-button name="${button1}" variant="primary" href="${link}"></base-button>` : ''}
            ${button2 ? `<base-button name="${button2}" variant="secondary" href="${link}"></base-button>` : ''}
          </div>
        ` : ''}

      </div>
    </div>
  `;
}
}   

customElements.define('banner-card-btt', BannerCard);



// // usage 
//  <banner-card-btt 
//     title="iPhone" 
//     subtitle="Meet the iPhone 16 family."
//     button1="Learn more"
//     button2="Shop iPhone"
//     img="/src/assets/img/3-iphone.jpg"
//     link="#"
// ></banner-card-btt>