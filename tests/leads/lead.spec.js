import {expect , test} from '@playwright/test'
import logindata from '../../TestData/login.json'
import leaddata from '../../TestData/lead.json'
import { login } from '../../pages/login.js'
import  Leads  from '../../pages/lead.js'
import { random } from '../../utils/random.js'

test('leads',async ({page}) => {
    await page.goto('http://localhost:8888/')
    await page.locator('//input[@name="user_name"]').fill('admin')
    await page.locator('//input[@name="user_password"]').fill('admin')
    await page.getByRole('button',{name:'Login'}).click()
    await page.getByRole('link',{name:'Leads'}).click()
    await page.getByRole('img',{name:"Create Lead..."}).click()
    await page.locator('//select[@name="salutationtype"]').selectOption({value:'Ms.'})
    await page.locator('//input[@name="firstname"]').fill('sdfghjk')
    await page.locator('//input[@name="lastname"]').fill('asdfg')
    await page.locator('//input[@name="company"]').fill('Sutherland')
    await page.locator('//input[@title="Save [Alt+S]"]').first().click()
    await expect(page.locator('//span[@class="dvHeaderText"]')).toContainText('asdfg')
    await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
    await page.locator('//a[text()="Sign Out"]').click()
  
})

test('lead JSON',async ({page}) => {
    await page.goto('http://localhost:8888/')
    await page.locator('//input[@name="user_name"]').fill(logindata.username)
    await page.locator('//input[@name="user_password"]').fill(logindata.password)
    await page.getByRole('button',{name:'Login'}).click()
    await page.getByRole('link',{name:'Leads'}).click()
    await page.getByRole('img',{name:"Create Lead..."}).click()
    await page.locator('//select[@name="salutationtype"]').selectOption({value:'Ms.'})
    await page.locator('//input[@name="firstname"]').fill(leaddata.firstname)
    await page.locator('//input[@name="lastname"]').fill(leaddata.lastname)
    await page.locator('//input[@name="company"]').fill(leaddata.company_name)
    await page.locator('//input[@title="Save [Alt+S]"]').first().click()
    await expect(page.locator('//span[@class="dvHeaderText"]')).toContainText(leaddata.lastname)
    await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
    await page.locator('//a[text()="Sign Out"]').click()
  
})


test.only('leadPom',async ({page}) => {
    let signin = new login(page)
    await signin.launch('/')
    await signin.operations(logindata.username,logindata.password)
    let lead = new Leads(page) 
    await lead.operation(leaddata.firstname+random(),leaddata.lastname,leaddata.company_name)
})