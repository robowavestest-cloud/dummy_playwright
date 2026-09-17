import {test} from "@playwright/test"
import {randonphoneno, randommailid} from "../Utilities/generic"
test("registration", async ({page}) => {
    await page.goto('https://shoppersstack.com/signup')
    await page.waitForTimeout(2000)
    await page.locator('input[id="First Name"]').fill('dfghjk')
    await page.locator('input[id="Last Name"]').fill("dfghjkvbn")
    await page.locator('input[id="Phone Number"]').fill(randonphoneno())
    await page.waitForTimeout(3000)
    await page.locator('input[id="Email Address"]').fill(randommailid())
    await page.waitForTimeout(3000)
})