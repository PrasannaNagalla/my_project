export class opportunities{
    #opportunities
    #createopportunity
    #potentialname
    #opportunitytype
    #leadsource
    #assigntype
    #closing_date
    #save
    constructor(page){
        this.page = page
        this.#opportunities = page.getByRole('link',{name:'Opportunities'})
        this.#createopportunity = page.getByRole('img',{name:'Create Opportunity...'})
        this.#potentialname = page.locator('//input[@name="potentialname"]')
        this.#opportunitytype = page.locator('//select[@name="opportunity_type"]')
        this.#leadsource = page.locator('//select[@name="leadsource"]')
        this.#assigntype = page.locator('//input[@name="assigntype"]').first()
        this.#closing_date = page.locator('//input[@name="closingdate"]')
        this.#save = page.locator('//input[@title="Save [Alt+S]"]').first()
    }
    async launch(url){
        await this.page.goto(url)
    }
    async operation3(potentialname,closing_date){
       await this.#opportunities.click()
       await this.#createopportunity.click()
       await this.#potentialname.fill(potentialname)
       await this.#opportunitytype.click()
       await this.#leadsource.click()
       await this.#assigntype.check()
       await this.#closing_date.fill(closing_date)
       await this.#save.click()
    }
}