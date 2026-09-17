import {test} from "@playwright/test"
test("waits", async ({page}) => {
    await page.goto('https://shoppersstack.com/')
    //wait for text
    await page.locator('//h3[text()="Welcome to ShoppersStack. Enjoy shopping with us."]',
        {hasText:'Welcome to ShoppersStack. Enjoy shopping with us.'}).waitFor()

    await page.locator('button[id="loginBtn"]', {hasText:"Login"}).waitFor()

    //wait for timeout
    await page.locator('button[id="loginBtn"]').waitFor({timeout:3000})

    //wait for selector
    await page.locator('button[id="loginBtn"]').click()
    await page.waitForSelector('input[id="Email"]')
    await page.locator('input[id="Email"]').fill('supriyasharmaa1208@gmail.com')

    //waitfor element state
    await page.locator('input[id="Password"]').waitFor({state:'detached'})
})

test('wait for navigation', async ({browser}) => {
    let context = await browser.newContext()
    let page = await context.newPage()
    await page.goto('https://demoapps.qspiders.com/ui/browser?sublist=0')
    //wait for load state
    await page.waitForLoadState('networkidle')
    let [prom] = await Promise.all([
        page.waitForEvent('popup'),
        page.locator('//button[text()="view more"]').first().click()])
    await page.waitForTimeout(3000)

    await page.waitForFunction(() => {
   return document.readyState === 'loading';
});

   
})