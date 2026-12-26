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
    await page.goto(map);
    const threshold = page.getByRole("slider", { name: "止まった回数" });
    assert(await page.locator("#scenery").isHidden());
    assert.equal(await page.locator("#stops circle:visible").count(), 20);
    await threshold.press("End");
    assert.equal(await page.locator("#stops circle:visible").count(), 7);
    assert.equal(await page.locator("#count").innerText(), "7回以上 · 1か所");
    await page.getByRole("radio", { name: "重ねる" }).check();
    await page.getByRole("button", { name: "English" }).click();
    await page.reload();
    assert.equal(await page.locator("#count").innerText(), "7+ stops · 1 place");
    assert(await page.locator("#scenery").isVisible());
    await page.getByRole("slider").press("Home");
    assert.equal(page.url(), map + "#en");
    assert.equal(await page.locator("#stops circle:visible").count(), 20);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320);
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

for (const engine of [chromium, webkit]) {
  test(`${engine.name()} compares a human pause with the dog's week without recording it`, async t => {
    const browser = await engine.launch();
    t.after(() => browser.close());
    const page = await browser.newPage({ offline: true, viewport: { width: 320, height: 680 } });
    page.setDefaultTimeout(4000);
    await page.goto(map + "#en-pauses-7");
    const before = page.url();
    await page.getByRole("button", { name: "Take a walk" }).click();
    assert.ok(await page.locator("#scenery").isVisible());
    assert.ok(await page.locator("#stops").isHidden());
    for (const [place, count] of [["Bridge", 2], ["Swings", 0], ["Pole", 7]]) {
      await page.getByRole("button", { name: place, exact: true }).press("Enter");
      assert.ok(await page.locator("#pin").isVisible());
      assert.ok(await page.locator("#stops").isHidden());
      await page.getByRole("button", { name: "Compare" }).press("Enter");
      assert.equal(await page.locator("#stops circle:visible").count(), 20);
      assert.match(await page.locator("#meeting").innerText(), new RegExp(count + " stops"));
      assert.equal(page.url(), before);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320);
    }
    await page.getByRole("button", { name: "日本語" }).click();
    assert.match(await page.locator("#meeting").innerText(), /7回/);
    await page.getByRole("button", { name: "地図に戻る" }).click();
    assert.ok(await page.locator("#pin").isHidden());
    assert.equal(await page.locator("#stops circle:visible").count(), 7);
    assert.equal(page.url(), map + "#ja-pauses-7");
    await page.getByRole("button", { name: "散歩してみる" }).click();
    assert.ok(await page.locator("#pin").isHidden());
    await page.reload();
    assert.equal(await page.locator("#stops circle:visible").count(), 7);
    assert.equal(await page.evaluate(() => localStorage.length), 0);
  });
}

for (const engine of [chromium, webkit]) {
  test(engine.name() + " finds one-off stops without losing the previous weekly view", async t => {
    const browser = await engine.launch();
    t.after(() => browser.close());
    const page = await browser.newPage({ offline: true, viewport: { width: 320, height: 720 } });
    page.setDefaultTimeout(3500);
    await page.goto(map + "#ja-pauses-7");
    await page.locator("#once").click();
    assert.match(await page.innerText("#rare"), /重ねる/);
    assert.doesNotMatch(await page.innerText("#rare"), /電柱|公園/);
    await page.locator("#both").check();
    assert.match(await page.innerText("#rare"), /電柱/);
    await page.locator("#once").click();
    await page.getByRole("button", {name: "一度きりの場所だけ"}).press("Enter");
    assert.deepEqual(await page.locator("#stops g:visible").evaluateAll(rows => rows.map(row => row.id)),
                     ["stop-turn", "stop-far", "stop-gate", "stop-end"]);
    assert.ok(await page.locator(".together").isHidden());
    assert.ok(await page.locator("#visits").isHidden());
    await page.locator("#route").check();
    assert.ok(await page.locator("#rare").isHidden());
    await page.locator("#both").check();
    await page.getByRole("button", {name: "English"}).click();
    await page.locator("#pauses").check();
    assert.match(await page.innerText("#rare"), /Choose Both/);
    assert.doesNotMatch(await page.innerText("#rare"), /pole|park/);
    await page.locator("#both").check();
    await page.reload();
    assert.match(await page.innerText("#rare"), /pole/);
    assert.equal(await page.locator("#stops circle:visible").count(), 4);
    assert.ok(await page.getByRole("button", {name: /Only stops/, pressed: true}).isVisible());
    await page.locator("#journey").click();
    await page.locator("#pole").click();
    await page.locator("#compare").click();
    assert.equal(await page.locator("#stops circle:visible").count(), 20);
    await page.locator("#journey").click();
    assert.equal(await page.locator("#stops circle:visible").count(), 4);
    await page.locator("#once").click();
    assert.equal(page.url(), map + "#en-7");
    assert.equal(await page.locator("#stops circle:visible").count(), 7);
    assert.equal(await page.locator("#count").innerText(), "7+ stops · 1 place");
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320);
  });
}
