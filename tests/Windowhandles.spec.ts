import {test} from "@playwright/test"
//manually creating new tabs
test("manually creating new tabs", async ({browser}) => {
    let context = await browser.newContext()
    let page1 = await context.newPage()
    await page1.goto("https://www.flipkart.com/search?q=laptop&otracker=search&otracker1=search&marketplace=FLIPKART&as-show=on&as=off")
    await page1.waitForTimeout(3000)
    await page1.locator('//div[text()="ASUS ExpertBook P1 (i3 14th Gen) with 1 Yr ADP Intel Core 3 14th Gen 100U - (16 GB/512 GB SSD/Windows ..."]')
    .click()
    await page1.waitForTimeout(3000)
    await page1.locator('//span[text()="More"]').first().hover() //we cannot perform action because the 
                                                            //the control is to the parent tab
    await page1.waitForTimeout(3000)

    let page2= await context.newPage()
    await page2.goto('https://www.amazon.in/s?k=shirt&crid=13JEJXUD1HRNK&sprefix=%2Caps%2C303&ref=nb_sb_ss_recent_1_0_recent')
    await page2.locator('//span[text()="Workday Shirt with Tie Collar for Men |Long Sleeve| Regular Fit| Superior Stretch| Wrinkle Free| Shape Retention| Detachable Collar Bone| Anti-Viral Finish| UPF 50+"]')
    .first().click()
    await page2.waitForTimeout(3000)
})

//passing control to the new tab
test("passing control to the new tab",async ({browser}) => {
    let context = await browser.newContext()
    let page = await context.newPage()
    await page.goto("https://www.flipkart.com/search?q=laptop&otracker=search&otracker1=search&marketplace=FLIPKART&as-show=on&as=off")
    await page.waitForTimeout(3000)
    let [newpage] = await Promise.all([
        page.waitForEvent("popup"),
        page.locator('//div[text()="ASUS ExpertBook P1 (i3 14th Gen) with 1 Yr ADP Intel Core 3 14th Gen 100U - (16 GB/512 GB SSD/Windows ..."]')
    .click()
    ])
    await newpage.waitForTimeout(3000)
    await newpage.locator('//span[text()="More"]').first().hover()
    await newpage.waitForTimeout(3000)
})

//handing new window
test.only('handing new window', async ({browser}) => {
    let context = await browser.newContext()
    let page = await context.newPage()
    await page.goto('https://demoapps.qspiders.com/ui/browser?sublist=0')
    await page.waitForTimeout(2000)
    let [new_window] = await Promise.all([
        page.waitForEvent('popup'),
        page.locator('//button[text()="view more"]').first().click()
    ])
    await new_window.locator('//button[text()="Add to Cart"]').click()
    await new_window.waitForTimeout(3000)
    await new_window.bringToFront() //parent page
})
