import {test} from '@playwright/test'
import excel from 'exceljs'
import logindata from '../TestData/lead.json'
import path from 'node:path'

test('Creating multiple leads',async ({page}) => {

    await page.goto('http://localhost:8888/')
    await page.locator('//input[@name="user_name"]').fill(logindata.username)
    await page.locator('//input[@name="user_password"]').fill(logindata.password)

    await page.locator('//input[@id="submitButton"]').click()


    let book = new excel.Workbook();

   await book.xlsx.readFile(path.join(__dirname, '../../../TestData/CRM.xlsx'));

    let sheet= book.getWorksheet('Sheet1');


    let leads =[]

    for(let row=2;row<=sheet.rowCount;row++)
    {
        let Firstname = sheet.getRow(row).getCell(1).value
        let Lastname = sheet.getRow(row).getCell(2).value
        let Company = sheet.getRow(row).getCell(3).value

        leads.push({
            Firstname,
            Lastname,
            Company
        })
    }
    console.log(leads);

    for(let lead of leads){
        console.log('creating leads',lead.Firstname);
        await page.getByRole('link',{name:'LEADS'}).first().click()
        await page.getByAltText('Create Lead...').click()

     await page.locator('//input[@name="firstname"]').fill(lead.Firstname)
     await page.locator('//input[@name="lastname"]').fill(lead.Lastname)
     await page.locator('//input[@name="company"]').fill(lead.Company)

     await page.getByRole('button',{name:'Save'}).first().click()
    }
    
})