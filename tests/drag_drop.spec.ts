import {test} from "@playwright/test"
//drag and drop using mouse action
test("drag and drop using mouse action", async ({page}) => {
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

//drag and drop to target using mouse action
test("drag and drop to target using mouse action", async ({page}) => {
    await page.goto('https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2')
    await page.waitForTimeout(3000)
    await page.locator('//div[text()="Mobile Charger"]').hover()
    await page.mouse.down()
    await page.waitForTimeout(3000)
    await page.locator('//div[text()="Mobile Accessories"]').hover()
    await page.mouse.up()
    await page.waitForTimeout(3000)
})

//drag and drop to target using bounding box
test("drag and drop to target using bounding box", async ({page}) => {
    await page.goto('https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2')
    await page.waitForTimeout(3000)
    await page.locator('//div[text()="Mobile Charger"]').hover()
    await page.mouse.down()
    let box  = await page.locator('//div[text()="Mobile Accessories"]').boundingBox()
    console.log(box);
    // await page.mouse.move(box.x , box.y)
    await page.mouse.up()
    await page.waitForTimeout(3000)
})

//drag and drop to target using dragto()
test.only("drag and drop to target using dragto method", async ({page}) => {
    await page.goto('https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2')
    await page.waitForTimeout(3000)
    let source = await page.locator('//div[text()="Mobile Charger"]')
    let target = await page.locator('//div[text()="Mobile Accessories"]')
    await source.dragTo(target)
    await page.waitForTimeout(3000)
})