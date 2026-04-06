
import { test, expect } from '@playwright/test';

test.use({
  headless: false,
  channel: 'chrome',
  viewport: { width: 1366, height: 630 },
});

test('test', async ({ page }) => {
  await page.goto('https://actilligence.com/ccc/login.htm');
  await page.getByRole('textbox', { name: 'User Name' }).click();
  await page.getByRole('textbox', { name: 'User Name' }).click();
  await page.getByRole('textbox', { name: 'User Name' }).fill('singaporeadmin');
  await page.getByRole('link', { name: 'check Verify' }).click();
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('singapore@786');
  await page.getByRole('link', { name: 'input Login' }).click();
  await page.goto('https://actilligence.com/ccc/main.htm#!/');
  await page.locator('.fa.fa-navicon').first().click();
  await page.waitForTimeout(5000);
  await page.locator('[id="20260331100441560786000000"]').click();
  await page.getByRole('tab', { name: 'Collaboration' }).click();
  // Single user call initiation 
  await page.getByRole('listitem').filter({ hasText: 'Operations Head | 9999999923' }).getByRole('button').click();
  await page.locator('iframe[name="jitsiConferenceFrame0"]').contentFrame().getByTestId('prejoin.joinMeeting').click();
  await page.locator('#meetingHeader').click();

  // Show success message after leaving the meeting
  await page.evaluate(() => alert('Jitsi Work Automation Completed'));
  console.log('Jitsi Work Automation Completed');

  // Optionally, you can keep the rest of the code if needed
  // await page.locator('iframe[name="jitsiConferenceFrame0"]').contentFrame().getByRole('button', { name: 'End meeting for all' }).click();
  // await page.locator('iframe[name="jitsiConferenceFrame0"]').contentFrame().getByText('The meeting has been').click();
  // await page.locator('.fa.fa-regular.fa-window-close').click();
  // await page.waitForTimeout(20000);
  // await page.locator('.fa.fa-regular.fa-window-close').click();

  /*
  //Group call scheduling 
  await page.getByRole('button', { name: ' Group Call' }).click();
  await page.getByText('Schedule Call').click();
  await page.locator('#scheduleStartDate').fill('2026-04-01');
  await page.locator('#scheduleStartTime').click();
  await page.locator('#scheduleStartTime').fill('04:30');
  await page.locator('#scheduleEndDate').fill('2026-04-01');
  await page.locator('#scheduleEndTime').click();
  await page.locator('#scheduleEndTime').fill('05:00');
  await page.getByRole('button', { name: ' Schedule' }).click();
  await expect(page.locator('#box')).toContainText('Scheduled Video Meeting');
  await page.locator('#basic > .modal-dialog > .modal-content > .modal-header > span > span > .fa').click();
  */
});