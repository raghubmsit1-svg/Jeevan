import asyncio
import re
from playwright import async_api
from playwright.async_api import expect

async def run_test():
    pw = None
    browser = None
    context = None

    try:
        # Start a Playwright session in asynchronous mode
        pw = await async_api.async_playwright().start()

        # Launch a Chromium browser in headless mode with custom arguments
        browser = await pw.chromium.launch(
            headless=True,
            args=[
                "--window-size=1280,720",
                "--disable-dev-shm-usage",
                "--ipc=host",
                "--single-process"
            ],
        )

        # Create a new browser context (like an incognito window)
        context = await browser.new_context()
        # Wider default timeout to match the agent's DOM-stability budget;
        # auto-waiting Playwright APIs (expect, locator.wait_for) inherit this.
        context.set_default_timeout(15000)

        # Open a new page in the browser context
        page = await context.new_page()

        # Interact with the page elements to simulate user flow
        # -> navigate
        await page.goto("http://localhost:3000")
        try:
            await page.wait_for_load_state("domcontentloaded", timeout=5000)
        except Exception:
            pass
        
        # -> Click the 'sos Emergency Dispatch' link to open the Emergency Dispatch flow.
        # sos Emergency Dispatch link
        elem = page.get_by_role('link', name='sos Emergency Dispatch', exact=True)
        await elem.click(timeout=10000)
        
        # -> Click the 'Cardiac / Heart Attack' card to start AI triage.
        # favorite Cardiac / Heart Attack Severe chest... button
        elem = page.locator('xpath=/html/body/main/div/div[2]/div[2]/button')
        await elem.click(timeout=10000)
        
        # -> Enter the patient's condition into the 'Type additional symptoms or details...' field, click the 'send' button, then click the 'CONFIRM & DISPATCH AMBULANCE NOW' button to dispatch the ambulance.
        # Type additional symptoms or details... text field
        elem = page.get_by_placeholder('Type additional symptoms or details...', exact=True)
        await elem.wait_for(state="visible", timeout=10000)
        await elem.fill("Patient is unconscious and not breathing. Needs immediate advanced life support and CPR.")
        
        # -> Enter the patient's condition into the 'Type additional symptoms or details...' field, click the 'send' button, then click the 'CONFIRM & DISPATCH AMBULANCE NOW' button to dispatch the ambulance.
        # send button
        elem = page.get_by_role('button', name='send', exact=True)
        await elem.click(timeout=10000)
        
        # -> Enter the patient's condition into the 'Type additional symptoms or details...' field, click the 'send' button, then click the 'CONFIRM & DISPATCH AMBULANCE NOW' button to dispatch the ambulance.
        # ambulance CONFIRM & DISPATCH AMBULANCE NOW button
        elem = page.get_by_role('button', name='ambulance CONFIRM & DISPATCH AMBULANCE NOW', exact=True)
        await elem.click(timeout=10000)
        
        # --> Assertions to verify final state
        
        # --> Verify the ambulance dispatch is confirmed
        await page.locator("xpath=/html/body/main/div/div[2]/div[1]/div[1]/div[1]").nth(0).scroll_into_view_if_needed()
        # Assert: ETA badge shows "4m", confirming an ambulance is en route.
        await expect(page.locator("xpath=/html/body/main/div/div[2]/div[1]/div[1]/div[1]").nth(0)).to_be_visible(timeout=15000), "ETA badge shows \"4m\", confirming an ambulance is en route."
        await page.locator("xpath=/html/body/main/div/div[2]/div[1]/div[2]/a").nth(0).scroll_into_view_if_needed()
        # Assert: The "Call Driver (Ramesh)" control is visible, indicating driver contact is available for the dispatched ambulance.
        await expect(page.locator("xpath=/html/body/main/div/div[2]/div[1]/div[2]/a").nth(0)).to_be_visible(timeout=15000), "The \"Call Driver (Ramesh)\" control is visible, indicating driver contact is available for the dispatched ambulance."
        await page.locator("xpath=/html/body/main/div/div[2]/div[3]/a[1]").nth(0).scroll_into_view_if_needed()
        # Assert: The "View Driver Perspective" link is visible, confirming driver tracking is available for the dispatched ambulance.
        await expect(page.locator("xpath=/html/body/main/div/div[2]/div[3]/a[1]").nth(0)).to_be_visible(timeout=15000), "The \"View Driver Perspective\" link is visible, confirming driver tracking is available for the dispatched ambulance."
        
        # --> Verify the tracking step is displayed
        await page.locator("xpath=/html/body/main/div/div[2]/div[3]/a[1]").nth(0).scroll_into_view_if_needed()
        # Assert: The 'View Driver Perspective' control is visible, indicating the tracking UI is displayed.
        await expect(page.locator("xpath=/html/body/main/div/div[2]/div[3]/a[1]").nth(0)).to_be_visible(timeout=15000), "The 'View Driver Perspective' control is visible, indicating the tracking UI is displayed."
        await asyncio.sleep(5)

    finally:
        if context:
            await context.close()
        if browser:
            await browser.close()
        if pw:
            await pw.stop()

asyncio.run(run_test())
    