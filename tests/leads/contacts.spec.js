import {test} from '@playwright/test'
import contactdata from '../../TestData/contact.json'
import logindata from '../../TestData/login.json'
import {contact} from '../../pages/contact'
import {login} from '../../pages/login'

test('contacts',async ({page}) => {
    await page.goto('http://localhost:8888/')
    await page.locator('//input[@name="user_name"]').fill('admin')
    await page.locator('//input[@name="user_password"]').fill('admin')
    await page.getByRole('button',{name:'Login'}).click()
    await page.getByRole('link',{name:'Contacts'}).click()
    await page.getByRole('img',{name:'Create Contact...'}).click()
    await page.locator('//select[@name="salutationtype"]').selectOption({value:'Ms.'})
    await page.locator('//input[@name="firstname"]').fill('Pavi')
    await page.locator('//input[@name="lastname"]').fill('mnbvcx')

    let [popup] =await Promise.all([
        page.waitForEvent('popup'),
        page.locator('(//img[@src="themes/softed/images/select.gif"])[1]').click()
    ])
    await popup.locator('//select[@name="search_field"]').selectOption({value:'website'})
    
    await page.locator('//select[@name="leadsource"]').selectOption({value:'Employee'})
    await page.locator('//input[@name="reference"]').check()
})



test.only('contact JSON',async ({page}) => {
    await page.goto('http://localhost:8888/')
    await page.locator('//input[@name="user_name"]').fill(contactdata.username)
    await page.locator('//input[@name="user_password"]').fill(contactdata.password)
    await page.getByRole('button',{name:'Login'}).click()
    await page.getByRole('link',{name:'Contacts'}).click()
    await page.getByRole('img',{name:'Create Contact...'}).click()
    await page.locator('//select[@name="salutationtype"]').selectOption({value:'Ms.'})
    await page.locator('//input[@name="firstname"]').fill(contactdata.firstname)
    await page.locator('//input[@name="lastname"]').fill(contactdata.lastname)

    let [popup] =await Promise.all([
        page.waitForEvent('popup'),
        page.locator('(//img[@src="themes/softed/images/select.gif"])[1]').click()
    ])
    await popup.locator('//select[@name="search_field"]').selectOption({value:'website'})
    
    await page.locator('//select[@name="leadsource"]').selectOption({value:'Employee'})
    await page.locator('//input[@name="reference"]').check()
})

test('contactPom',async ({page}) => {
    let signin = new login(page)
    await signin.launch('/')
    await signin.operations(logindata.username,logindata.password)
    let contact = new contact(page)
    await contact.operation1(contactdata.firstname,contactdata.lastname)
})