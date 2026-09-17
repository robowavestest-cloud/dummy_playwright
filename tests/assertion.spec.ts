import {test , expect} from "@playwright/test"
test("assertions", async ({page})=> {
    //asserted welcome page
    await page.goto("https://shoppersstack.com/")
    await page.waitForTimeout(10000)
    await expect.soft(page.locator('//h3[text()="Welcome to ShoppersStack. Enjoy shopping with us."]'))
    .toHaveText("Welcome to ShoppersStack.")
    //login page
    await expect(page.locator('button[id="loginBtn"]')).toBeEnabled()
    await page.locator('button[id="loginBtn"]').click()
    await expect(page.locator('a[class="active"]')).toContainText("Login")
    //emailtf
    await expect(page.locator('input[id="Email"]')).toBeEditable()
    await page.locator('input[id="Email"]').fill("supriyasharmaa1208@gmail.com")
    //pwd tf
    await expect(page.locator('input[id="Password"]')).toBeEditable()
    await page.locator('input[id="Password"]').fill("Password@123")
    //login btn
    await expect(page.locator('button[id="Login"]')).toBeVisible()
    await page.locator('button[id="Login"]').click()
    //home page
    await expect(page.locator('//a[text()="Home"]')).toContainText("Home")

})