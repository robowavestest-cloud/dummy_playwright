import {test} from "@playwright/test"
//vertical scroll
test("vertical scroll", async ({page}) => {
    await page.goto('https://demoapps.qspiders.com/ui/scroll/newTabVertical')
    await page.waitForTimeout(3000)
    await page.mouse.wheel(0,500)     //wheel(x,y)   //down scroll
    await page.waitForTimeout(3000)
    await page.mouse.wheel(0,-500)      //up
    await page.waitForTimeout(3000)
})

//vertical scroll till an element
test('vertical scroll til element', async ({page}) => {
    await page.goto('https://demoapps.qspiders.com/ui/scroll/newTabVertical')
    await page.waitForTimeout(3000)
    await page.locator('input[type="checkbox"]').scrollIntoViewIfNeeded()
    // await page.locator('//h3[text()="6. Use of Public Areas and Content Standards"]').scrollIntoViewIfNeeded()
    await page.waitForTimeout(3000)
    await page.locator('input[type="checkbox"]').click()
    await page.waitForTimeout(3000)
    await page.locator('//button[text()="Accept Our Policy"]').click()
    await page.waitForTimeout(3000)
})

//horizontal scroll
test.only("horizontal scroll", async ({page}) => {
    await page.goto('https://demoapps.qspiders.com/ui/scroll/newTabHorizontal')
    await page.waitForTimeout(3000)
    await page.mouse.wheel(7000,0)    //towards right
    await page.waitForTimeout(3000)
    await page.mouse.wheel(-7000,0)     //towards left
    await page.waitForTimeout(3000)
})
