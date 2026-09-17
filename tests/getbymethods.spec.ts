import {test} from "@playwright/test"
test("use of get by role", async ({page}) => {
    await page.goto('https://shoppersstack.com/')
    await page.getByText('Welcome to ShoppersStack. Enjoy shopping with us.')
    await page.getByAltText('logo').fill(String(12345678))
    await page.getByTitle('Criteo GUM iframe').click()
    // await page.getByRole("button",{name: 'loginBtn'} )
    // await page.getByText('Login').click()
    await page.waitForTimeout(3000)
})

test("get by placeholder" , async({page})=>{
    await page.goto("https://demoqa.com/text-box")
    await page.getByPlaceholder('Full Name').fill("shinchan")
    await page.waitForTimeout(3000)
})

test.only("get by methods", async ({page}) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

    await page.getByPlaceholder("Username").fill('Admin')
    await page.getByPlaceholder('Password').fill('admin123')
    //await page.getByText(' Login ').first().click()
    await page.getByRole("button", {name:' Login '})
    await page.locator('input[class="oxd-input oxd-input--active"]').nth(1)
})