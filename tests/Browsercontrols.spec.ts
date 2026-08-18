import {chromium, test, webkit} from "@playwright/test"
//page.goto
test("page.goto", async ({page}) => {
    await page.goto("https://www.amazon.in/")
})

//setviewportsize
test("set view port size", async ({page}) => {
    // await page.goto("https://www.amazon.in/")
    await page.setViewportSize({width:500 , height: 400})
    await page.waitForTimeout(3000)
}) 

//view port size
test("view port size", async ({page}) => {
    let size = await page.viewportSize()
    console.log(size);  
})

//title
test("to fetch title", async ({page}) => {
    await page.goto("https://www.amazon.in/")
    await page.waitForTimeout(3000)
    let title = await page.title()
    console.log(title);   
})

//url
test("to fetch the url", async ({page} )=> {
    await page.goto("https://www.amazon.in/")
    await page.waitForTimeout(3000)
    let url = await page.url()
    console.log(url);
})

//screenshot
test("to take screenshot", async ({page}) => {
    await page.goto("https://www.amazon.in/")
    await page.waitForTimeout(3000)
    await page.screenshot({path : "screenshot/ss1.png"})
})

//context.cookies
test("context cookies", async ({context}) => {
    let page = await context.newPage()
    await page.goto("https://www.amazon.in/")
    await page.waitForTimeout(3000)
   let cookies=  await context.cookies()
   console.log(cookies);
})

//launch browser
test.only("launch browser", async () => {
    let browser = await chromium.launch()
    //let browser = await webkit.launch()
    // let browser = await firefox.launch()
    let context = await browser.newContext()
    let page = await context.newPage()
    await page.goto("https://www.amazon.in/")
    await browser.close() //close the browser instance
})