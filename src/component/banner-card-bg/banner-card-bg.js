

import { BaseComponent } from "../base-class/base-class";

class BannerCard extends BaseComponent {
    static get observedAttributes(){
        return ["img","title","paragrab","btn1","t_btn1","btn2","t_btn2","position","p_color"]
    }
    render() {
        const img = this.getAttr("img",null);
        const title = this.getAttr("title",null);
        const paragrab = this.getAttr("paragrab",null);
        const btn1 = this.getAttr("btn1",null);
        const t_btn1 = this.getAttr("t_btn1",null);
        const btn2 = this.getAttr("btn2",null);
        const t_btn2 = this.getAttr("t_btn2",null);
        const position = this.getAttr("position",null);
        const p_color = this.getAttr("p_color",null); 
        const posClass = position =="top" ? "container-top" : "container-bottom";
        this.innerHTML = `
            <section 
            class="hero-banner"
            style="--bg-img: url('${img}') ; --text-color: ${p_color || 'inherit'}"
            >
            <div class="container ${posClass}">
                ${title ? `<h1>${title}</h1>` : ""}
                ${paragrab ? `<p>${paragrab}</p>` : ""}
                <div class="g_btn">
                    ${btn1 ? `<base-button class="bt" name="${btn1}" variant="${t_btn1}"></base-button>` : ""}
                    ${btn2 ? `<base-button class="bt" name="${btn2}" variant="${t_btn2}"></base-button>` : ""}
                </div>
            </div>
            </section>
            
        `;
    }
  

}

customElements.define("banner-card-bg", BannerCard);
