import {test} from "@playwright/test"
//standard dropdown
test('single select dropdown', async ({page}) => {
    await page.goto('https://demoapps.qspiders.com/ui/dropdown?sublist=0')
    await page.waitForTimeout(3000)
    //located using value
    await page.locator('select[id="country_code"]').selectOption({value:"+91"})
    await page.waitForTimeout(3000)
    //located through label
    await page.locator('select[id="select3"]').selectOption({label:'India'})
    await page.waitForTimeout(3000)
    //located through visible text
    await page.locator('select[id="select5"]').selectOption('Maharashtra')
    await page.waitForTimeout(3000)
    //located through index
    await page.locator('select[class="border-0 px-3 py-3 placeholder-blueGray-300 text-blueGray-600 bg-white rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150"]')
    .nth(2).selectOption({index:11})
    await page.waitForTimeout(3000)
})

//multi select dropdown
test('multi select dropdown', async ({page}) => {
    await page.goto('https://demoapps.qspiders.com/ui/dropdown/multiSelect?sublist=1')
    await page.waitForTimeout(3000)
    //through value
    await page.locator('select[id="select-multiple-native"]')
    .selectOption([{value:"Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops"},
        {value:"Mens Casual Premium Slim Fit T-Shirts "},
        {value:"Mens Cotton Jacket"}])
    await page.waitForTimeout(3000)
    await page.locator('//button[text()="Add"]').click()
    await page.waitForTimeout(3000)
})

//cusdtom dropdown
//1st way to handle using locators/xpaths
test("custom drop down",async ({page}) => {
    await page.goto('https://www.amazon.in/')
    await page.waitForTimeout(3000)
    await page.locator('input[id="twotabsearchtextbox"]').fill('shirt')
    await page.waitForTimeout(3000)
    await page.locator('input[id="nav-search-submit-button"]').click()
    await page.waitForSelector('span[id="a-autoid-0-announce"]')
    await page.locator('span[id="a-autoid-0-announce"]').click()
    await page.waitForTimeout(3000)
    await page.locator('a[id="s-result-sort-select_4"]').click()
    await page.waitForTimeout(3000)
})

//2nd way to handle custom drop down(iteration)
test('2nd way to handle custom drop down(iteration)', async ({page}) => {
    await page.goto('https://www.amazon.in/')
    await page.waitForTimeout(3000)
    await page.locator('input[id="twotabsearchtextbox"]').fill('shirt')
    await page.waitForTimeout(3000)
    await page.locator('input[id="nav-search-submit-button"]').click()
     await page.waitForSelector('span[id="a-autoid-0-announce"]')
    await page.locator('span[id="a-autoid-0-announce"]').click()
    await page.waitForSelector('a[class="a-dropdown-link"]')
    let options = await page.locator('a[class="a-dropdown-link"]').all()
    // for (let opt of options)
    // {
    //     let txt = await opt.textContent()
    //     if(txt.includes('Price: High to Low'))
    //         {
    //             await opt.click()
    //             break;
    //     }
    // }
    // await page.waitForTimeout(3000)
})

//autosuggestions
test.only("autosuggestions", async ({page}) => {
    await page.goto('https://www.amazon.in/')
    await page.waitForTimeout(3000)
    await page.locator('input[id="twotabsearchtextbox"]').fill('hp laptop')
    await page.waitForSelector('div[class="s-suggestion-container"]')
    let autosugg = await page.locator('div[class="s-suggestion-container"]').all()
    // for (let sugg of autosugg)
    // // {
    // //     let text = await sugg.textContent()
    // //     // if (text.includes(' charger 65w original'))
    // //     // {
    // //         await sugg.click()
    // //         break;
    // //     }
    // // }
    // // // await page.waitForTimeout(3000)
})