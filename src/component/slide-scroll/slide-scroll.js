
import { BaseComponent } from "../base-class/base-class";

class SlideScroll extends BaseComponent {
    connectedCallback() {
        this.render();
        this.initSlider();
    }

    render() {
        this.innerHTML = `
        <div class="slide-scroll">
            <div class="next-btn" id="back-btn">
                <img src="/src/assets/icon/back.png" alt="back"/>
            </div>
            <div class="slide-scroll-class" id="scroll-container">
                ${[...Array(10)].map((_, i) => `
                    <div class="slide-item">
                        <img src="/src/assets/img/s${i + 1}.jpg" alt="slide"/>
                    </div>
                `).join('')}
            </div>
            <div class="next-btn" id="next-btn">
                <img src="/src/assets/icon/next.png" alt="next"/>
            </div>
        </div>
        `;
    }
    initSlider() {
        const slides = this.querySelectorAll(".slide-item");
        const container = this.querySelector("#scroll-container");
        let currentIndex = 0;
        const updateSlides = () => {
            slides.forEach((slide, i) => {
                slide.classList.toggle("active", i === currentIndex);
            });
            container.style.transform = `translateX(calc(50% - ${(currentIndex + 0.5) * (slides[0].offsetWidth + 20)}px))`;
        };
        this.querySelector("#next-btn").addEventListener("click", () => {
            currentIndex = (currentIndex + 1) % slides.length;
            updateSlides();
        });
        this.querySelector("#back-btn").addEventListener("click", () => {
            currentIndex = (currentIndex - 1 + slides.length) % slides.length;
            updateSlides();
        });
        updateSlides();
    }
}
customElements.define("slide-scroll", SlideScroll);
