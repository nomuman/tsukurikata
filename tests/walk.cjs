const assert = require("node:assert/strict");
const { test } = require("node:test");
const { pathToFileURL } = require("node:url");
const { chromium, webkit } = require("playwright");

const map = pathToFileURL("examples/walk.html").href;

for (const engine of [chromium, webkit]) {
  test(`${engine.name()} restores the chosen language and layer offline`, async t => {
    const browser = await engine.launch();
    t.after(() => browser.close());
    const page = await browser.newPage({ offline: true, viewport: { width: 320, height: 640 } });
    await page.goto(map + "#en");
    await page.getByRole("radio", { name: "Route" }).check();
    await page.reload();
    assert.equal(await page.title(), "A town without roads");
    assert(await page.locator("#stops").isHidden());
    await page.getByRole("button", { name: "日本語" }).click();
    await page.getByRole("radio", { name: "点だけ" }).check();
    const saved = page.url();
    await page.goto("about:blank");
    await page.goto(saved);
    assert(await page.getByRole("radio", { name: "点だけ" }).isChecked());
    assert(await page.locator("#scenery").isHidden());
    assert(await page.locator("#stops").isVisible());
    await page.goto(map + "#en-unknown");
    await page.getByRole("radio", { name: "重ねる", checked: true }).waitFor();

    const plain = await browser.newPage({ offline: true, javaScriptEnabled: false });
    await plain.goto(map);
    assert.equal(await plain.getByRole("button").count(), 0);
    await plain.getByRole("radio", { name: "散歩道" }).check();
    assert(await plain.locator("#stops").isHidden());
    assert(await plain.locator("#scenery").isVisible());
  });
}
