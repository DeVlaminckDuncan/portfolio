import { expect, type Page, test } from "@playwright/test";

const projectRoutes = [
  "/projects/optimus-erp-platform/",
  "/projects/m-v-events-mobile-app/",
  "/projects/codifly-web-and-mobile-delivery/",
] as const;
const routes = ["/", "/projects/", ...projectRoutes, "/about/", "/contact/"] as const;
const languages = [
  { prefix: "", lang: "en", navigation: "Main", cv: "CV-Duncan-De-Vlaminck-EN.pdf" },
  {
    prefix: "/nl",
    lang: "nl-BE",
    navigation: "Hoofdnavigatie",
    cv: "CV-Duncan-De-Vlaminck-NL.pdf",
  },
  {
    prefix: "/fr",
    lang: "fr-BE",
    navigation: "Navigation principale",
    cv: "CV-Duncan-De-Vlaminck-FR.pdf",
  },
] as const;

const mainNavigation = (page: Page, name = "Main") => page.getByRole("navigation", { name });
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
  const pages = languages.flatMap(({ prefix, lang, navigation }) =>
    [...routes, "/404.html"].map((route) => ({ route: `${prefix}${route}`, lang, navigation })),
  );

  for (const { route, lang, navigation } of pages) {
    test(`${route} renders without errors, broken images or horizontal overflow`, async ({
      page,
    }) => {
      const errors: string[] = [];
      page.on("console", (message) => {
        if (message.type() === "error") errors.push(message.text());
      });
      page.on("pageerror", (error) => errors.push(error.message));

      await page.goto(route);
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("h1")).toBeVisible();
      await expect(mainNavigation(page, navigation)).toBeVisible();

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

  test("the home page links to the demos and the email example", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("link", { name: "Try the planning demos" })).toHaveAttribute(
      "href",
      "#planning",
    );
    await page.getByRole("link", { name: "From an email to a record in the ERP" }).click();
    await expect(page).toHaveURL(/\/projects\/optimus-erp-platform\/#email$/);
    await expect(page.locator("#email")).toBeInViewport();
  });

  test("the home page links to the story of the planning screens", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Why I rebuilt the planning screens" }).click();
    await expect(page).toHaveURL(/\/projects\/optimus-erp-platform\/#planning$/);
    await expect(page.locator("#planning")).toBeInViewport();
    await expect(page.getByRole("link", { name: "Try the planning demos" })).toHaveAttribute(
      "href",
      "/#planning",
    );
  });

  test("the footer offers the CV on project pages", async ({ page }) => {
    await page.goto("/fr/projects/m-v-events-mobile-app/");
    await expect(page.locator('footer a[href^="/cv/"]')).toHaveAttribute(
      "href",
      "/cv/CV-Duncan-De-Vlaminck-FR.pdf",
    );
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

test.describe("page not found", () => {
  test("an address that does not exist shows the 404 page", async ({ page }) => {
    const response = await page.goto("/does-not-exist/");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("This page doesn’t exist.");

    await page.getByRole("link", { name: /Planning demos$/ }).click();
    await expect(page).toHaveURL(/:\d+\/#planning$/);
    await expect(page.locator("#planning")).toBeInViewport();
  });

  test("each language has its own page, which search engines skip", async ({ page }) => {
    for (const { prefix } of languages) {
      await page.goto(`${prefix}/404.html`);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
      await expect(page.locator('link[rel="canonical"], link[rel="alternate"]')).toHaveCount(0);

      const links = (selector: string) =>
        page
          .locator(selector)
          .evaluateAll((elements) => elements.map((element) => element.getAttribute("href")));
      expect(await links("main a")).toEqual([
        `${prefix}/`,
        `${prefix}/projects/`,
        `${prefix}/#planning`,
        `${prefix}/contact/`,
      ]);
      expect(await links("a[hreflang]")).toEqual(["/", "/nl/", "/fr/"]);
    }
  });
});

test.describe("languages", () => {
  test("the language switcher keeps the page and the links keep the language", async ({ page }) => {
    await page.goto("/projects/optimus-erp-platform/");
    await page.getByRole("link", { name: /^NL/ }).click();
    await expect(page).toHaveURL(/\/nl\/projects\/optimus-erp-platform\/$/);

    await mainNavigation(page, "Hoofdnavigatie").getByRole("link", { name: "Over mij" }).click();
    await expect(page).toHaveURL(/\/nl\/about\/$/);

    await page.getByRole("link", { name: /^FR/ }).click();
    await expect(page).toHaveURL(/\/fr\/about\/$/);
    await expect(page.getByRole("link", { name: /^FR/ })).toHaveAttribute("aria-current", "true");

    await page.getByRole("link", { name: /^EN/ }).click();
    await expect(page).toHaveURL(/:\d+\/about\/$/);
  });

  test("links inside a translated page stay in that language", async ({ page }) => {
    for (const { prefix } of languages.slice(1)) {
      for (const route of routes) {
        await page.goto(`${prefix}${route}`);
        const strayLinks = await page
          .locator('a[href^="/"]:not([hreflang]):not([download])')
          .evaluateAll(
            (links, start) =>
              links
                .map((link) => link.getAttribute("href"))
                .filter((href) => !href?.startsWith(start)),
            `${prefix}/`,
          );
        expect(strayLinks, `${prefix}${route}`).toEqual([]);
      }
    }
  });

  test("every page points search engines to its other languages", async ({ page }) => {
    const site = "https://duncandevlaminck.be";
    for (const { prefix } of languages) {
      await page.goto(`${prefix}/about/`);
      const alternates = await page
        .locator('link[rel="alternate"]')
        .evaluateAll((links) =>
          links.map((link) => [link.getAttribute("hreflang"), link.getAttribute("href")]),
        );
      expect(alternates).toEqual([
        ["en", `${site}/about/`],
        ["nl-BE", `${site}/nl/about/`],
        ["fr-BE", `${site}/fr/about/`],
        ["x-default", `${site}/about/`],
      ]);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        `${site}${prefix}/about/`,
      );
    }
  });

  test("the planning demos answer in the language of the page", async ({ page }) => {
    await page.goto("/nl/");
    let root = demo(page, "project-planning");
    await root.locator('[data-job="c2"]').click();
    await root.locator('[data-cell="1:4"]').click();
    await expect(root.locator("[data-note]")).toHaveText(
      "ELE-job verplaatst naar Havenschool, do 01/04.",
    );
    await expect(root.locator('[data-job="c4"]')).toContainText("7,5");

    await page.goto("/fr/");
    root = demo(page, "job-planning");
    await root.locator('[data-job="j13"]').click();
    await root.locator('[data-cell="KHA:3"]').click();
    await expect(root.locator("[data-note]")).toHaveText(
      "HEL218 est planifié pour Karim Haddad, mer. 31/03, mais un congé est prévu ce jour-là.",
    );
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
    await expect(main.getByRole("link", { name: "Download my CV" })).toBeVisible();
    await expect(page.locator("form")).toHaveCount(0);
  });

  for (const { prefix, lang, cv } of languages) {
    test(`the ${lang} pages offer the CV in that language as a PDF`, async ({ page, request }) => {
      for (const route of ["/", "/about/", "/contact/"]) {
        await page.goto(`${prefix}${route}`);
        const link = page.getByRole("main").locator('a[href^="/cv/"]');
        await expect(link).toHaveAttribute("href", `/cv/${cv}`);
        await expect(link).toHaveAttribute("download", cv);
      }

      const response = await request.get(`/cv/${cv}`);
      expect(response.ok()).toBe(true);
      expect(response.headers()["content-type"]).toContain("application/pdf");
    });
  }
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

    await page.getByRole("button", { name: "View the Optimus home screen larger" }).click();
    const dialog = page.getByRole("dialog", { name: "Optimus home screen, larger" });
    await expect(dialog.locator(".screen-blue")).toBeVisible();
    await expect(dialog.locator(".screen-black")).toBeHidden();

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });

  test("the close button closes the larger view", async ({ page }) => {
    await page.goto("/projects/optimus-erp-platform/");
    await page.getByRole("button", { name: "View the Optimus home screen larger" }).click();
    const dialog = page.getByRole("dialog", { name: "Optimus home screen, larger" });
    await dialog.getByRole("button", { name: "Close" }).click();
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

  test("choosing words in the email selects their field", async ({ page }) => {
    await page.goto("/projects/optimus-erp-platform/");
    for (const [words, field] of [
      ["Mertens Pumps", "supplier"],
      ["4 x Circulation pump CP-32", "lines[0]"],
      ["10 x Gasket set 32 mm", "lines[1]"],
      ["Thursday 1 April 2027", "deliveryDate"],
      ["€ 918.00", "totalExclVat"],
      ["OC-20418", "reference"],
    ] as const) {
      const mark = page.locator("mark", { hasText: words });
      await mark.click();
      await expect(page.getByRole("radio", { name: field })).toBeChecked();
      await page.mouse.move(0, 0);
      await expect(mark).toHaveCSS("background-color", "rgb(123, 181, 213)");
    }
  });
});

test.describe("planning demos on a phone", () => {
  test.use({ viewport: { width: 390, height: 664 } });

  test("both start at the first day with jobs and keep the message in view", async ({ page }) => {
    await page.goto("/");
    for (const [id, job] of [
      ["project-planning", "c2"],
      ["job-planning", "j2"],
    ] as const) {
      const root = demo(page, id);
      await root.locator("[data-filter]").scrollIntoViewIfNeeded();
      await expect(root.locator(".plan-day.is-today")).toBeInViewport({ ratio: 0.9 });
      await root.locator(`[data-job="${job}"]`).click();
      await expect(root.locator("[data-note]")).toHaveText("Selected. Now pick a day in the grid.");
      await expect(root.locator("[data-note]")).toBeInViewport({ ratio: 1 });
    }
  });
});

test.describe("dragging with a finger", () => {
  test.beforeEach(async ({ page, browserName, isMobile }) => {
    test.skip(browserName !== "chromium" || !isMobile, "Only Chromium can send real touches.");
    await page.goto("/");
    await demo(page, "project-planning").locator("[data-filter]").scrollIntoViewIfNeeded();
  });

  const touch = async (page: Page) => {
    const session = await page.context().newCDPSession(page);
    return (type: "touchStart" | "touchMove" | "touchEnd", x = 0, y = 0) =>
      session.send("Input.dispatchTouchEvent", {
        type,
        touchPoints: type === "touchEnd" ? [] : [{ x, y }],
      });
  };
  const middle = async (page: Page, selector: string) => {
    const box = await page.locator(selector).boundingBox();
    if (!box) throw new Error(`${selector} is not on the page.`);
    return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
  };

  test("holding a job and moving it to another day drags it", async ({ page }) => {
    const send = await touch(page);
    const from = await middle(page, '[data-job="c2"]');
    const to = await middle(page, '[data-cell="1:2"]');
    const pageScroll = await page.evaluate(() => window.scrollY);

    await send("touchStart", from.x, from.y);
    await expect(page.locator(".plan-ghost")).toBeVisible();
    await send("touchMove", from.x, from.y + 20);
    await send("touchMove", to.x, to.y);
    await send("touchEnd");

    await expect(page.locator('[data-cell="1:2"] [data-job="c2"]')).toBeVisible();
    await expect(page.locator(".plan-ghost, .is-selected")).toHaveCount(0);
    expect(await page.evaluate(() => window.scrollY)).toBe(pageScroll);
  });

  test("holding a job at the edge scrolls to the next days", async ({ page }) => {
    const send = await touch(page);
    const grid = demo(page, "project-planning").locator("[data-grid]");
    const from = await middle(page, '[data-job="c2"]');
    const before = await grid.evaluate((element) => element.scrollLeft);

    await send("touchStart", from.x, from.y);
    await expect(page.locator(".plan-ghost")).toBeVisible();
    await send("touchMove", from.x + 20, from.y);
    await send("touchMove", 370, from.y);
    await expect
      .poll(() => grid.evaluate((element) => element.scrollLeft))
      .toBeGreaterThan(before + 100);
    await send("touchEnd");
    await expect(page.locator(".plan-ghost")).toHaveCount(0);
  });

  test("a swipe that starts on a job scrolls and leaves the job", async ({ page }) => {
    const send = await touch(page);
    const from = await middle(page, '[data-job="c2"]');
    const before = await page.evaluate(() => window.scrollY);

    await send("touchStart", from.x, from.y);
    for (let step = 1; step <= 6; step++) await send("touchMove", from.x, from.y - step * 25);
    await send("touchEnd");

    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(before + 50);
    await expect(page.locator('[data-cell="1:3"] [data-job="c2"]')).toHaveCount(1);
    await expect(page.locator(".plan-ghost, .is-selected")).toHaveCount(0);
  });
});

test.describe("project planning demo", () => {
  test("holding a job does not select its text", async ({ page }) => {
    const job = page.locator('[data-job="c2"]');
    const selection = await job.evaluate((element) =>
      getComputedStyle(element).getPropertyValue("-webkit-user-select"),
    );
    expect(selection).toBe("none");
  });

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

  test("a selected job can go to a day that already has one", async ({ page }) => {
    const root = demo(page, "job-planning");
    await root.locator('[data-job="j10"]').click();
    await root.locator('[data-cell="LPE:3"] [data-job]').first().click();
    await expect(root.locator('[data-cell="LPE:3"] [data-job="j10"]')).toBeVisible();
  });

  test("tapping another unassigned job selects that one instead", async ({ page }) => {
    const root = demo(page, "job-planning");
    await root.locator('[data-job="j10"]').click();
    await root.locator('[data-job="j13"]').click();
    await expect(root.locator(".is-selected")).toHaveAttribute("data-job", "j13");
    await expect(root.locator("[data-unassigned] [data-job]")).toHaveCount(4);
  });

  test("selecting with the keyboard explains the arrow keys", async ({ page }) => {
    const root = demo(page, "job-planning");
    await root.locator('[data-job="j2"]').press("Enter");
    await expect(root.locator("[data-note]")).toContainText("arrow keys");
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

  test("the search covers planned and unassigned jobs", async ({ page }) => {
    const root = demo(page, "job-planning");
    await root.getByLabel("Search jobs").fill("clinic");
    await expect(root.locator("[data-grid] [data-job]")).toHaveCount(2);
    await expect(root.locator("[data-unassigned] [data-job]")).toHaveCount(1);
    await expect(root.locator("[data-unassigned]")).toContainText("1 job, 1:30 hours");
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
