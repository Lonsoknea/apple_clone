import { BaseComponent } from "../base-class/base-class";

class SlideScroll extends BaseComponent {

    render(){
        this.innerHTML =`
        <div class="slide-scroll">
            <div class="slide-scroll-class">
                <img src="/src/assets/img/s1.jpg" alt="slide"/>
                <img src="/src/assets/img/s2.jpg" alt="slide"/>
                <img src="/src/assets/img/s3.jpg" alt="slide"/>
                <img src="/src/assets/img/s4.jpg" alt="slide"/>
                <img src="/src/assets/img/s5.jpg" alt="slide"/>
                <img src="/src/assets/img/s6.jpg" alt="slide"/>
                <img src="/src/assets/img/s7.jpg" alt="slide"/>
                <img src="/src/assets/img/s8.jpg" alt="slide"/>
                <img src="/src/assets/img/s9.jpg" alt="slide"/>
                <img src="/src/assets/img/s10.jpg" alt="slide"/>
            </div>
        </div>
        `;
    }
}
customElements.define('slide-scroll',SlideScroll);