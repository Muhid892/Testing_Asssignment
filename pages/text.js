import {By} from'selenium-webdriver';
import {index} from './index.js';

class text extends index
{
    constructor()
    {
        super();
        this.enablebtn= By.xpath("//button[@autocomplete='off' and text()='Enable']");
        this.textbox = By.xpath("//form[@id='input-example']/input");

    }

    async clickenablebtn()
    {
        await this.driver.findElement(this.enablebtn).click();
        
    
    }

    async typetextbox()
    {
        await this.waitforelement(this.textbox);
        await this.driver.findElement(this.textbox).sendKeys("Muhid");
    }

   
}

export{text};