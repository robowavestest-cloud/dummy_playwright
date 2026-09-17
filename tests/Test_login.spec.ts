import {test} from "@playwright/test"
import logindata from "../DDT/test_login.json"

//using multiple credentials in login script
test("using multiple credentials in login script", async ({page}) => {
    for (let data of logindata)
    {
        let url = data.url
        let usn = data.username
        let pwd = data.password
        await page.goto(url)
        // await page.waitForTimeout(4000)
        await page.locator('input[id="username"]').fill(usn)
        // await page.waitForTimeout(3000)
        await page.locator('input[id="password"]').fill(pwd)
        // await page.waitForTimeout(3000)
        await page.locator('button[id="submit"]').click()
        // await page.waitForTimeout(3000)
    }
})
