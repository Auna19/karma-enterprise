import { test, expect } from '@playwright/test'

test.describe('Karma Enterprise — Public Website', () => {
  test('TC-PUB-01: Homepage loads with brand identity, hero CTAs, and no quick-contact chips in hero', async ({ page }) => {
    const errors = []
    page.on('pageerror', err => errors.push(err.message))

    await page.goto('/')
    await expect(page).toHaveTitle(/Karma Enterprise/i)
    const h1 = page.getByRole('heading', { level: 1 })
    await expect(h1).toBeVisible()
    await expect(h1).toHaveCSS('color', 'rgb(255, 255, 255)')
    await expect(page.locator('#home p')).toHaveCSS('color', 'rgb(245, 242, 235)')
    await expect(page.getByRole('link', { name: /Explore Our Work/i })).toBeVisible()
    await expect(page.getByRole('link', { name: /Plan Your Event/i }).first()).toBeVisible()

    // Ensure tagline is visible below the fixed navbar (not pushed up behind it on laptops/desktops)
    const eyebrowCheck = await page.evaluate(() => {
      const nav = document.querySelector('header')
      const eyebrow = document.querySelector('#home [class*="eyebrow"]')
      const navLogoSub = document.querySelector('header a span:last-child')
      const navRect = nav.getBoundingClientRect()
      const ebRect = eyebrow.getBoundingClientRect()
      const subRect = navLogoSub.getBoundingClientRect()
      return {
        text: eyebrow.textContent,
        belowNav: ebRect.top >= navRect.bottom - 2,
        navTaglineVisible: subRect.width > 0 && subRect.height > 0 && subRect.right <= window.innerWidth,
      }
    })
    expect(eyebrowCheck.text).toContain('Event Planning, Decoration, Catering Services and More')
    expect(eyebrowCheck.belowNav).toBe(true)
    expect(eyebrowCheck.navTaglineVisible).toBe(true)

    // Ensure phone/WhatsApp chips and Scroll indicator are removed from #home hero
    const hero = page.locator('#home')
    await expect(hero.locator('a[href^="tel:"]')).toHaveCount(0)
    await expect(hero.locator('a[href*="wa.me"]')).toHaveCount(0)
    await expect(hero.getByRole('button', { name: /Scroll down/i })).toHaveCount(0)

    const logo = page.locator('header img[alt="Karma Enterprise"]')
    await expect(logo).toBeVisible()
    const loaded = await logo.evaluate(img => img.complete && img.naturalWidth > 0)
    expect(loaded).toBe(true)

    // Verify no horizontal overflow on this viewport
    const hasOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)
    expect(hasOverflow).toBe(false)

    // Verify Hero "Plan Your Event" button is not truncated or clipped
    const heroPlanBtn = hero.getByRole('link', { name: /Plan Your Event/i })
    await expect(heroPlanBtn).toBeVisible()
    const btnCheck = await heroPlanBtn.evaluate(el => {
      const r = el.getBoundingClientRect()
      return {
        fitsViewport: r.left >= -1 && r.right <= window.innerWidth + 1,
        notTruncated: el.scrollWidth <= el.clientWidth + 1,
        width: r.width,
        height: r.height,
      }
    })
    expect(btnCheck.fitsViewport).toBe(true)
    expect(btnCheck.notTruncated).toBe(true)
    expect(btnCheck.width).toBeGreaterThan(100)

    // On mobile/tablet (<900px), verify mobile drawer "Plan Your Event" button is not truncated
    const vw = page.viewportSize()?.width ?? 1440
    if (vw < 900) {
      await page.getByRole('button', { name: /Open menu/i }).click()
      const mobilePlanBtn = page.locator('header').getByRole('link', { name: /Plan Your Event/i }).last()
      await expect(mobilePlanBtn).toBeVisible()
      const mCheck = await mobilePlanBtn.evaluate(el => {
        const r = el.getBoundingClientRect()
        return {
          fitsViewport: r.left >= 0 && r.right <= window.innerWidth,
          notTruncated: el.scrollWidth <= el.clientWidth + 1,
        }
      })
      expect(mCheck.fitsViewport).toBe(true)
      expect(mCheck.notTruncated).toBe(true)
      await page.getByRole('button', { name: /Close menu/i }).click()
    }
    expect(errors).toEqual([])
  })

  test('TC-PUB-02: Light mode and dark mode toggle updates theme and preserves visibility', async ({ page }) => {
    await page.goto('/')
    const html = page.locator('html')
    await expect(html).toHaveAttribute('data-theme', 'dark')

    // Verify service SVG icons are visible in dark mode
    const firstSvcIcon = page.locator('#services svg').first()
    await firstSvcIcon.scrollIntoViewIfNeeded()
    await expect(firstSvcIcon).toBeVisible()

    // Verify date input uses dark color-scheme in dark mode so calendar icon is visible
    const dateInput = page.locator('input[type="date"]')
    await expect(dateInput).toHaveCSS('color-scheme', 'dark')

    // Switch to light mode
    const toggleBtn = page.getByRole('button', { name: /Switch to light mode/i })
    await toggleBtn.click()
    await expect(html).toHaveAttribute('data-theme', 'light')
    await expect(dateInput).toHaveCSS('color-scheme', 'light')

    const lightBg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor)
    expect(lightBg).not.toBe('rgb(10, 10, 15)')
    await expect(firstSvcIcon).toBeVisible()

    // Switch back to dark mode
    await page.getByRole('button', { name: /Switch to dark mode/i }).click()
    await expect(html).toHaveAttribute('data-theme', 'dark')
  })

  test('TC-PUB-03: Event Packages (Basic, Premium, Luxury) display in Services and pre-select in Contact form', async ({ page }) => {
    await page.goto('/')
    const services = page.locator('#services')
    await services.scrollIntoViewIfNeeded()

    for (const tier of ['Basic', 'Premium', 'Luxury']) {
      await expect(services.getByRole('heading', { name: tier, exact: true })).toBeVisible()
    }

    await services.getByRole('button', { name: 'Select Premium' }).click()
    const pkgSelect = page.locator('#contact select[name="eventPackage"]')
    await expect(pkgSelect).toHaveValue('Premium')

    const options = await pkgSelect.locator('option').allTextContents()
    expect(options).toEqual(['Select package tier', 'Basic', 'Premium', 'Luxury'])
  })

  test('TC-PUB-04: All eager/visible images load without broken links', async ({ page }) => {
    await page.goto('/')
    for (const y of [800, 1600, 2600, 3600, 4600, 5600]) {
      await page.evaluate(pos => window.scrollTo(0, pos), y)
      await page.waitForTimeout(250)
    }
    await page.waitForTimeout(800)

    const brokenImages = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('img'))
        .filter(img => img.complete && img.naturalWidth === 0)
        .map(img => img.getAttribute('src'))
    })
    expect(brokenImages).toEqual([])
  })

  test('TC-PUB-05 & TC-PUB-06: Portfolio includes all 23 event images, filters, and lightbox works', async ({ page }) => {
    await page.goto('/')
    const portfolio = page.locator('#portfolio')
    await portfolio.scrollIntoViewIfNeeded()

    // 23 photo cards + 11 video highlight cards
    const totalCards = await portfolio.locator('button:has(img)').count()
    expect(totalCards).toBe(34)

    await portfolio.getByRole('button', { name: 'Arabic Theme', exact: true }).click()
    const arabicCount = await portfolio.locator('button:has(img)').count()
    expect(arabicCount).toBeGreaterThan(0)
    expect(arabicCount).toBeLessThan(totalCards)

    await portfolio.getByRole('button', { name: 'All', exact: true }).click()
    expect(await portfolio.locator('button:has(img)').count()).toBe(34)

    await portfolio.locator('button:has(img)').first().click()
    await expect(page.locator('.yarl__root')).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.locator('.yarl__root')).toBeHidden()
  })

  test('TC-PUB-07: Portfolio video highlight modal opens', async ({ page }) => {
    await page.goto('/')
    const portfolio = page.locator('#portfolio')
    await portfolio.scrollIntoViewIfNeeded()

    await portfolio.getByRole('button', { name: /Event Highlight 01/i }).click()
    const video = page.locator('video[controls]')
    await expect(video).toBeVisible()
    await page.getByRole('button', { name: /Close video/i }).click()
    await expect(video).toBeHidden()
  })

  test('TC-PUB-08: CEO section displays "Meet the CEO" and cycles all 5 CEO photos', async ({ page }) => {
    await page.goto('/')
    const ceo = page.locator('#ceo')
    await ceo.scrollIntoViewIfNeeded()
    await expect(ceo.getByRole('heading', { level: 2 })).toContainText(/Meet the\s*CEO/i)
    // 5 slides in primary stack + 5 slides in secondary stack = 10 img elements
    expect(await ceo.locator('img').count()).toBe(10)
  })

  test('TC-PUB-09: Official contact email, single Call Us number, WhatsApp, and social links are accurate', async ({ page }) => {
    await page.goto('/')
    const contact = page.locator('#contact')
    await contact.scrollIntoViewIfNeeded()

    await expect(contact.locator('a[href="mailto:Karmaabubakar00@gmail.com"]')).toBeVisible()
    await expect(contact.locator('a[href="tel:+2348168471875"]')).toBeVisible()
    await expect(contact.getByText('+234 806 878 1629')).toHaveCount(0)
    await expect(page.locator('footer').getByText('+234 806 878 1629')).toHaveCount(0)
    await expect(contact.locator('a[href="https://wa.me/2348168471875"]').first()).toHaveAttribute('target', '_blank')
    await expect(contact.locator('a[href*="instagram.com/karmaa_enterprise"]')).toHaveAttribute('target', '_blank')
    await expect(contact.locator('a[href*="facebook.com/share/1EywyzXEQH"]')).toHaveAttribute('target', '_blank')
  })

  test('TC-PUB-10 & TC-PUB-11: Enquiry form validates required fields and invalid email', async ({ page }) => {
    await page.goto('/')
    const contact = page.locator('#contact')
    await contact.scrollIntoViewIfNeeded()

    await contact.getByRole('button', { name: /Submit Event Enquiry/i }).click()
    await expect(contact.getByText('Full name is required')).toBeVisible()
    await expect(contact.getByText('Phone number is required')).toBeVisible()
    await expect(contact.getByText('Email is required')).toBeVisible()
    await expect(contact.getByText('Please select an event type')).toBeVisible()
    await expect(contact.getByText('Please tell us about your event')).toBeVisible()

    await contact.locator('input[name="email"]').fill('invalid-email')
    await contact.getByRole('button', { name: /Submit Event Enquiry/i }).click()
    await expect(contact.getByText('Enter a valid email')).toBeVisible()
  })

  test('TC-PUB-12: Valid enquiry submits payload to /api/send-enquiry-email and shows confirmation', async ({ page }) => {
    let capturedPayload = null
    await page.route('**/api/send-enquiry-email', async route => {
      capturedPayload = route.request().postDataJSON()
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ sent: true, id: 'mock-resend-id' }),
      })
    })

    await page.goto('/')
    const contact = page.locator('#contact')
    await contact.scrollIntoViewIfNeeded()

    await contact.locator('input[name="fullName"]').fill('Amina Bello')
    await contact.locator('input[name="phone"]').fill('+2348012345678')
    await contact.locator('input[name="email"]').fill('amina@example.com')
    await contact.locator('select[name="eventType"]').selectOption('Wedding')
    await contact.locator('select[name="eventPackage"]').selectOption('Luxury')
    await contact.locator('input[name="eventLocation"]').fill('Abuja')
    await contact.locator('input[name="guestCount"]').fill('250')
    await contact.locator('textarea[name="message"]').fill('Looking for full luxury wedding planning and decor.')

    await contact.getByRole('button', { name: /Submit Event Enquiry/i }).click()

    await expect(contact.getByRole('heading', { name: /Enquiry Received!/i })).toBeVisible({ timeout: 10000 })
    expect(capturedPayload).toMatchObject({
      fullName: 'Amina Bello',
      phone: '+2348012345678',
      email: 'amina@example.com',
      eventType: 'Wedding',
      eventPackage: 'Luxury',
      eventLocation: 'Abuja',
      guestCount: '250',
    })
  })
})

