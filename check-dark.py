import asyncio, json
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--no-sandbox'])
        page = await b.new_page(viewport={'width':1440,'height':1000})
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        await page.goto('http://localhost:3000', wait_until='networkidle')
        await page.wait_for_timeout(1500)

        # Hero + nav
        assert 'NATHANIEL' in (await page.locator('.hero-title').inner_text()).upper()
        assert await page.locator('.site-header nav a').count() == 5
        assert await page.locator('.site-header .menu-button').is_hidden(), 'burger visible on desktop'

        # Expertise
        assert await page.locator('.expertise-card').count() == 3

        # Filters
        await page.get_by_role('button', name='Education', exact=True).click()
        await page.wait_for_timeout(250)
        assert await page.locator('.project-card').count() == 1, 'Education filter'
        await page.locator('.filter-row button', has_text='All').first.click()
        await page.wait_for_timeout(250)
        assert await page.locator('.project-card').count() == 3, 'All filter'

        # Project modal
        await page.get_by_role('button', name='Show project').first.click()
        assert await page.get_by_role('dialog').count() == 1
        await page.keyboard.press('Escape')
        await page.wait_for_timeout(300)
        assert await page.get_by_role('dialog').count() == 0, 'modal did not close'

        # Experience section content
        exp = await page.locator('#experience').inner_text()
        assert 'Henry Luce Library' in exp
        assert '2025' in exp and '2026' in exp
        assert 'Africa' in exp and 'Remote' in exp
        assert 'Iloilo' in exp

        # Git sheet
        await page.get_by_role('button', name='Open command sheet').click()
        await page.get_by_placeholder('Find a command...').fill('commit')
        await page.wait_for_timeout(200)
        assert await page.locator('.command-list button').count() == 1
        await page.keyboard.press('Escape')
        await page.wait_for_timeout(300)

        # Certificates
        for a in await page.locator('.credential a[href*="/certificates/"]').all():
            assert (await page.request.get('http://localhost:3000' + await a.get_attribute('href'))).status == 200

        # Contact links
        assert await page.locator('a[href="mailto:alvareznathaniel2003@gmail.com"]').count() >= 1
        assert await page.locator('a[href*="linkedin.com/in/nathaniel-alvarez"]').count() >= 1
        assert 'ILOILO' in (await page.locator('#contact').inner_text()).upper()

        # Responsive
        for w in [390, 768, 1440]:
            await page.set_viewport_size({'width': w, 'height': 844})
            await page.evaluate('window.scrollTo(0,0)')
            await page.wait_for_timeout(300)
            assert await page.evaluate('document.documentElement.scrollWidth <= innerWidth'), f'overflow at {w}'
            if w == 390:
                assert await page.locator('.site-header .menu-button').is_visible(), 'burger hidden on mobile'
                await page.locator('.site-header .menu-button').click()
                await page.wait_for_timeout(450)
                assert await page.locator('#main-navigation').is_visible(), 'mobile nav did not open'
                await page.screenshot(path='/home/user/new-mobile.png', full_page=True)
                await page.locator('.site-header .menu-button').click()
                await page.wait_for_timeout(450)

        # Capture final full-page shots
        await page.set_viewport_size({'width':1440,'height':1000})
        for y in range(0, 9000, 400):
            await page.evaluate('(y)=>window.scrollTo(0,y)', y)
            await page.wait_for_timeout(110)
        await page.evaluate('window.scrollTo(0,0)')
        await page.wait_for_timeout(900)
        await page.screenshot(path='/home/user/new-desktop.png', full_page=True)

        m = await b.new_page(viewport={'width':390,'height':844})
        await m.goto('http://localhost:3000', wait_until='networkidle')
        await m.wait_for_timeout(1200)
        for y in range(0, 9000, 400):
            await m.evaluate('(y)=>window.scrollTo(0,y)', y)
            await m.wait_for_timeout(90)
        await m.evaluate('window.scrollTo(0,0)')
        await m.wait_for_timeout(800)
        await m.screenshot(path='/home/user/new-mobile.png', full_page=True)

        print(json.dumps({'errors': errors, 'passed': [
            'hero + 5-item numbered nav', 'desktop burger hidden', 'expertise cards',
            'filters', 'project modal', 'experience content', 'Git search',
            'PDF links', 'contact links', 'mobile menu', 'responsive widths 390/768/1440'
        ]}, indent=1))
        await b.close()

asyncio.run(main())
