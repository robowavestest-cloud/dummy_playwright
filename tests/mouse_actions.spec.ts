import {test} from "@playwright/test"
//left click
test("click action", async ({page}) => {
    await page.goto('https://demoapps.qspiders.com/ui/button?sublist=0')
    await page.locator('//button[text()="Yes"]').click({button: "left"}) //click on yes button 
    await page.waitForTimeout(3000)
    await page.locator('//button[text()="No"]').click() //click on no button
    await page.waitForTimeout(3000)
})

//right click
test("right click", async ({page}) => {
    await page.goto('https://demoapps.qspiders.com/ui/button/buttonRight?sublist=1')
    await page.locator('button[id="btn_a"]').click({button: 'right'})
    await page.waitForTimeout(3000)
    await page.locator('//div[text()="Yes"]').click()       //yes button
    await page.waitForTimeout(3000)
    await page.locator('button[id="btn_a"]').click({button: 'right'})
    await page.locator('//div[text()="No"]').click()    //no button
    await page.waitForTimeout(3000)
})

//double click
test.use({actionTimeout: 50000})  //test level
test('double click', async ({page}) => {
    //await page.setDefaultTimeout(40000)     //page level
    await page.goto('https://demoapps.qspiders.com/ui/button/buttonDouble?sublist=2')
    await page.locator('button[id="btn_a"]').dblclick({timeout: 50000})    //yes button   individual level
    await page.waitForTimeout(3000)
    await page.locator('button[id="btn_b"]').click({clickCount: 2})  //click on No Button
    await page.waitForTimeout(3000)
})


//hover
test('hover action', async ({page}) => {
    await page.goto('https://demoapps.qspiders.com/ui/mouseHover?sublist=0')
    await page.locator('img[src="/assets/message-hint-nbRmWGWf.png"]').hover()
    await page.waitForTimeout(3000)
})

//mouse down and mouse up
test('mouse up and down', async ({page}) => {
    await page.goto('https://demoapps.qspiders.com/ui/clickHold?sublist=0')
    await page.locator('div[id="circle"]').hover()
    await page.waitForTimeout(3000)
    await page.mouse.down()        //pressing without releasing
    await page.waitForTimeout(4000)
    await page.mouse.up()           //releasing the mouse.down action
    await page.waitForTimeout(3000)
})

//move action
test("move action", async ({page}) => {
    await page.goto('https://demoapps.qspiders.com/ui/dragDrop?sublist=0')
    await page.locator('//div[text()="Drag Me"]').hover()
    await page.waitForTimeout(3000)
    await page.mouse.down()
    await page.waitForTimeout(3000)
    await page.mouse.move(400,500)
    await page.waitForTimeout(3000)
    await page.mouse.up()
    await page.waitForTimeout(3000)
})

//dispatch event
test.only('dispatch event', async ({page}) => {
    await page.goto('https://demoapps.qspiders.com/ui/button/buttonDisabled?sublist=4')
    await page.getByText("submit").first().dispatchEvent("click")
    await page.getByText("submit").first().click({force: true})
    await page.waitForTimeout(3000)
})