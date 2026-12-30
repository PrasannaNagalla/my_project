export  default class product{
    #products
    #createproduct
    #productname
    #start_date
    #end_date
    #save
    constructor(page){
        this.page = page
        this.#products =  page.getByRole('link',{name:'Products'})
        this.#createproduct = page.locator('//img[@title="Create Product..."]')
        this.#productname = page.locator('//input[@name="productname"]')
        this.#start_date =  page.locator('//input[@name="sales_start_date"]')
        this.#end_date = page.locator('//input[@name="sales_end_date"]')
        this.#save = page.locator('//input[@title="Save [Alt+S]"]').first()
    }
    async launch(url){
        await this.page.goto(url)
    }
    async operation4(productname,start_date,end_date){
       await this.#products.click()
       await this.#createproduct.click()
       await this.#productname.fill(productname)
       await this.#start_date.fill(start_date)
       await this.#end_date.fill(end_date)
       await this.#save.click()
    }
}