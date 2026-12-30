import {test as base} from '@playwright/test'
import { login } from '../pages/login'
import logindata from '../TestData/login.json'

export let test = base.extend({
    loginFixture : async ({page}, use) => {
        let signin = await new login(page)
        await signin.launch('/')
        await signin.operations(logindata.username,logindata.password)
        use(signin)
    }
})