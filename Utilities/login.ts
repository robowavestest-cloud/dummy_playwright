import {Page} from "@playwright/test"
export async function login(page : Page)
{
    await page.goto("https://shoppersstack.com/user-signin")
    await page.waitForTimeout(2000)
    await page.locator('input[id="Email"]').fill("supriyasharmaa1208@gmail.com")
    await page.locator('input[id="Password"]').fill("Password@123")
    await page.waitForTimeout(2000)
}