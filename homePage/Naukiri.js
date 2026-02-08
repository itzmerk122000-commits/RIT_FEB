class loginPage{

    constructor(page){

        this.page=page  //In constructor Locators to be filled......

        this.username=this.page.locator("input[id='usernameField']");

        this.password=this.page.locator("input[type='password']");

        this.clickbt=this.page.locator("button[class='waves-effect waves-light btn-large btn-block btn-bold blue-btn textTransform']")


    }

    async urllaunch(){

        await this.page.goto("https://www.naukri.com/nlogin/login")

    }

    async login(name,password){

        await this.username.fill(name)

        await this.password.fill(password)

        await this.clickbt.click()

    }
}

export default loginPage  //Export Page is used in spec files