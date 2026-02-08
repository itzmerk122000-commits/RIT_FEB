class ajioPage{

    constructor(page){

        this.page=page

        this.mobile_number= this.page.locator("input[id='mobileNumber']");

        this.btclick=this.page.click()
    }

    async urllink(){

        await this.page.goto("https://www.ajio.com/login?srsltid=AfmBOooGR923rgwb9HYeQ5_oAEv_TdP4ePASmpa-oEj1hrok0827cI4i")
    }

    async logIn(number){

        await this.mobile_number.fill(number)
    }
}

export default ajioPage

//export--> be the file default export loginPage