import { BaseComponent } from "../base-class/base-class.js";

class MyCarousel extends BaseComponent {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.scrollAmount = 0;
    this.scrollStep = 2;

    this.cardData = [
      { title: "Apple Arcade", img: "/src/assets/img/v1.webp" },
      { title: "Strength with Gregg", img: "/src/assets/img/v2.webp" },
      { title: "A-List Pop", img: "/src/assets/img/v3.webp" },
      { title: "Balatro+", img: "/src/assets/img/v4.webp" },
      { title: "Calm Combos", img: "/src/assets/img/v5.webp" },
      { title: "Seth Rogen Interview", img: "/src/assets/img/v6.webp" },
      { title: "Seth Rogen Interview", img: "/src/assets/img/v7.webp" },
      { title: "Seth Rogen Interview", img: "/src/assets/img/v8.webp" },
      { title: "Seth Rogen Interview", img: "/src/assets/img/v9.webp" },
      { title: "Seth Rogen Interview", img: "/src/assets/img/v10.webp" },
      { title: "Seth Rogen Interview", img: "/src/assets/img/v11.webp" },
      { title: "Seth Rogen Interview", img: "/src/assets/img/v12.webp" },
      { title: "PGA TOUR Pro Golf", img: "/src/assets/img/v13.webp" }
    ];
  }

  connectedCallback() {
    this.render();
    this.startAutoScroll();
  }

  render() {
    const style = `
      <style>
        .carousel {
          display: flex;
          overflow-x: hidden;
          width: 100%;
          min-width:300px;
        }
        .card {
          flex: 0 0 auto;
          width: 300px;
          height: 200px;
          margin-right: 10px;
          background-size: cover;
          background-position: center;
          position: relative;
          color: white;
          font-weight: bold;
          display: flex;
          align-items: flex-end;
          padding: 10px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.3);
        }
        .card-content {
          background: rgba(0, 0, 0, 0.5);
          padding: 5px 10px;
          border-radius: 5px;
        }
      </style>
    `;

    const cardsHtml = this.cardData.map(card => `
      <div class="card" style="background-image: url(${card.img});">
        <div class="card-content">${card.title}</div>
      </div>
    `).join('');

    this.shadowRoot.innerHTML = `
      ${style}
      <div class="carousel">${cardsHtml}</div>
    `;

    this.carouselEl = this.shadowRoot.querySelector('.carousel');
  }

  startAutoScroll() {
    this.interval = setInterval(() => {
      const maxScroll = this.carouselEl.scrollWidth - this.carouselEl.clientWidth;
      this.scrollAmount += this.scrollStep;
      if (this.scrollAmount >= maxScroll) this.scrollAmount = 0;
      this.carouselEl.scrollTo({
        left: this.scrollAmount,
        behavior: 'smooth'
      });
    }, 30);
  }

  disconnectedCallback() {
    clearInterval(this.interval);
  }
}

customElements.define('my-carousel', MyCarousel);
