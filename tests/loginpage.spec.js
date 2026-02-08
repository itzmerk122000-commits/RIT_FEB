//naukiri.js be imported.....

//imported page file extend into specified files.....

import {test} from '@playwright/test'
import {Naukirilogin} from "../homePage/Naukiri"
 
test('NaukiriPage',async({page})=>{    
    
    //test function (parameter,async({})=>{})

        let login= new Naukirilogin(page)

        await login.urllaunch();

        await login.login("jmohammedrafi12@","12345678");

        await page.pause()

})

//npx playwright test loginpage.spec.js --project=chromium --headed