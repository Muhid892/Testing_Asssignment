import {By} from 'selenium-webdriver'
import { index }  from './index.js'

class checkbox extends index{
    constructor()
    {
        super();
        this.checkbox = By.xpath("//input[@type='checkbox']");
         this.rmvbtn = By.xpath("//button[@autocomplete='off']");


    }
    async clickcheckbox()
            {
                await this.driver.findElement(this.checkbox).click();

            }


            async clickrmvbtn()
            {
                await this.driver.findElement(this.rmvbtn).click();
            }
}

export{checkbox};
