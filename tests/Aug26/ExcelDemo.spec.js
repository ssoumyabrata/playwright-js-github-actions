const { expect, test } = require('@playwright/test');
const Exceljs = require('exceljs');
let path = "C:/Users/soumy/Downloads/download.xlsx";

async function readExcel() {
    const result = [];
    const workbook = new Exceljs.Workbook();
    await workbook.xlsx.readFile(path);
    const worksheet = workbook.getWorksheet('Sheet1');
    worksheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, colNumber) => {
            //console.log((cell.value));
            if (cell.value == 'Apple') {
                console.log(`${rowNumber},${colNumber}`);
                result.push({
                    rowNumber, colNumber, value: cell.value
                });
            }
        })
    })
    return result;
}
async function writeExcel(result){
    const workbook = new Exceljs.Workbook();
    await workbook.xlsx.readFile(path);
    const worksheet = workbook.getWorksheet('Sheet1');
    const cell = worksheet.getCell(result[0].rowNumber, result[0].colNumber);
    cell.value = "Iphone";
    await workbook.xlsx.writeFile(path);
}

test("Excel Op", async({page}) => {
    await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', {name:'Download'}).click();
    const download = await downloadPromise;
    
    const filePath = await download.path(); 
    const fileName = download.suggestedFilename();
    await download.saveAs(path);

    console.log(path);
    const result = await readExcel();
    await writeExcel(result);
   // await page.locator('#fileinput').click();
    await page.locator('#fileinput').setInputFiles(path);
    const rn = '#row-'+ (result[0].rowNumber-2);
    console.log(rn);
    const row = page.locator(rn);
    await expect(row.locator('div:nth-child('+ result[0].colNumber+')')).toHaveText('Iphone');

})
