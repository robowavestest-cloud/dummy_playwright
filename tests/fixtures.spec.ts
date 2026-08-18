import {test} from "@playwright/test"
//browser fixture
//it allows you to perform navigations on mutliple windows and multiple tabs
test("browser fixture", async({browser})=>{ //tells what browser you are using and it creates the browser instance
   let context = await browser.newContext() //browser sesssion(incognito mode/isolated sessionI(profile))
   let page = await context.newPage() //creates tab within the context
   await page.goto("https://www.amazon.in/")
})

//context fixture
//cannot handle mutliple window navigation instead you can only handle multiple tabs navigation
test("context fixture", async({context})=>{    //creates a browser session (incoginto mode)
  let page = await context.newPage()    //opening a page/tab
   await page.goto("https://www.amazon.in/")
})

//page fixture
//it cannot handle multiple tab navigations as well
test("page fixture", async({page})=>{       //directly open the tab
await page.goto("https://www.amazon.in/")
})

//browserName Fixture
//returns the name of the browser you are using
test("browser name fixture", async ({browserName}) => {
   console.log(browserName);
})