import {test} from "@playwright/test"
test("type action", async ({page}) => {
    //type
    await page.goto('https://demoapps.qspiders.com/ui?scenario=1')
    await page.locator('input[id="name"]').type('shinchan')
    //or
    await page.locator('input[id="name"]').click()
    await page.keyboard.type("shinchan")
    //or
    await page.type('input[id="name"]', 'shinchan')

})

test.only("keyboard action", async ({page}) => {
    await page.goto('https://demoapps.qspiders.com/ui?scenario=1')
    //inserttext
    await page.locator('input[id="name"]').click()
    await page.keyboard.insertText('shinchan')
    await page.waitForTimeout(3000)
    //press
    await page.keyboard.press('Space')
    await page.waitForTimeout(3000)

    //down and up
    await page.keyboard.down('N')
    await page.keyboard.up('N')
    await page.keyboard.down('o')
    await page.keyboard.up('o')
    await page.keyboard.down('h')
    await page.keyboard.up('h')
    await page.keyboard.down('a')
    await page.keyboard.up('a')
    await page.keyboard.down('r')
    await page.keyboard.up('r')
    await page.keyboard.down('a')
    await page.keyboard.up('a')
    await page.waitForTimeout(3000)

    //press
    await page.keyboard.press('Tab')
    await page.keyboard.insertText("abc@gmail.com")
    await page.waitForTimeout(3000)

    await page.keyboard.press("Control+a")
    await page.waitForTimeout(2000)
    await page.keyboard.press("Control+c")
    await page.keyboard.press('Tab')
    await page.keyboard.press("Control+v")
    await page.waitForTimeout(2000)
    await page.locator('//button[text()="Register"]').click()
    await page.waitForTimeout(3000)
})
