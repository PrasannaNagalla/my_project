import {test} from '@playwright/test'
import logindata from '../../TestData/login.json'
import ticketdata from '../../TestData/ticket.json'
import {login} from '../../pages/login'
import { Trobule_tickets } from '../../pages/trouble_tickets'

test('Trobule_tickets',async ({page}) => {
    await page.goto('http://localhost:8888/')
    await page.locator('//input[@name="user_name"]').fill('admin')
    await page.locator('//input[@name="user_password"]').fill('admin')
    await page.getByRole('button',{name:'Login'}).click()
    await page.getByRole('link',{name:'Trouble Tickets'}).click()
    await page.getByRole('img',{name:'Create Ticket...'}).click()
    await page.locator('//textarea[@name="ticket_title"]').fill('This is a title')
    await page.locator('//input[@name="assigntype"]').first().click()
    await page.locator('//select[@name="ticketpriorities"]').selectOption({value:'Normal'})
    await page.locator('//select[@name="ticketseverities"]').selectOption({value:'Minor'})
    await page.locator('//select[@name="ticketcategories"]').selectOption({value:'Small Problem'})


    let [popup] = await Promise.all(
        [
            page.waitForEvent('popup'),
            page.locator('(//img[@src="themes/softed/images/select.gif"])[1]').click()

        ] )
        await popup.locator('//select[@name="search_field"]').selectOption({value:'firstname'})

        await page.locator('//input[@title="Save [Alt+S]"]').first().click()
})


test('Trobule_tickets JSON',async ({page}) => {
    await page.goto('http://localhost:8888/')
    await page.locator('//input[@name="user_name"]').fill(logindata.username)
    await page.locator('//input[@name="user_password"]').fill(logindata.password)
    await page.getByRole('button',{name:'Login'}).click()
    await page.getByRole('link',{name:'Trouble Tickets'}).click()
    await page.getByRole('img',{name:'Create Ticket...'}).click()
    await page.locator('//textarea[@name="ticket_title"]').fill(ticketdata.ticket_Title)
    await page.locator('//input[@name="assigntype"]').first().click()
    await page.locator('//select[@name="ticketpriorities"]').selectOption({value:'Normal'})
    await page.locator('//select[@name="ticketseverities"]').selectOption({value:'Minor'})
    await page.locator('//select[@name="ticketcategories"]').selectOption({value:'Small Problem'})


    let [popup] = await Promise.all(
        [
            page.waitForEvent('popup'),
            page.locator('(//img[@src="themes/softed/images/select.gif"])[1]').click()

        ] )
        await popup.locator('//select[@name="search_field"]').selectOption({value:'firstname'})

        await page.locator('//input[@title="Save [Alt+S]"]').first().click()
})



test.only('Trobule_ticketsPom',async ({page}) => {
    let signin = new login(page)
    await signin.launch('/')
    await signin.operations(logindata.username,logindata.password)
    let ticket = new Trobule_tickets(page)
    await ticket.operation5(ticketdata.ticket_Title)
})