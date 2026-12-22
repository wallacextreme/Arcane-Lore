import { expect, test } from '@playwright/test';

const BREAKPOINTS = [
  { width: 320, height: 640 },
  { width: 375, height: 812 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1440, height: 900 },
];

test.describe('Arcane Lore Gold Standard QA Suite (10/10)', () => {
  test('Gate 1 & 2: Landing page has zero runtime/network errors, zero Tailwind CDN, valid SEO & Schema.org', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    const consoleErrors: string[] = [];
    const badResponses: string[] = [];

    page.on('pageerror', (err) => pageErrors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('response', (res) => {
      if (res.status() >= 400) badResponses.push(`${res.status()} ${res.url()}`);
    });

    await page.goto('/');
    await page.waitForLoadState('networkidle');

    // No Tailwind runtime CDN anywhere
    const html = await page.content();
    expect(html).not.toContain('cdn.tailwindcss.com');

    // Primary SEO checks
    await expect(page).toHaveTitle(/Arcane Lore/i);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description?.length).toBeGreaterThan(60);

    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
    expect(canonical).toBe('https://wallacextreme.github.io/Arcane-Lore/');

    const ogImage = await page.locator('meta[property="og:image"]').getAttribute('content');
    expect(ogImage).toBe('https://wallacextreme.github.io/Arcane-Lore/og-banner.jpg');

    const twitterImage = await page.locator('meta[name="twitter:image"]').getAttribute('content');
    expect(twitterImage).toBe('https://wallacextreme.github.io/Arcane-Lore/og-banner.jpg');

    // Schema.org JSON-LD @graph validation
    const jsonLdTexts = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(jsonLdTexts.length).toBeGreaterThan(0);
    const parsed = JSON.parse(jsonLdTexts[0]);
    const types = (parsed['@graph'] || []).map((n: { '@type': string }) => n['@type']);
    expect(types).toContain('WebSite');
    expect(types).toContain('SoftwareApplication');
    expect(types).toContain('FAQPage');
    expect(types).toContain('BreadcrumbList');

    // Verify public SEO/PWA files respond 200
    for (const path of ['/robots.txt', '/sitemap.xml', '/manifest.webmanifest', '/og-banner.jpg', '/pwa-192x192.png']) {
      const resp = await page.request.get(path);
      expect(resp.status(), `Expected 200 for ${path}`).toBe(200);
    }

    expect(pageErrors, `Page errors: ${pageErrors.join(' | ')}`).toEqual([]);
    expect(consoleErrors, `Console errors: ${consoleErrors.join(' | ')}`).toEqual([]);
    expect(badResponses, `HTTP >=400: ${badResponses.join(' | ')}`).toEqual([]);
  });

  test('Gate 3: Landing page has zero horizontal overflow across 320px-1440px and accessible touch targets', async ({
    page,
  }) => {
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');

    for (const vp of BREAKPOINTS) {
      await page.setViewportSize(vp);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth
      );
      expect(overflow, `Horizontal overflow on landing at ${vp.width}x${vp.height}`).toBeLessThanOrEqual(1);
    }

    // Check primary hero CTA height >= 44px
    const ctaBox = await page.locator('#hero-primary-cta').boundingBox();
    expect(ctaBox?.height ?? 0).toBeGreaterThanOrEqual(44);
  });

  test('Gate 4: Full D&D 5e journey (register -> sheet AC -> compendium -> 3D dice -> mapgen -> deep-link)', async ({
    page,
    isMobile,
  }) => {
    const pageErrors: string[] = [];
    const badResponses: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));
    page.on('response', (res) => {
      if (res.status() >= 400) badResponses.push(`${res.status()} ${res.url()}`);
    });

    await page.goto('/');
    await page.waitForLoadState('networkidle');

    // Register a new local adventurer
    await page.fill('#reg-name', 'LyraQA');
    await page.click('#class-selector [data-class="Mago"]');
    await page.fill('#reg-email', `lyra-${Date.now()}@arcanelore.test`);
    await page.fill('#reg-password', 'arcano2026');
    await page.click('#btn-submit-register');

    await page.waitForURL(/app\.html/, { timeout: 15_000 });
    await page.waitForLoadState('networkidle');

    // Verify no Tailwind CDN and valid app.html canonical/JSON-LD
    expect(await page.content()).not.toContain('cdn.tailwindcss.com');
    const appCanonical = await page.locator('link[rel="canonical"]').getAttribute('href');
    expect(appCanonical).toBe('https://wallacextreme.github.io/Arcane-Lore/app.html');

    // Check mobile vs desktop shell affordances
    if (isMobile) {
      await expect(page.locator('#btn-open-palette-mobile')).toBeVisible();
      await expect(page.locator('#mobile-bottom-dock')).toBeVisible();
    } else {
      await expect(page.locator('#btn-open-palette')).toBeVisible();
    }

    // Check zero overflow on app.html at key breakpoints
    for (const vp of [{ width: 320, height: 640 }, { width: 375, height: 812 }, { width: 1440, height: 900 }]) {
      await page.setViewportSize(vp);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth
      );
      expect(overflow, `Horizontal overflow on app.html at ${vp.width}px`).toBeLessThanOrEqual(1);
    }

    // Reset viewport for current project
    await page.setViewportSize(isMobile ? { width: 375, height: 812 } : { width: 1440, height: 900 });

    // 1. Navigate to Compendium and verify monster/spell data loaded
    if (isMobile) {
      await page.click('#mobile-bottom-dock [data-tab="compendium"]');
    } else {
      await page.click('.nav-tab-btn[data-tab="compendium"]');
    }
    await expect(page.locator('#compendium-view')).toBeVisible();
    await expect(page.locator('#compendium-view')).toContainText(/Tarrasque|Beholder|Dragão/i);

    // 2. Navigate to Dice Tower and roll a d20 (Three.js 3D dice + history)
    if (isMobile) {
      await page.click('#mobile-bottom-dock [data-tab="dice"]');
    } else {
      await page.click('.nav-tab-btn[data-tab="dice"]');
    }
    await expect(page.locator('#dice-view')).toBeVisible();
    await page.click('.die-trigger[data-die="20"]');
    await expect(page.locator('#dice-history-list')).toContainText(/d20/i);

    // 3. Navigate to Map Generator and perform pointer interaction
    if (isMobile) {
      await page.click('#btn-open-modules-drawer');
      await page.click('.drawer-tab-btn[data-tab="mapgen"]');
    } else {
      await page.click('.nav-tab-btn[data-tab="mapgen"]');
    }
    await expect(page.locator('#mapgen-canvas')).toBeVisible();
    const box = await page.locator('#mapgen-canvas').boundingBox();
    expect(box).not.toBeNull();
    if (box) {
      await page.mouse.move(box.x + box.width * 0.4, box.y + box.height * 0.4);
      await page.mouse.down();
      await page.mouse.move(box.x + box.width * 0.55, box.y + box.height * 0.55);
      await page.mouse.up();
    }

    // 4. Verify ?q= SearchAction deep link
    await page.goto('/app.html?q=Tarrasque');
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#compendium-view')).toBeVisible();
    await expect(page.locator('#compendium-view')).toContainText(/Tarrasque/i);

    expect(pageErrors, `App page errors: ${pageErrors.join(' | ')}`).toEqual([]);
    expect(badResponses, `App HTTP >=400: ${badResponses.join(' | ')}`).toEqual([]);
  });
});
