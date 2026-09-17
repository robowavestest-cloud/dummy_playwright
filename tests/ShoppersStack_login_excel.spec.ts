import {test} from "@playwright/test"
import excel from "exceljs"
import path from "node:path"
test("feching data from excel to script", async ({page}) => {
    let book = new excel.Workbook()
    await book.xlsx.readFile(path.join(__dirname, "../DDT/SSLoginexcel.xlsx"))
    let sheet = await book.getWorksheet("Sheet1")
    let alldata =[]
    for(let dataset = 1 ; dataset<=sheet.actualRowCount ; dataset++)
    {
        let row = await sheet?.getRow(dataset)
        let url = row?.getCell(1).toString()
        let username = row?.getCell(2).toString()
        let password = row?.getCell(3).toString()
        alldata.push({URL : url , usn : username , pwd : password})
    }
    console.log(alldata);
    for (let data  of alldata )
    {
        await page.goto(data.URL)
        await page.locator('button[id="loginBtn"]').click()
        await page.getByRole("textbox", {name:"Email"}).fill(data.usn)
        await page.waitForTimeout(3000)
        await page.getByRole("textbox", {name:"Password"}).fill(data.pwd)
        await page.waitForTimeout(3000)
        await page.locator('button[id="Login"]').click()
        await page.waitForTimeout(3000)
    }
})

//write data inside the excel file
test("write data inside the excel file", async ({page}) => {
    let book = new excel.Workbook()
    await book.xlsx.readFile(path.join(__dirname, "../DDT/multipleddt.xlsx"))
    let sheet = await book.getWorksheet("Sheet10")
    if (!sheet)
    {
        sheet = await book.addWorksheet("Sheet10")
    }
    sheet.getRow(1).getCell(1).value= "hellllluuuuuuuuu"
    await book.xlsx.writeFile(path.join(__dirname, "../DDT/SSLoginexcel.xlsx"))
    console.log("data written successfully");
    
})

//fetching autosuggestions
test.only("fetching autosuggestions", async ({page}) => {
    let book = new excel.Workbook()
    await book.xlsx.readFile(path.join(__dirname,"../DDT/SSLoginexcel.xlsx"))
    let sheet = await book.getWorksheet("Sheet5")
    if (!sheet)
    {
        sheet = book.addWorksheet("Sheet5")
    }
    await page.goto('https://www.amazon.in/')
    await page.locator('input[id="twotabsearchtextbox"]').fill("laptop")
    await page.waitForSelector('div[class="s-suggestion-container"]')
    let sugg = await page.locator('div[class="s-suggestion-container"]').allTextContents()
    console.log(sugg);
    for(let text of sugg)
    {
        let i = sugg.indexOf(text)
        sheet.getRow(i+1).getCell(1). value= text
    }
    await book.xlsx.writeFile(path.join(__dirname,"../DDT/singleddt.xlsx"))
    console.log("data written successfully");
})