test.describe('Karma Enterprise — Admin Auth & Protection', () => {
  test('TC-ADM-00: Footer Admin Login link navigates to /admin/login', async ({ page }) => {
    await page.goto('/')
    const adminLink = page.locator('footer').getByRole('link', { name: /Admin Login/i })
    await adminLink.scrollIntoViewIfNeeded()
    await expect(adminLink).toBeVisible()
    await adminLink.click()
    await expect(page).toHaveURL(/\/admin\/login/)
  })

  test('TC-ADM-01: Unauthenticated access to /admin/dashboard redirects to /admin/login', async ({ page }) => {
    await page.goto('/admin/dashboard')
    await expect(page).toHaveURL(/\/admin\/login/)
    await expect(page.getByRole('heading', { name: /Welcome Back/i })).toBeVisible()
  })

  test('TC-ADM-02 & TC-ADM-04: Login validates empty inputs, toggles password, and switches to Forgot Password', async ({ page }) => {
    await page.goto('/admin/login')

    await page.getByRole('button', { name: /^Sign In$/i }).click()
    await expect(page.getByText('Email is required')).toBeVisible()
    await expect(page.getByText('Password is required')).toBeVisible()

    const passInput = page.locator('input[placeholder="••••••••"]')
    await expect(passInput).toHaveAttribute('type', 'password')
    await page.locator('form button[type="button"]').first().click()
    await expect(passInput).toHaveAttribute('type', 'text')

    await page.getByRole('button', { name: /Forgot password\?/i }).click()
    await expect(page.getByRole('heading', { name: /Reset Password/i })).toBeVisible()
    await page.getByRole('button', { name: /Back to Sign In/i }).click()
    await expect(page.getByRole('heading', { name: /Welcome Back/i })).toBeVisible()

    // Back to landing page button
    const backHome = page.getByRole('link', { name: /Back to Website/i })
    await expect(backHome).toBeVisible()
    await backHome.click()
    await expect(page).toHaveURL(/\/$/)
  })
})
