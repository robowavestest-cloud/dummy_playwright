import {test} from "@playwright/test"
import sslogindata from "../DDT/SSLogin.json"

test("using json file into script", async ({page}) => {
    let url = sslogindata.url
    let usn = sslogindata.username
    let pwd = sslogindata.password
    await page.goto(url)
    await page.waitForTimeout(3000)
    await page.locator('button[id="loginBtn"]').click()
    await page.waitForTimeout(3000)
    await page.locator('input[id="Email"]').fill(usn)
    await page.waitForTimeout(3000)
    await page.locator('input[id="Password"]').fill(pwd)
    await page.waitForTimeout(3000)
    await page.locator('button[id="Login"]').click()
    await page.waitForTimeout(3000)
})