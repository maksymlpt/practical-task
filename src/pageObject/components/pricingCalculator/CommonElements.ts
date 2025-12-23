import { Page } from "@playwright/test";
import { RandomNum } from "../../utils/RandomNum";

export class CommonElements {

    randomNum: RandomNum;
    
    protected readonly page: Page;
      constructor(page: Page) {
        this.page = page;
        this.randomNum = new RandomNum;
      }

    //Instances amount increase action
    async addInstances(fromNum: number, toNumber: number) {
    const numberOfAddedInstances = this.randomNum.getRandomInt(fromNum, toNumber);

    const numbersIncrementButton = this.page.locator(
      '.QiFlid [aria-label="Increment"] .wX4xVc-Bz112c-RLmnJb',
    );
    for (let i = 0; i < numberOfAddedInstances; i++) {
      await numbersIncrementButton.click();
    }
    console.log("Number of added instances: " + numberOfAddedInstances); 
    }

    //Number of instances field
    get numberOfInstances(){
      return this.page.locator("div[jsname='z3c3ac'] input[jsname='YPqjbf'][type='number'][min='0'][max='50000']");
    }

    //0 instances validation message
    get zeroInstancesValidationMessage(){
      return this.page.locator("//div[contains(@class, 'SozLZd')]//span[text()='Value needs to be greater than 0 and less than or equal to 50,000'] ");
    } 

    // Number of CPU 
    get numberofCPUFields() {
      return this.page.locator("//div[@class='qU4PDe' and starts-with(normalize-space(.), 'Number of vCPUs')]   /following::input[@type='number' and @jsname='YPqjbf'][1]");
    }
    get validationErrorForCPU() {
      return this.page.locator("//span[text()='Value needs to be a multiple of 1']");
    }

    //Amount of memory
    get amountOfMemory () {
      return this.page.locator ("//div[@class='qU4PDe' and starts-with(normalize-space(.), 'Amount of memory')]   /following::input[@type='number' and @jsname='YPqjbf'][1]");
    }
}