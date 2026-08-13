const {test, expect, request} = require('@playwright/test');
const {customtest} = require("../utils/fixtures.js");



customtest("fixtures demo", async({authenticatedPage}) => {

    await authenticatedPage.goto('https://rahulshettyacademy.com/client');

})
