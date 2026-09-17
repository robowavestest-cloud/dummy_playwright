import {test} from "@playwright/test"
//default
test ("auto handle by playwright", async ({browser}) => {
    let context = await browser.newContext()
    let page = await context.newPage()
    await page.goto('https://demoapps.qspiders.com/ui/browserNot?sublist=0')
    await page.waitForTimeout(2000)
    await page.locator('button[id="browNotButton"]').click()
    let state = await page.evaluate(()=>{
       return Notification.requestPermission()
    })
    await page.waitForTimeout(3000)
    console.log(state);
})

//grant the access
test.only ("granting permission", async ({browser}) => {
    let context = await browser.newContext({permissions:["notifications"]})
    let page = await context.newPage()
    await page.goto('https://demoapps.qspiders.com/ui/browserNot?sublist=0')
    await page.waitForTimeout(2000)
    await page.locator('button[id="browNotButton"]').click()
    let state = await page.evaluate(()=>{
       return Notification.requestPermission()
    })
    await page.waitForTimeout(3000)
    console.log(state);
})