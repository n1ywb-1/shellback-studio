import { ClientFunction } from 'testcafe';

export const applicationUrl =
  process.env.TESTCAFE_APP_URL ??
  'http://127.0.0.1:8080/demo/components/shellback-atom.html';

export const atomDemoReady = ClientFunction(
  () =>
    document.querySelector('main')?.getAttribute('data-ready') === 'true' &&
    Boolean(customElements.get('shellback-atom')),
);

export async function ready(t: TestController): Promise<void> {
  await t
    .expect(atomDemoReady())
    .ok('The atom component demo must load its custom element and model', {
      timeout: 10000,
    });
}
