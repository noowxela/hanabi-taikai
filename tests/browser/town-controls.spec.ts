import { expect, test, type Page } from '@playwright/test';

async function state(page: Page) {
  return page.evaluate(() => {
    const town = (window as unknown as {
      __game: {
        current: {
          player?: { isFox: boolean; position: { z: number } };
          intro?: string;
        };
      };
    }).__game.current;
    return {
      title: document.title,
      buttons: [...document.querySelectorAll('#ui button')]
        .filter((button) => (button as HTMLElement).offsetParent)
        .map((button) => button.textContent),
      pixel: localStorage.getItem('hanabi-taikai.pixel.v1'),
      audio: localStorage.getItem('hanabi-taikai.audio.v1'),
      isFox: town.player ? town.player.isFox : null,
      intro: town.intro ?? null,
      spawnZ: town.player ? town.player.position.z : null,
    };
  });
}

async function zoomIn(page: Page) {
  await page.locator('#game').click({ position: { x: 640, y: 360 } });
  await page.waitForFunction(() => {
    const town = (window as unknown as { __game: { current: { intro?: string } } }).__game.current;
    return town.intro === 'play';
  });
}

async function clickHud(page: Page, name: string) {
  await page.getByRole('button', { name }).evaluate((button: HTMLElement) => button.click());
}

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.waitForFunction(() => Boolean((window as unknown as { __game?: unknown }).__game));
});

test('opening view stays wide until the canvas is clicked', async ({ page }) => {
  const wide = await state(page);
  expect(wide.title).toBe('营火会小镇');
  expect(wide.intro).toBe('wide');
  expect(wide.spawnZ).toBeCloseTo(13, 1);
  expect(wide.isFox).toBe(true);

  await page.keyboard.down('w');
  await page.waitForTimeout(400);
  await page.keyboard.up('w');
  const stillWide = await state(page);
  expect(stillWide.intro).toBe('wide');
  expect(stillWide.spawnZ).toBeCloseTo(13, 1);

  await zoomIn(page);
  expect((await state(page)).intro).toBe('play');

  await page.keyboard.down('w');
  await page.waitForTimeout(400);
  await page.keyboard.up('w');
  expect((await state(page)).spawnZ!).toBeLessThan(13);
});

test('pixel detail, henshin, and mute use the HUD and persist correctly', async ({ page }) => {
  await zoomIn(page);

  await clickHud(page, '64');
  await expect(page.getByRole('button', { name: '普通' })).toBeVisible();
  expect((await state(page)).pixel).toBe('{"detail":true}');

  await clickHud(page, '普通');
  expect((await state(page)).pixel).toBe('{"detail":false}');

  await clickHud(page, '变');
  expect((await state(page)).isFox).toBe(false);
  await page.keyboard.press('f');
  expect((await state(page)).isFox).toBe(true);

  await clickHud(page, '静音');
  expect((await state(page)).audio).toBe('{"muted":true}');
  await clickHud(page, '声音');
  expect((await state(page)).audio).toBe('{"muted":false}');

  await page.reload();
  await page.waitForFunction(() => Boolean((window as unknown as { __game?: unknown }).__game));
  const reloaded = await state(page);
  expect(reloaded.isFox).toBe(true);
  expect(reloaded.intro).toBe('wide');
  expect(reloaded.pixel).toBe('{"detail":false}');
  expect(reloaded.audio).toBe('{"muted":false}');
  expect(reloaded.buttons).toContain('64');
  expect(reloaded.buttons).toContain('静音');
});
