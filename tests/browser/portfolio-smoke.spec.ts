import { expect, type Page, test } from "@playwright/test";

const projectRoutes = [
  "/projects/optimus-erp-platform/",
  "/projects/m-v-events-mobile-app/",
  "/projects/codifly-web-and-mobile-delivery/",
] as const;
const routes = ["/", "/projects/", ...projectRoutes, "/about/", "/contact/"] as const;
const cvHref = "/cv/CV-Duncan-De-Vlaminck-EN.pdf";

const mainNavigation = (page: Page) => page.getByRole("navigation", { name: "Main" });
const demo = (page: Page, id: "project-planning" | "job-planning") =>
  page.locator(`[data-demo="${id}"]`);

const dragTo = async (page: Page, from: string, to: string) => {
  const source = page.locator(from);
  await source.scrollIntoViewIfNeeded();
  const start = await source.boundingBox();
  const end = await page.locator(to).boundingBox();
  if (!start || !end) throw new Error("Expected both ends of the drag to be on the page.");

  await page.mouse.move(start.x + 12, start.y + 10);
  await page.mouse.down();
  await page.mouse.move(start.x + 30, start.y + 20);
  await page.mouse.move(end.x + end.width / 2, end.y + end.height / 2, { steps: 4 });
  await page.mouse.up();
};

test.describe("page health", () => {
  for (const route of routes) {
    test(`${route} renders without errors, broken images or horizontal overflow`, async ({
      page,
    }) => {
      const errors: string[] = [];
      page.on("console", (message) => {
        if (message.type() === "error") errors.push(message.text());
      });
      page.on("pageerror", (error) => errors.push(error.message));

      await page.goto(route);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("h1")).toBeVisible();
      await expect(mainNavigation(page)).toBeVisible();

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, `${route} should not overflow horizontally`).toBeLessThanOrEqual(1);

      await page.evaluate(() => {
        for (const image of document.images) image.loading = "eager";
      });
      await expect
        .poll(() =>
          page.evaluate(() =>
            [...document.images]
              .filter((image) => image.offsetParent !== null && image.naturalWidth === 0)
              .map((image) => image.src),
          ),
        )
        .toEqual([]);

      expect(errors).toEqual([]);
    });
  }
});

test.describe("getting around", () => {
  test("internal links are prefetched", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("a[data-astro-prefetch]")).not.toHaveCount(0);

    const scripts = await page.evaluate(() =>
      Promise.all(
        [...document.querySelectorAll<HTMLScriptElement>('script[type="module"][src]')].map(
          async ({ src }) => (await fetch(src)).text(),
        ),
      ),
    );
    expect(scripts.some((script) => script.includes("astroPrefetch"))).toBe(true);
  });

  test("the main navigation reaches every section", async ({ page }) => {
    await page.goto("/");

    for (const [name, path] of [
      ["Work", "/projects/"],
      ["About", "/about/"],
      ["Contact", "/contact/"],
    ]) {
      await mainNavigation(page).getByRole("link", { name }).click();
      await expect(page).toHaveURL(new RegExp(`${path}$`));
      await expect(mainNavigation(page).getByRole("link", { name })).toHaveAttribute(
        "aria-current",
        "page",
      );
    }
  });

  test("the work page links to every project", async ({ page }) => {
    await page.goto("/projects/");
    for (const route of projectRoutes) {
      await expect(page.locator(`main a[href="${route}"]`)).toHaveCount(1);
    }

    await page.getByRole("link", { name: "See the M&V Events app" }).click();
    await expect(page).toHaveURL(/\/projects\/m-v-events-mobile-app\/$/);
  });
});

test.describe("contact", () => {
  test("the contact page offers email, LinkedIn and the CV, without a form", async ({ page }) => {
    await page.goto("/contact/");
    const main = page.getByRole("main");

    await expect(main.getByRole("link", { name: "Email" })).toHaveAttribute(
      "href",
      "mailto:duncandv123@gmail.com",
    );
    await expect(main.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/duncandv",
    );
    const cv = main.getByRole("link", { name: "Download my CV" });
    await expect(cv).toHaveAttribute("href", cvHref);
    await expect(cv).toHaveAttribute("download", "CV-Duncan-De-Vlaminck-EN.pdf");
    await expect(page.locator("form")).toHaveCount(0);
  });

  test("the CV is served as a PDF", async ({ request }) => {
    const response = await request.get(cvHref);
    expect(response.ok()).toBe(true);
    expect(response.headers()["content-type"]).toContain("application/pdf");
  });
});

