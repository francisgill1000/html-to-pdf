const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  const browser = await puppeteer.launch({
    headless: false,
    defaultViewport: null,
    args: ['--start-maximized'],
  });

  const page = await browser.newPage();

  // 👇 Redirect downloads to local folder
  const client = await page.target().createCDPSession();
  await client.send('Page.setDownloadBehavior', {
    behavior: 'allow',
    downloadPath: path.resolve(__dirname, 'pdfs'),
  });

  const url =
    'https://mytime2cloud.com/attendance-report/?employee_ids=50&company_id=13&from_date=2025-12-01&to_date=2025-12-31&shift_type_id=0&company_name=HYDERS%20PARK';

  await page.goto(url, { waitUntil: 'networkidle0' });


  // await page.close();


  // DO NOTHING ELSE
})();
