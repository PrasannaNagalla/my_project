import {test} from '@playwright/test'
import logindata from '../../TestData/login.json'
import orgadata from '../../TestData/organisation.json'
import { organisation } from '../../pages/organisation'
import { login } from '../../pages/login'

test('organisations',async ({page}) => {
    await page.goto('http://localhost:8888/')
    await page.locator('//input[@name="user_name"]').fill('admin')
    await page.locator('//input[@name="user_password"]').fill('admin')
    await page.getByRole('button',{name:'Login'}).click()
    await page.getByRole('link',{name:'Organizations'}).click()
    await page.locator('//img[@src="themes/softed/images/btnL3Add.gif"]').click()
    await page.locator('//input[@name="accountname"]').fill('Qspiders')
    await page.locator('//select[@name="industry"]').selectOption({value:'Engineering'})
    await page.locator('//input[@name="emailoptout"]').check()
    await page.locator('//input[@name="assigntype"]').first().check()
    await page.locator('//input[@title="Save [Alt+S]"]').first().click()

})


test('organisation JSON',async ({page}) => {
    await page.goto('http://localhost:8888/')
    await page.locator('//input[@name="user_name"]').fill(logindata.username)
    await page.locator('//input[@name="user_password"]').fill(logindata.password)
    await page.getByRole('button',{name:'Login'}).click()
    await page.getByRole('link',{name:'Organizations'}).click()
    await page.locator('//img[@src="themes/softed/images/btnL3Add.gif"]').click()
    await page.locator('//input[@name="accountname"]').fill(orgadata.accountname)
    await page.locator('//select[@name="industry"]').selectOption({value:'Engineering'})
    await page.locator('//input[@name="emailoptout"]').check()
    await page.locator('//input[@name="assigntype"]').first().check()
    await page.locator('//input[@title="Save [Alt+S]"]').first().click()

})


test.only('organisationPom',async ({page}) => {
    let signin = new login(page)
    await signin.launch('/')
    await signin.operations(logindata.username,logindata.password)
    let org = new organisation(page)
    await org.actions(orgadata.accountname)
})