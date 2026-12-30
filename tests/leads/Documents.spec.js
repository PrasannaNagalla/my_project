import {expect, test} from '@playwright/test'
import logindata from '../../TestData/login.json'
import docdata from '../../TestData/Documents.json'
import {login} from '../../pages/login'
import { Document } from '../../pages/document'

test('Documents',async ({page}) => {
    await page.goto('http://localhost:8888/')
    await page.locator('//input[@name="user_name"]').fill('admin')
    await page.locator('//input[@name="user_password"]').fill('admin')
    await page.getByRole('button',{name:'Login'}).click()
    await page.getByRole('link',{name:'Documents'}).click()
    await page.locator('//img[@title="Create Document..."]').click()
    await page.locator('//input[@name="notes_title"]').fill('This is a Document')
    await page.locator('//select[@name="folderid"]').selectOption({value:'1'})
    await page.locator('//input[@name="assigntype"]').first().check()
    await page.locator('//input[@title="Save [Alt+S]"]').first().click()
})

test('Document JSON',async ({page}) => {
    await page.goto('http://localhost:8888/')
    await page.locator('//input[@name="user_name"]').fill(loindata.username)
    await page.locator('//input[@name="user_password"]').fill(loindata.password)
    await page.getByRole('button',{name:'Login'}).click()
    await page.getByRole('link',{name:'Documents'}).click()
    await page.locator('//img[@title="Create Document..."]').click()
    await page.locator('//input[@name="notes_title"]').fill(docdata.notes_title)
    await page.locator('//select[@name="folderid"]').selectOption({value:'1'})
    await page.locator('//input[@name="assigntype"]').first().check()
    await page.locator('//input[@title="Save [Alt+S]"]').first().click()
})


test.only('documentPom',async ({page}) => {
    let signin = new login(page)
    await signin.launch('/')
    await signin.operations(logindata.username,logindata.password)
    let document = new Document(page)
    await document.operation2(docdata.notes_title)
})