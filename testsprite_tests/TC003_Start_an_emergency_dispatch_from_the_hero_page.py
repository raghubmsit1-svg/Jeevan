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
        
        # -> Click the 'TRIGGER EMERGENCY DISPATCH' button on the landing page to begin the emergency dispatch flow.
        # sos TRIGGER EMERGENCY DISPATCH arrow_forward button
        elem = page.get_by_role('button', name='sos TRIGGER EMERGENCY DISPATCH arrow_forward', exact=True)
        await elem.click(timeout=10000)
        
        # --> Assertions to verify final state
        
        # --> Verify the emergency dispatch flow is displayed
        # Assert: The emergency flow header 'sos' is visible.
        await expect(page.locator("xpath=/html/body/main/div/div[1]/div/div/h1/span").nth(0)).to_have_text("sos", timeout=15000), "The emergency flow header 'sos' is visible."
        # Assert: The 'Cardiac / Heart Attack' emergency type card is displayed.
        await expect(page.locator("xpath=/html/body/main/div/div[2]/div[2]/button[1]").nth(0)).to_contain_text("Cardiac / Heart Attack", timeout=15000), "The 'Cardiac / Heart Attack' emergency type card is displayed."
        # Assert: The 'Trauma / Severe Accident' emergency type card is displayed.
        await expect(page.locator("xpath=/html/body/main/div/div[2]/div[2]/button[2]").nth(0)).to_contain_text("Trauma / Severe Accident", timeout=15000), "The 'Trauma / Severe Accident' emergency type card is displayed."
        # Assert: The 'Other Emergency' type card is displayed.
        await expect(page.locator("xpath=/html/body/main/div/div[2]/div[2]/button[6]").nth(0)).to_contain_text("Other Emergency", timeout=15000), "The 'Other Emergency' type card is displayed."
        await asyncio.sleep(5)

    finally:
        if context:
            await context.close()
        if browser:
            await browser.close()
        if pw:
            await pw.stop()

asyncio.run(run_test())
    