const{chromium}=require('@playwright/test');

class basePage{

    constructor(page){

        this.page=page;
    }

    async browserLaunch(){

       this.browser=await chromium({
            headless : false
        })
         
        this.context=this.browser.newContext();

        this.page=this.browser.newPage()
    }

    //1.URL Launch

    async urllaunch(url){
        await this.page.goto(url)
    }

    //2.Title

    async title(){
       this.a1= await this.page.title()
       console.log(a1)
    }

    //3.click

    async click(cl){
      this.mouse=await this.page.locator(cl)
      this.mouse.click()
    }

    //4.fill

    async fill(locators,value){

       await this.page.locator(locators).fill(value)
    }

    //5.close

    async close(){

        await this.page.close()
    }

    //6.isVisible

    async visible(abc,xyz){

       const IV= await this.page.locator(abc).isVisible(xyz)

       console.log(IV)
    }

    //7.isEnabled

    async enable(cab,zyx){

        await this.page.locator(cab).isEnabled(zyx)
    }

    //8.dbclick

    async dbclick(clvalue){

        await this.page.locator(clvalue).dbclick()
    }

    //9.waitForTime

    async time(seconds){
        await this.page.waitForTimeout(seconds)
    }

    //10.Press Sequentially

    async seq(acd,dca){
        await this.page.locator(acd).pressSequentially(dca)
    }

    //11.check

    async check(checkvalue){
       let cV= await this.page.locator(checkvalue).check();
       console.log(cV)
    }

    //12.uncheck

    async uncheck(uncheckvalue){
       let UCV= await this.page.locator(uncheckvalue).uncheck();
       console.log(UCV)
    }

    //13.hover

    async hover(hValue){
        await this.page.locator(hValue).hover()
    }

    //14.dragTo

    async drag(val,target){
        await this.page.locator(val).dragTo(target)
    }

    //15.reload

    async reload(value){
        await this.page.locator(value).reload()
    }

    //16.goBack

    async back(Gvalue){
        await this.page.locator(Gvalue).goBack()
    }

    //17.selectOption

    async select(das,sad){

        await this.page.locator(das).selectOption(sad)
    }

    //18.screenshot

    async photo(value){
        await this.page.screenshot({value})
    }

    //20.url
    async currenturl(){
       let currenturl= await this.page.url()

       console.log(currenturl)
    }

    //21.content

    async content(){
        const html=await this.page.content()
        console.log(html)
    }

    //22.forward

    async forward(){
        await this.page.goForward()
    }

    //23.innerText

    async intext(text){
        let iT=await this.page.innerText(text)
        console.log(iT)
    }

    //24.waitForSelector
    async selector(locator,selector){
        await this.page.locator(locator).waitForSelector(selector)
    }

    //25.waitForLoadState

    async load(locator,selector){
        await this.page.locator(locator).waitForLoadState(selector)
    }

    //26.toBeVisible

    async tobevisible(locators){
    const val=await this.page.locator(locators).tobevisible()
    console.log(val)
    }

    //27.isHidden

    async isHidden(den){
       const isH= await this.page.locator(den).isHidden()
       console.log(isH)
    }

    //28.toBeEditable

    async iseditable(value){

      const edit=await this.page.locator(value)
      const Edit=await edit.toBeEditable()
      console.log(Edit)
    }

    //29.getByText

    async getText(text){
        await this.page.getByText(text)
    }

    //30.getBylabel

    async getLabel(label){
        await this.getByLabel(label)
    }

    //30.getByPlaceholder

    async getholder(place){
        await this.getByPlaceholder(place)
    }

    //30.getByAltText

    async getby(alttext){
        await this.getByAltText(alttext)
    }

    //31.getByTextTitle

    async gettitle(value){
        await this.page.getByTextTitle(value)
    }

    //33.getbyID

    async getid(idvalue){
        await this.page.getByTestId(idvalue)
    }

    //34.filter

    async reduce(filler,options){

        await this.page.locator(filler).filter(options)
    }

    //35.pause

    async pause(){

        await this.page.pause()

    }
    
    //36.save PDF

    async savepdf(){

        await this.page.pdf()
    }

    //37.bring Front pagd

    async Frontpage(url){

        let page1=await this.page.goto(url);

        await page1.bringToFront()
    }


    //38.getByRole

    async getrole(){

       const role= await this.page.getByRole()

       await role.click()

    }

    //39.evaluate

    async eval(data){

        await this.page.evaluate(data)
    }

    //40.close

    async cl(){

        await this.page.close()
    }

}

exports.module=basePage() //To access the class Outside