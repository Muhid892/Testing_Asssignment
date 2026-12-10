import { Browser, Builder,until } from "selenium-webdriver";
class index{
    constructor(){
        this.driver = new Builder().forBrowser(Browser.CHROME).build();
       
    }

//     async waitforelement(locator){
//     await this. driver.wait (until.elementLocated(locator),10000);
//   }

 async waitforelement(locator) {
        const el = await this.driver.wait(until.elementLocated(locator), 10000);
        await this.driver.wait(until.elementIsEnabled(el), 10000);
        return el;
    }

    async browseropen()
{
    await this.driver.get("https://the-internet.herokuapp.com/dynamic_controls");
    await this.driver.manage().window().maximize();
}


async browserclose()
{
    await this.driver.quit();
}

}




export{index};