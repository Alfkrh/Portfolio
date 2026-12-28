import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
import projects from "../data/projects.json";

for (const width of [360, 768, 1440]) {
  test("Beranda dan detail " + width, async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    const errors: string[] = [];
    page.on("pageerror", err => errors.push(err.message));
    page.on("console", msg => { if (msg.type() === "error") errors.push(msg.text()); });
    await page.setViewportSize({ width, height: 850 });
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    const fits = async () => expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    await fits();
    await expect(page.locator("head title")).toHaveCount(1);
    await page.keyboard.press("Tab");
    await expect(page.locator(".skip")).toBeFocused();
    await expect(page.locator(".skip")).toHaveCSS("outline-width", "2px");
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#proyek$/);
    await page.locator(".brand").click();
    const toggle = page.locator(".toggle");
    if (width < 801) {
      await toggle.click();
      await page.keyboard.press("Escape");
      await expect(page.locator("nav")).toBeHidden();
    }
    for (const id of ["proyek", "tentang", "pengalaman", "kontak", "beranda"]) {
      if (width < 801) await toggle.click();
      await page.locator('nav [href="#' + id + '"]').click();
      await expect(page.locator("#" + id)).toBeInViewport();
      expect(page.url()).toContain("#" + id);
    }
    await expect(page.locator(".roles")).toHaveCSS("animation-name", "none");
    const download = page.waitForEvent("download");
    await page.getByText("Unduh CV").click();
    const file = await download;
    expect(readFileSync(await file.path()).equals(readFileSync("public/cv-alif-fikri-hendriawan.pdf"))).toBeTruthy();
    await page.getByText("Lihat Proyek").click();
    await expect(page.locator(".card")).toHaveCount(projects.length);
    await page.locator(".card").first().hover();
    await expect(page.locator(".card").first()).toHaveCSS("transform", "none");
    for (const { slug } of projects) {
      const path = "/proyek/" + slug;
      await page.locator('.card a[href="' + path + '"]').click();
      await expect(page).toHaveURL(new RegExp(path + "$"));
      expect((await page.reload())?.status()).toBe(200);
      await fits();
      await expect(page.locator("figure img")).toHaveJSProperty("complete", true);
      await page.getByText("Kembali ke Proyek").click();
      await expect(page).toHaveURL(/#proyek$/);
    }
    await page.getByRole("button", { name: /Salin email/ }).click();
    await expect(page.getByRole("status")).toHaveText("Email disalin.");
    const address = await page.evaluate(() => navigator.clipboard.readText());
    await expect(page.getByText("Kirim Email")).toHaveAttribute("href", "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(address));
    await expect(page.getByText("Buka aplikasi email")).toHaveAttribute("href", "mailto:" + address);
    await expect(page.getByText("GitHub")).toHaveAttribute("href", /^https:\/\/github.com\//);
    await expect(page.getByText("LinkedIn")).toHaveAttribute("href", /^https:\/\/www.linkedin.com\//);
    await page.getByText("Ke atas").click();
    await expect(page.locator("#beranda h1")).toBeInViewport();
    expect(errors).toEqual([]);
  });
}

test("Slug asing", async ({ page }) => {
  expect((await page.goto("/proyek/tidak-ada"))?.status()).toBe(404);
  await page.getByText("Kembali ke Beranda").click();
  await expect(page.locator("#beranda")).toBeVisible();
});

test("Admin privat", async ({ page }) => {
  await page.goto("/admin");
  await expect(page.getByText("Simpan Draf")).toHaveCount(0);
  await expect(page.getByText(/Login pemilik belum aktif|Email pemilik/)).toBeVisible();
});

test("Hover dan animasi", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await expect(page.locator(".roles")).toHaveCSS("animation-name", "type");
  const card = page.locator(".card").first();
  await card.hover();
  await expect(card).toHaveCSS("transform", "matrix(1, 0, 0, 1, 0, -4)");
});

test("Tujuan kontak tanpa mengirim pesan", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => {
    document.querySelectorAll<HTMLAnchorElement>("#kontak a").forEach(link => {
      link.addEventListener("click", e => {
        e.preventDefault();
        document.body.dataset.destination = link.href;
      });
    });
  });
  const destinations = {
    "Kirim Email": "https://mail.google.com/mail/?view=cm&fs=1&to=aliffikri2312%40gmail.com",
    "Buka aplikasi email": "mailto:aliffikri2312@gmail.com",
    GitHub: "https://github.com/Alfkrh",
    LinkedIn: "https://www.linkedin.com/in/alif-fikri-hendriawan-68a16a33a/",
  };
  for (const [text, destination] of Object.entries(destinations)) {
    await page.getByText(text).click();
    await expect(page.locator("body")).toHaveAttribute("data-destination", destination);
  }
});

test("Konten tanpa JavaScript", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  await page.goto("/");
  await expect(page.locator(".roles")).toBeVisible();
  await expect(page.locator(".card a")).toHaveCount(projects.length);
  await page.locator(".card a").first().click();
  await expect(page.getByText("Kembali ke Proyek")).toBeVisible();
  await page.close();
});
