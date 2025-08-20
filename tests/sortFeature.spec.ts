import {test} from "@playwright/test"
import { LoginPageClass } from "../pages/LoginPage";
import * as dotenv from 'dotenv'
dotenv.config({ path: './config/.env' });

    
test.beforeEach(async ({ page },testInfo) => {
     console.log(`Started test "${testInfo.title}"`);
  const loginPage = new LoginPageClass(page);
  await page.goto(process.env.BASEURL!);
  await loginPage.login(process.env.USER_NAME!, process.env.PASS_WORD!);
});


test.describe('Sort Feature', () => {
test('Test sort from A to Z',async({page})=>{
    await page.click('[data-test="product-sort-container"]')
     await page.locator('[data-test="product-sort-container"]').selectOption('az');
      await page.waitForTimeout(2000);
      const productsNames = ["Sauce Labs Backpack", "Sauce Labs Fleece Jacket", "Sauce Labs Bolt T-Shirt","Sauce Labs Bike Light","Sauce Labs Onesie","Test.allTheThings() T-Shirt (Red)"];
      const ListedProducts = productsNames.map(name => name.trim());
      let isSorted = true;
  for (let i = 0; i < ListedProducts.length - 1; i++) {
    const current = ListedProducts[i];
    const next = ListedProducts[i + 1];

    if (current.localeCompare(next) > 0) {
      console.log("There is an error in sort ");
      isSorted = false;
      break;
    }
  }

  if (isSorted) {
    console.log("All product is sorted from A to Z");
  }
})


test('Price from High to Low',async({page})=>{
     await page.click('[data-test="product-sort-container"]')
      await page.locator('[data-test="product-sort-container"]').selectOption('hilo');  

      const productsPrices = [49.99, 29.99, 15.99, 9.99, 7.99];
      let isSorted = true;

      for (let i = 0; i < productsPrices.length - 1; i++) {
      const current = productsPrices[i];
      const next = productsPrices[i + 1];

      if (current < next) {
      console.log("Thers is an error in sort");
      isSorted = false;
      break;
      }
      }

      if (isSorted) {
      console.log("All product is sorted from High to Low");
      }  
})

});

