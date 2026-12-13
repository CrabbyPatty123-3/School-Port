import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const width of [1366, 390, 320]) {
    const p = await browser.newPage({
      viewport: { width, height: 820 },
      hasTouch: width < 500,
      reducedMotion: width === 1366 ? "no-preference" : "reduce",
    });
    p.setDefaultTimeout(4000);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    await p.goto("http://127.0.0.1:4173/");
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: "/tmp/preview" + width + ".jpg" });
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth === innerWidth,
      ),
    );
    if (width < 500)
      assert.equal(
        await p.evaluate(
          () => getComputedStyle(document.documentElement).scrollBehavior,
        ),
        "auto",
      );
    for (const id of ["about", "journey", "reflection", "certificate"]) {
      if (width < 500) await p.locator(".menu").tap();
      await p.locator('nav a[href="#' + id + '"]').click();
      await p.waitForTimeout(width < 500 ? 100 : 1100);
      assert(p.url().endsWith("#" + id));
      assert(
        await p
          .locator("#" + id)
          .evaluate((e) => e.getBoundingClientRect().top < innerHeight),
      );
      if (!["journey", "certificate"].includes(id)) continue;
      for (const button of await p.locator("#" + id + " .action").all()) {
        await button.evaluate((e) => {
          e.scrollIntoView({ behavior: "instant", block: "center" });
          e.focus();
        });
        const y = await p.evaluate(() => scrollY);
        await p.keyboard.press("Enter");
        const d = p.locator("dialog[open]");
        await d.waitFor();
        await p.waitForTimeout(300);
        assert(await d.evaluate((e) => e.scrollWidth === e.clientWidth));
        if (id === "journey") {
          assert(await d.evaluate((e) => e.scrollHeight > e.clientHeight));
          await d.evaluate((e) => (e.scrollTop = e.scrollHeight));
          if (await d.getByText("Next day").count()) {
            await d.getByText("Next day").click();
            assert.equal(await d.evaluate((e) => e.scrollTop), 0);
            await d.getByText("Previous day").click();
          }
        } else {
          await p.getByLabel("Zoom in").click();
          assert(
            await p
              .locator(".sheet")
              .evaluate((e) => e.scrollWidth > e.clientWidth),
          );
          await p.getByLabel("Zoom out").click();
        }
        await p.keyboard.press("Escape");
        await d.waitFor({ state: "hidden" });
        await p.waitForTimeout(100);
        assert(await button.evaluate((e) => e === document.activeElement));
        assert.equal(await p.evaluate(() => scrollY), y);
      }
    }
    assert.deepEqual(errors, []);
    if (width === 390) {
      await p.route("**/photos/firstDayFlight2-*", (r) => r.abort());
      await p.reload();
      await p.locator(".sky [role=status]").waitFor();
    }
    console.log(width, "passed");
    await p.close();
  }
} finally {
  await browser.close();
}
