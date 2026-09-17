import {test} from "@playwright/test"
import login from "../POM/testlogin.js"
import data from "../DDT/test_login.json"
//use of pom in the script
test("use of pom in the script",async ({page}) => {
    let loginobj = new login(page)
    await page.goto('https://practicetestautomation.com/practice-test-login/')
    await loginobj.usernametf.fill("student")
    await page.waitForTimeout(3000)
    await loginobj.passwordtf.fill("Password123")
    await page.waitForTimeout(3000)
    await loginobj.submitbtn.click()
})

//use of pom and ddt
test.only("use of pom and ddt", async ({page}) => {
    // const data = require("../DDT/test_login.json");
    // console.log(data);
    let url = data.url
    let usn = data.username
    let pwd = data.password
    let lobj = new login(page)
    await page.goto(url)
    await page.waitForTimeout(3000)
    await lobj.usernametf.fill(usn)
    await page.waitForTimeout(3000)
    await lobj.passwordtf.fill(pwd)
    await page.waitForTimeout(3000)
    await lobj.submitbtn.click()
})
