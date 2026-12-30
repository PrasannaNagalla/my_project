import { dropdown } from "../utils/random"

export default class lead{
    #Leads
    #CreateLead
    #saluationtype
    #firstname
    #lastname
    #company
    #save
    constructor(page){
        this.page = page
        this.#Leads =  page.getByRole('link',{name:'Leads'})
        this.#CreateLead = page.getByRole('img',{name:"Create Lead..."})
        this.#saluationtype = page.locator('//select[@name="salutationtype"]')
        this.#firstname = page.locator('//input[@name="firstname"]')
        this.#lastname =  page.locator('//input[@name="lastname"]')
        this.#company =  page.locator('//input[@name="company"]')
        this.#save = page.locator('//input[@title="Save [Alt+S]"]').first()
    }
    async launch(url){
        await this.page.goto(url)
    }   
    async operation(firstname,lastname,company){
        await this.#Leads.click()
        await this.#CreateLead.click()
        await dropdown(this.#saluationtype,'Ms.')
        await this.#firstname.fill(firstname)
        await this.#lastname.fill(lastname)
        await this.#company.fill(company)
        await this.#save.click()

    }
}