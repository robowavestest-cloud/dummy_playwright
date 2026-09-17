import {test} from "@playwright/test"
//checkboxes
test("checkbox", async ({page}) => {
    await page.goto('https://demoapps.qspiders.com/ui/checkbox?sublist=0')
    //click
    // await page.locator('input[id="domain_a"]').click()    //selecting
    // await page.waitForTimeout(2000)
    // await page.locator('input[id="domain_a"]').click()    //deselecting
    // await page.waitForTimeout(2000)
    await page.locator('input[id="domain_a"]').check()    //selecting
    await page.waitForTimeout(2000)
    await page.locator('input[id="domain_a"]').uncheck()    //deselecting
    await page.waitForTimeout(2000)
})