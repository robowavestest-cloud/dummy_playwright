import {test} from "@playwright/test"
import {login} from "../Utilities/login"
test("login", async ({page}) => {
    await login(page)
})