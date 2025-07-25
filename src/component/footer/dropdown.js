import { BaseComponent } from '../base-class/base-class.js';

class DropDown extends BaseComponent {
    static get observedAttributes() {
        return ['name']; 
    }
  
    render() {
        const name = this.getAttr('name', 'Shop and learn');
        this.innerHTML = `
            <div class="dropdown-content">
                <p>${name}</p>
                <div class="navContent-footer">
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
            </div>
        `;
        const p = this.querySelector('p');
        const menu = this.querySelector('.navContent-footer');

        p.addEventListener('click', () => {
        menu.classList.toggle('open');
        });
    }
}

customElements.define('dropdown-footer', DropDown);
