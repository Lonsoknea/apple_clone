import { BaseComponent } from '../base-class/base-class.js';

class Header extends BaseComponent {
  render() {
    this.innerHTML = `
        <div class="header">
            <div class="logo">
                <img src="/src/assets/icon/apple-logo.png" alt="logo" style="width: 65px; height: auto;" />
            </div>
            <div class="navContent">
                <a href="#">
                    Store
                </a>
                <a href="#">
                    Mac
                </a>
                <a href="#">
                    iPad
                </a>
                <a href="#">
                    iPhone
                </a>
                <a href="#">
                    Watch
                </a>
                <a href="#">
                    Version
                </a>
                <a href="#">
                    AirPods
                </a>
                <a href="#">
                    TV & Home
                </a>
                <a href="#">
                    Entertainment
                </a>
                <a href="#">
                    Accessories
                </a>
                <a href="#">
                    Support
                </a>
            </div>
            <div class="nav">
                <div class="navLinks">
                    <img src="/src/assets/icon/search.png" alt="search" style="width: 22px; height: 22px;" />
                    <img src="/src/assets/icon/cart.png" alt="cart"/>
                    <div class="menu">
                        <img src="/src/assets/icon/hamburger.png" alt="hamburger"/>
                    </div>
                </div>
            </div>
        </div>
    `;
  }
}

customElements.define('header-component', Header);

