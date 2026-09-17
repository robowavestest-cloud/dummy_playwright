import {Page, Locator} from '@playwright/test'
class test_login
{
    page : Page
    usernametf : Locator
    passwordtf : Locator
    submitbtn : Locator
    
    constructor(page : Page)
    {
        this.page = page
        this.usernametf = page.locator('input[id="username"]')
        this.passwordtf = page.locator('input[id="password"]')
        this.submitbtn = page.locator('button[id="submit"]')
    }
}
export default test_login