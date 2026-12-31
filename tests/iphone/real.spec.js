// One journey per test, one test per session: a real iPhone allows a single browser context.
const { test } = require('@playwright/test');
const { JOURNEYS } = require('./journeys.js');
const base = process.env.MESS_SITE || 'https://messmed.co.uk/app/';
for (const [name, walk] of Object.entries(JOURNEYS)) test(name, async ({ page }) => { await walk(page, base); });
