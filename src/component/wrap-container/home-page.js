import { BaseComponent } from '../base-class/base-class.js';

class HomePage extends BaseComponent {
  render() {
    this.innerHTML = `
    <div class="fbanner">
        <banner-card-bg 
            img="/src/assets/img/1.jpg"
            title="iPhone"
            paragrab="Meet the iPhone 16 family"
            btn1="Learn more"
            t_btn1="primary"
            btn2="Shop"
            t_btn2="secondary"
            position="top"
        ></banner-card-bg>
        <banner-card-bg 
            img="/src/assets/img/2.jpg"
            title="MacBook Air"
            paragrab="Meet the iPhone 16 family"
            btn1="Learn more"
            t_btn1="primary"
            btn2="Buy"
            t_btn2="secondary"
            position="top"
        ></banner-card-bg>
        <banner-card-bg 
            img="/src/assets/img/3.jpg"
            t_btn1="primary"
            btn2="Shop"
            t_btn2="secondary"
            position="bottom"
        ></banner-card-bg>
        <div class="twobanner">
            <banner-card-bg 
                img="/src/assets/img/7.jpg"
                title="iPad Pro"
                paragrab="Meet the iPhone 16 family"
                btn1="Learn more"
                t_btn1="primary"
                btn2="Buy"
                t_btn2="secondary"
                position="top"
                p_color="white"
            ></banner-card-bg>
            <banner-card-bg 
                img="/src/assets/img/4.jpg"
                title="Apple Intelligence"
                paragrab="Point.Shoot.Cook With visual intelligence."
                btn1="Watch the chip"
                t_btn1="primary"
                btn2="Learn more"
                t_btn2="secondary"
                position="bottom"
                p_color="white"
            ></banner-card-bg>
        </div>
        <div class="twobanner">
            <banner-card-bg 
                img="/src/assets/img/5.jpg"
                title="MacBook Pro"
                paragrab="A work of smart"
                btn1="Learn more"
                t_btn1="primary"
                btn2="Buy"
                t_btn2="secondary"
                position="top"
                p_color="white"
            ></banner-card-bg>
            <banner-card-bg 
                img="/src/assets/img/6.jpg"
                title="AirPords Pro 2"
                paragrab="Now with a Hearing Aid feature"
                btn1="Watch the chip"
                t_btn1="primary"
                btn2="Learn more"
                t_btn2="secondary"
                position="bottom"
                p_color="white"
            ></banner-card-bg>
        </div>
        <div class="twobanner">
            <banner-card-bg 
                img="/src/assets/img/8.jpg"
                title="Trade In"
                paragrab="Get $160-$600 in credit when you trade in iPhone 12 or higher."
                btn1="Get you estimate"
                t_btn1="primary"
                position="top"
            ></banner-card-bg>
            <banner-card-bg 
                img="/src/assets/img/9.jpg"
                title="Card"
                paragrab="Get up to 3% Daily Cash back with Apple Card."
                btn1="Learn more"
                t_btn1="primary"
                btn2="Apply now"
                t_btn2="secondary"
                position="top"
            ></banner-card-bg>
        </div>
    </div>
    `;
  }
}

customElements.define('home-page', HomePage);

