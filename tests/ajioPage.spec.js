import {test} from '@playwright/test'  //STEP 1--> IMPORT PLAYWRIGHT.....

import {ajioPage} from '../homePage/ajio' //STEP 2--> IMPORT AJIOPAGE FROM SPECIFIC FILES...


//ajiopage act as a Dummy Parameter


test('testPage',async({page})=>{

    let ajio=new ajioPage(page)

    await ajio.urllink()

    await ajio.logIn("8610552744")

    await page.pause()
})

//npx playwright test loginpage.spec.js --project=chromium --headed