import '@bbva-web-components/bbva-core-scoped-custom-element-registry';
import {
  html,
  fixture,
  assert,
  fixtureCleanup
} from '@open-wc/testing';
import '../water-counter-base.js';

suite('WaterCounterBase', () => {
  let el;

  teardown(() => fixtureCleanup());

  suite('default', () => {
    setup(async () => {
      el = await fixture(html`
        <water-counter-base></water-counter-base>
      `);
      await el.updateComplete;
    });

    test('a11y', async () => {
      await assert.isAccessible(el);
    });

    test('increments and decrements the water counter', async () => {
      const [decrementButton, incrementButton] = el.shadowRoot.querySelectorAll('button');

      incrementButton.click();
      await el.updateComplete;
      assert.equal(el.contador, 1);

      decrementButton.click();
      await el.updateComplete;
      assert.equal(el.contador, 0);

      decrementButton.click();
      await el.updateComplete;
      assert.equal(el.contador, 0);
    });

    test('updates the remaining glasses when the goal changes', async () => {
      const input = el.shadowRoot.querySelector('input');
      input.value = '8';
      input.dispatchEvent(new Event('input'));
      await el.updateComplete;

      el.incrementarContador();
      await el.updateComplete;

      assert.equal(el.meta, 8);
      assert.equal(el.faltante, 7);
    });
  });
});