test.describe("Optimus screens", () => {
  test("the theme switch changes the screenshot and the larger view", async ({ page }) => {
    await page.goto("/");
    const black = page.locator(".screen .screen-black");
    const blue = page.locator(".screen .screen-blue");
    await expect(black).toBeVisible();
    await expect(blue).toBeHidden();

    await page.getByText("Blue theme").click();
    await expect(black).toBeHidden();
    await expect(blue).toBeVisible();

    await page.getByRole("button", { name: "View larger" }).click();
    const dialog = page.getByRole("dialog", { name: "Optimus home screen, larger" });
    await expect(dialog.locator(".screen-blue")).toBeVisible();
    await expect(dialog.locator(".screen-black")).toBeHidden();

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });

  test("choosing an extracted field marks where it came from", async ({ page }) => {
    await page.goto("/projects/optimus-erp-platform/");
    const date = page.locator("mark", { hasText: "Thursday 1 April 2027" });
    const before = await date.evaluate((mark) => getComputedStyle(mark).backgroundColor);

    await page.getByText("deliveryDate").click();
    await expect(page.getByRole("radio", { name: /deliveryDate/ })).toBeChecked();
    await expect(date).not.toHaveCSS("background-color", before);
  });
});

test.describe("project planning demo", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("tapping a job and then a day moves it and updates the hours", async ({ page }) => {
    const root = demo(page, "project-planning");
    await root.locator('[data-job="c2"]').click();
    await root.locator('[data-cell="1:4"]').click();

    await expect(root.locator('[data-cell="1:4"] [data-job="c2"]')).toBeVisible();
    await expect(root.locator("[data-note]")).toHaveText(
      "ELE job moved to Harbour School, Thu 01/04.",
    );
  });

  test("a job can't move to a project without that skill", async ({ page }) => {
    const root = demo(page, "project-planning");
    await root.locator('[data-job="c5"]').click();
    await root.locator('[data-cell="4:4"]').click();

    await expect(root.locator('[data-cell="2:4"] [data-job="c5"]')).toHaveCount(1);
    await expect(root.locator("[data-note]")).toContainText("Mill Apartments has no HVAC work");
  });

  test("done and cancelled jobs stay where they are", async ({ page }) => {
    const root = demo(page, "project-planning");
    await root.locator('[data-job="c1"]').click();
    await expect(root.locator("[data-note]")).toContainText("That job is done");
    await root.locator('[data-job="c9"]').click();
    await expect(root.locator("[data-note]")).toContainText("That job is cancelled");
  });

  test("planning a skill adds a job and lowers the hours still to plan", async ({ page }) => {
    const root = demo(page, "project-planning");
    const skill = root.locator('[data-skill="ELE"][data-project="3"]');
    await expect(skill).toContainText("56");

    await skill.press("Enter");
    await expect(root.locator('[data-cell="3:2"] [data-job]')).toHaveCount(1);
    await expect(skill).toContainText("48");
    await expect(skill).toBeFocused();
  });

  test("the filter hides other projects", async ({ page }) => {
    const root = demo(page, "project-planning");
    await root.getByLabel("Filter projects").fill("clinic");
    await expect(root.locator("[data-row]")).toHaveCount(1);
    await expect(root.locator("[data-row]")).toContainText("Linden Clinic");
  });

  test("a mouse can drag a job to another day", async ({ page, isMobile }) => {
    test.skip(isMobile || (page.viewportSize()?.width ?? 0) < 1000, "Phones tap instead of drag.");
    await dragTo(page, '[data-job="c2"]', '[data-cell="1:4"]');
    await expect(page.locator('[data-cell="1:4"] [data-job="c2"]')).toBeVisible();
    await expect(page.locator(".plan-ghost")).toHaveCount(0);
  });
});

test.describe("job planning demo", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("an unassigned job can go to a technician and back", async ({ page }) => {
    const root = demo(page, "job-planning");
    await root.locator('[data-job="j10"]').click();
    await root.locator('[data-cell="SDU:2"]').click();
    await expect(root.locator('[data-cell="SDU:2"] [data-job="j10"]')).toBeVisible();
    await expect(root.locator('[data-cell="SDU:2"]')).toContainText("2h / 8h");
    await expect(root.locator("[data-unassigned]")).toContainText("3 jobs, 12:30 hours");

    await root.locator('[data-job="j10"]').click();
    await root.locator("[data-unassigned]").click({ position: { x: 5, y: 5 } });
    await expect(root.locator('[data-unassigned] [data-job="j10"]')).toBeVisible();
  });

  test("arrow keys move the focused job", async ({ page }) => {
    const root = demo(page, "job-planning");
    const job = root.locator('[data-job="j2"]');
    await job.press("ArrowRight");
    await expect(root.locator('[data-cell="LPE:4"] [data-job="j2"]')).toBeFocused();
  });

  test("planning on a day off gives a warning", async ({ page }) => {
    const root = demo(page, "job-planning");
    await root.locator('[data-job="j13"]').click();
    await root.locator('[data-cell="KHA:3"]').click();
    await expect(root.locator("[data-note]")).toHaveText(
      "HEL218 is planned for Karim Haddad on Wed 31/03, but that day is leave.",
    );
  });

  test("filters and the start times change the cards", async ({ page }) => {
    const root = demo(page, "job-planning");
    await root.getByRole("button", { name: "HVAC", exact: true }).click();
    await expect(root.locator('[data-job="j2"]')).toHaveCount(0);
    await expect(root.locator('[data-job="j6"]')).toContainText("6:00");
    await root.getByRole("button", { name: "Start", exact: true }).click();
    await expect(root.locator('[data-job="j6"]')).toContainText("08:00");
  });
});
