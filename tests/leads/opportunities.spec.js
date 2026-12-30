import {test} from '@playwright/test'
import logindata from '../../TestData/login.json'
import oppdata from '../../TestData/ooprtunities.json'
import {login} from '../../pages/login'
import { opportunities } from '../../pages/opprtunities'


test('opportunities',async ({page}) => {
    await page.goto('http://localhost:8888/')
    await page.locator('//input[@name="user_name"]').fill('admin')
    await page.locator('//input[@name="user_password"]').fill('admin')
    await page.getByRole('button',{name:'Login'}).click()
    await page.getByRole('link',{name:'Opportunities'}).click()
    await page.getByRole('img',{name:'Create Opportunity...'}).click()
    await page.locator('//input[@name="potentialname"]').fill('asdfghjkl')
    await page.locator('//select[@name="opportunity_type"]').selectOption({value:'New Business'})
    await page.locator('//select[@name="leadsource"]').selectOption({value:'Self Generated'})
    await page.locator('//input[@name="assigntype"]').first().check()
    await page.locator('//input[@name="closingdate"]').fill('2026-12-10')
    await page.locator('//select[@name="sales_stage"]').selectOption({value:'Qualification'})
   await page.locator('//input[@title="Save [Alt+S]"]').first().click()
})


test('opportunities JSON',async ({page}) => {
    test.slow()
    await page.goto('http://localhost:8888/')
    await page.locator('//input[@name="user_name"]').fill(logindata.username)
    await page.locator('//input[@name="user_password"]').fill(logindata.password)
    await page.getByRole('button',{name:'Login'}).click()
    await page.getByRole('link',{name:'Opportunities'}).click()
    await page.getByRole('img',{name:'Create Opportunity...'}).click()
    await page.locator('//input[@name="potentialname"]').fill(oppdata.potentialname)
    await page.locator('//select[@name="opportunity_type"]').selectOption({value:'New Business'})
    await page.locator('//select[@name="leadsource"]').selectOption({value:'Self Generated'})
    await page.locator('//input[@name="assigntype"]').first().check()
    await page.locator('//input[@name="closingdate"]').fill(oppdata.closing_date)
    await page.locator('//select[@name="sales_stage"]').selectOption({value:'Qualification'})
   await page.locator('//input[@title="Save [Alt+S]"]').first().click()
})


test.only('opportunitiesPom',async ({page}) => {
    let signin = new login(page)
    await signin.launch('/')
    await signin.operations(logindata.username,logindata.password)
    let opportunity = new opportunities(page)
    await opportunity.operation3(oppdata.potentialname,oppdata.closing_date)
})