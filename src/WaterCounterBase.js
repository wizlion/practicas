import { LitElement, html } from 'lit';
import { getComponentSharedStyles } from '@bbva-web-components/bbva-core-lit-helpers';
import styles from './water-counter-base.css.js';
import '@bbva-web-components/bbva-core-icon/bbva-core-icon.js';
import { sphericaBack, sphericaNext, sphericaReturnMoney } from '@bbva-web-components/bbva-foundations-icons';
import '@bbva-web-components/bbva-core-input';
import { BbvaCoreInput } from '@bbva-web-components/bbva-core-input';
customElements.define('custom-input', BbvaCoreInput);
import { BbvaCoreIntlMixin as Intl} from '@bbva-web-components/bbva-core-intl-mixin';


/**
 * ![Lit component](https://img.shields.io/badge/Lit-component-blue.svg)
 *
 * This component ...
 *
 * Example:
 *
 * ```html
 *   <water-counter-base></water-counter-base>
 * ```
 */
export class WaterCounterBase extends Intl(LitElement) {
  static get properties() {
    return {
      contador: {
        type: Number,
      },
      faltante: {
        type: Number,
      },
      meta: {
        type: Number,
      },
      premium:{
        type: Boolean,
      }
    };
  }

  constructor() {
    super();
    this.contador = 0;
    this.faltante = 0;
    this.meta = 0;
    this.premium = false; 
  }

  static get styles() {
    return [
      styles,
      getComponentSharedStyles('water-counter-base-shared-styles'),
    ];
  }

  /**
   * incrementa en 1 por cada click en el boton de incrementar, actualiza el faltante
   */
  incrementarContador() {
    this.contador += 1;
    this.actualizarFaltante();
  }

  /**
   * decrementa en 1 por cada click en el boton de decrementar, actualiza el faltante
   */
  decrementarContador() {
    this.contador = Math.max(this.contador - 1, 0);
    this.actualizarFaltante();
  }

  /**
   * resetea el contador y la meta a 0, actualiza el faltante
   */
  resetContador(){
    this.meta = 0;
    this.contador = 0;
    this.actualizarFaltante();
  }

  /**
   * @event water-counter-base-meta-updated
   * @type {CustomEvent}
   * @property {number} meta - meta de vasos de agua a tomar
   * @param {Event} event Actualiza la meta de vasos de agua a tomar, hace el recalculo y refresca la meta, faltante y cuantos vasos lleva
   */
  actualizarMeta(event) {
    this.meta = Number(event.target.value) || 0;
    this.actualizarFaltante();
    this.dispatchEvent(new CustomEvent('water-counter-base-meta-updated',{
      bubbles: true,
      composed: true,
      detail: {
        meta: this.meta
      }
    }));
  }

  /**
   * actualiza el faltante de vasos de agua a tomar
   */
  actualizarFaltante() {
    this.faltante = Math.max(this.meta - this.contador, 0);
  }

  /**
   * si la meta es 0 o el contador es mayor o igual a la meta, deshabilita el boton de incrementar
   * @returns true / false
   */
  disabledButtonNext(){
    if(this.meta === 0 || this.contador >= this.meta){
      return true;
    }
    return false; 
  }

  /**
   * si la meta es 0 o el contador es menor o igual a 0, deshabilita el boton de decrementar
   * @returns true / false
   */
  disabledButtonBack(){
    if(this.contador <= 0){
      return true;
    }
    return false;
  }

  /**
   * si la meta es 0, deshabilita el boton de resetear
   * @returns true / false
   */
  disabledButtonReset(){
    if(this.meta === 0){
      return true;
    }
    return false;
  }

  /**
   * Si no es premium, la meta siempre será 10
   */
  isPremium(){
    this.meta = this.premium ? this.meta : 10;
  }


  render() {
    this.isPremium();
    return html`
    <center>
      <div>
        <!-- seccion resumen -->
        <section class="resumen">
          <h3>${this.t('info-water-glasses-tracker-title')}</h3>
          <h4 class="contador">${this.contador}</h4>
          <h3>${this.t('info-water-glasses-tracker-description', {'glassesWater' : this.contador})}</h3>
        </section>
        <!-- seccion resumen -->

        <!-- seccion acciones -->
        <section class="acciones">
          <button @click="${this.decrementarContador}" aria-label="Restar un vaso" ?disabled="${this.disabledButtonBack()}">
            <bbva-core-icon .icon="${sphericaBack()}"></bbva-core-icon>
          </button>

          <progress
            class="acciones__progreso"
            value="${this.contador}"
            max="${this.meta || 1}"
            aria-label="Progreso de la meta diaria"
          ></progress>

          <button @click="${this.incrementarContador}" aria-label="Sumar un vaso" ?disabled="${this.disabledButtonNext()}">
            <bbva-core-icon .icon="${sphericaNext()}"></bbva-core-icon>
          </button>
        </section>
        <!-- seccion acciones -->

        <!-- seccion progreso -->
        <div class="progreso">
          <section">
            <h3>${this.t('info-water-glasses-tracker-goal', { 'goalGlasses': this.meta})}</h3>
          </section>
          <br>
          <!-- seccion progreso -->
          <section>
            <h3>${this.t('info-water-glasses-tracker-resume', { 'remainingGlasses': this.faltante })}</h3>
          </section>
          <!-- seccion progreso -->
        </div>
      </div>

      <div>
        <!-- seccion meta -->
        <section class="meta">
          <p class="meta-title">
            ${this.t('info-water-glasses-tracker-daily-goal')}
          </p>
          <custom-input type="number" .value="${this.meta}" min="0" max="100" @input="${this.actualizarMeta}" ?disabled="${!this.premium}"></custom-input>
          <br>
          <button @click="${this.resetContador}" aria-label="Resetear contador" ?disabled="${this.disabledButtonReset() || !this.premium}">
            <bbva-core-icon .icon="${sphericaReturnMoney()}"></bbva-core-icon>
          </button>
        </section>
        <!-- seccion meta -->

        <!-- seccion mensaje -->        
        ${this.meta > 0 ? 
          this.faltante === 0 && this.contador === this.meta ?
          html`
          <section class="message-ok">
            <h3>${this.t('info-water-glasses-tracker-message-ok')}</h3>
          </section>
          ` : 
          html`
          <section class="message-nok">
            <h3>${this.t('info-water-glasses-tracker-message-nok')}</h3>
          </section>
          `
        : 
          html`
          <section class="message">
            <h3>${this.t('info-water-glasses-tracker-message')}</h3>
          </section>
          `
        }        
        <!-- seccion mensaje -->
      </div>

    </center>
      <slot></slot>
    `;
  }
}
