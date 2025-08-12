

import { BaseComponent } from "../base-class/base-class";

class SlideScroll extends BaseComponent {
    render() {
        this.innerHTML = `
        <div class="slide-scroll">
            <div class="next-btn" id="back-btn">
                <img src="/src/assets/icon/back.png" alt="back"/>
            </div>

            <div class="slide-scroll-class" id="scroll-container">
                ${[...Array(10)].map((_, i) => `
                    <img src="/src/assets/img/s${i + 1}.jpg" alt="slide"/>
                `).join('')}
            </div>

            <div class="next-btn" id="next-btn">
                <img src="/src/assets/icon/next.png" alt="next"/>
            </div>
        </div>
        `;
    }
}

customElements.define("slide-scroll", SlideScroll);
