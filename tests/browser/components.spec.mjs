import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/examples/");
});

test("renders all public elements without page errors", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));

  await expect(page.locator("liquid-glass-card").first()).toBeVisible();
  await expect(page.locator("liquid-glass-button").first()).toBeVisible();
  await expect(page.locator("liquid-glass").first()).toBeVisible();

  const registered = await page.evaluate(() =>
    ["liquid-glass", "liquid-glass-card", "liquid-glass-button"].every((name) =>
      Boolean(customElements.get(name)),
    ),
  );
  expect(registered).toBe(true);
  expect(errors).toEqual([]);
});

test("reacts to shared attributes and clamps refraction", async ({ page }) => {
  const result = await page.evaluate(() => {
    const element = document.createElement("liquid-glass");
    element.textContent = "Attribute test";
    document.body.append(element);

    element.setAttribute("appearance", "tinted");
    element.setAttribute("interactive", "");
    element.setAttribute("refraction", "");
    element.setAttribute("refraction-scale", "1000");

    const surface = element.shadowRoot.querySelector(".lg");
    const displacement = element.shadowRoot.querySelector("feDisplacementMap");
    return {
      interactive: surface.classList.contains("lg--interactive"),
      refracting: surface.classList.contains("lg--refract"),
      scale: displacement?.getAttribute("scale") ?? null,
      tint: getComputedStyle(element)
        .getPropertyValue("--lg-tint-strength")
        .trim(),
    };
  });

  expect(result.interactive).toBe(true);
  expect(result.tint).toBe("0.15");
  if (result.refracting) expect(result.scale).toBe("32");
  else expect(result.scale).toBeNull();
});

test("rejects executable URLs and supports disabled controls", async ({
  page,
}) => {
  const result = await page.evaluate(() => {
    const unsafe = document.createElement("liquid-glass-button");
    unsafe.setAttribute("href", "java\nscript:alert(1)");
    unsafe.setAttribute("target", "_BLANK");
    unsafe.textContent = "Unsafe";
    document.body.append(unsafe);

    const disabled = document.createElement("liquid-glass-button");
    disabled.setAttribute("disabled", "");
    disabled.setAttribute("type", "invalid");
    disabled.textContent = "Disabled";
    document.body.append(disabled);

    return {
      href: unsafe.shadowRoot.querySelector("a").getAttribute("href"),
      rel: unsafe.shadowRoot.querySelector("a").getAttribute("rel"),
      disabled: disabled.shadowRoot.querySelector("button").disabled,
      type: disabled.shadowRoot.querySelector("button").type,
    };
  });

  expect(result).toEqual({
    href: "#",
    rel: "noopener noreferrer",
    disabled: true,
    type: "button",
  });
});

test("keeps focus visible inside clipped controls", async ({ page }) => {
  const control = page
    .locator("liquid-glass-button")
    .first()
    .locator(".control");
  await control.focus();

  const focusStyle = await control.evaluate((element) => {
    const style = getComputedStyle(element);
    return {
      offset: style.outlineOffset,
      style: style.outlineStyle,
      width: style.outlineWidth,
    };
  });

  expect(focusStyle.style).toBe("solid");
  expect(focusStyle.width).toBe("2px");
  expect(focusStyle.offset).toBe("-3px");
});

test("has no horizontal overflow at a compact mobile width", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload();

  const dimensions = await page.evaluate(() => ({
    client: document.documentElement.clientWidth,
    scroll: document.documentElement.scrollWidth,
  }));
  expect(dimensions.scroll).toBeLessThanOrEqual(dimensions.client);
});
