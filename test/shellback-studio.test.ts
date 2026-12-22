import { html } from 'lit';
import { fixture, expect } from '@open-wc/testing';
import { ShellbackStudio } from '../src/ShellbackStudio.js';
import '../src/shellback-studio.js';

describe('ShellbackStudio', () => {
  it('has a default header "Hey there" and counter 5', async () => {
    const el = await fixture<ShellbackStudio>(html`<shellback-studio></shellback-studio>`);

    expect(el.header).to.equal('Hey there');
    expect(el.counter).to.equal(5);
  });

  it('increases the counter on button click', async () => {
    const el = await fixture<ShellbackStudio>(html`<shellback-studio></shellback-studio>`);
    el.shadowRoot!.querySelector('button')!.click();

    expect(el.counter).to.equal(6);
  });

  it('can override the header via attribute', async () => {
    const el = await fixture<ShellbackStudio>(html`<shellback-studio header="attribute header"></shellback-studio>`);

    expect(el.header).to.equal('attribute header');
  });

  it('passes the a11y audit', async () => {
    const el = await fixture<ShellbackStudio>(html`<shellback-studio></shellback-studio>`);

    await expect(el).shadowDom.to.be.accessible();
  });
});
