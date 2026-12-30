import {test} from '@playwright/test'
import excels from 'test.xslx'
import excel from 'contacts.xslx'


test.only('Create multiple contacts using Excel', async ({ page }) => {

    test.slow()

    // Login
    await page.goto('http://localhost:8888/')

    await page.locator('//input[@name="user_name"]').fill('admin')
    await page.locator('//input[@name="user_password"]').fill('admin')

    await page.click('//input[@id="submitButton"]')

    // Read Excel file
    let book = new excel.Workbook()

    await book.xlsx.readFile(
        path.join(__dirname, '../../testdata/contacts.xlsx')
    )

    let sheet = book.getWorksheet('contactsdata')

    // Convert Excel rows into an array of objects
    let contacts = []

    for (let row = 2; row <= sheet.rowCount; row++) {

        let firstname = sheet.getRow(row).getCell(1).value
        let lastname = sheet.getRow(row).getCell(2).value

        contacts.push({
            firstname,
            lastname
        })
    }

    console.log(contacts)

    // Pass multiple test data
    for (let contact of contacts) {

        console.log('Creating contacts:', contact.firstname)

        await page.getByRole('link', { name: 'CONTACTS' }).first().click()

        await page.getByRole('img',{name:'Create Contact...'}).click()

        await page.locator('input[name="firstname"]')
            .fill(contact.firstname)

        await page.locator('input[name="lastname"]')
            .fill(contact.lastname)

        await page.getByRole('button', { name: 'Save' }).first().click()

    }

})