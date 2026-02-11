# Visual Testing Guide for Responsive Website

## Quick Test Checklist

### 1. Mobile Menu (< 768px)
**Test Steps:**
1. Resize browser to mobile width (< 768px)
2. Click hamburger menu icon (top right)
3. Verify menu slides in from right
4. Click a menu link - menu should close
5. Open menu again, click outside - should close
6. Open menu, press ESC key - should close

**Expected Result:** ✅ Menu opens/closes smoothly with animations

---

### 2. Hero Section Responsiveness

#### Desktop (> 1024px)
- Hero title: Large and prominent
- UI cards visible and floating
- Slider controls at bottom
- Background image visible

#### Tablet (768px - 1024px)
- Hero title: Medium size
- UI cards: Stacked below content
- Slider controls visible
- Content centered

#### Mobile (< 768px)
- Hero title: Smaller but readable
- UI cards: Hidden
- Slider controls: Repositioned
- CTA buttons: Full width, stacked

**Expected Result:** ✅ Hero adapts smoothly at each breakpoint

---

### 3. Goals Section (3-Column Cards)

#### Desktop (> 1024px)
- 3 cards side by side
- Hover effects work
- Images fill cards properly

#### Tablet (768px - 1024px)
- 2 cards per row
- Last card centered or full width

#### Mobile (< 768px)
- 1 card per row
- Cards stack vertically
- Full width on screen

**Expected Result:** ✅ Cards reflow properly at each breakpoint

---

### 4. Why Choose Us Section

#### Desktop
- Image on left, content on right
- 2x2 feature grid

#### Tablet
- Image on top, content below
- 2x2 feature grid maintained

#### Mobile
- Image on top (reduced height)
- Content below
- Features stack vertically (1 column)

**Expected Result:** ✅ Layout stacks properly on mobile

---

### 5. PayOne Features Section

#### Desktop
- Content left, image composition right
- Floating cards animate

#### Tablet/Mobile
- Image composition on top
- Content below
- Floating cards scale down

**Expected Result:** ✅ Image and content reorder for mobile

---

### 6. Smart Cards Section

#### Desktop
- Content left, 3D card right
- Card tilts on hover

#### Tablet
- Content on top
- Card below, centered

#### Mobile
- Content on top
- Card scales down (280px)
- No tilt effect on touch

**Expected Result:** ✅ Card scales and hover disabled on touch

---

### 7. Testimonials Section

#### Desktop
- Content card left (lime green)
- Photo slider right
- Side-by-side layout

#### Tablet/Mobile
- Content card on top
- Photo slider below
- Stacked vertically

**Expected Result:** ✅ Testimonials stack on mobile

---

### 8. Pricing Section

#### Desktop
- 3 pricing cards side by side
- Featured card slightly larger

#### Tablet/Mobile
- Cards stack vertically
- Featured card same size as others
- Full width

**Expected Result:** ✅ Pricing cards stack on mobile

---

### 9. Typography Scaling

**Test at different widths:**

| Element | Desktop | Tablet | Mobile | Small Mobile |
|---------|---------|--------|--------|--------------|
| H1 | 4.8rem | 3.5rem | 2.5rem | 1.8rem |
| H2 | 3.5rem | 2.5rem | 1.8rem | 1.5rem |
| H3 | 1.8rem | 1.5rem | 1.3rem | 1.2rem |
| Body | 1rem | 1rem | 0.95rem | 0.9rem |

**Expected Result:** ✅ Text scales smoothly, remains readable

---

### 10. Touch Interactions (Mobile Only)

**Test on actual mobile device:**
1. Tap hamburger menu - should open
2. Tap menu links - should navigate
3. Tap buttons - should be easy to hit
4. Swipe testimonials - should work
5. Tap pricing cards - should be responsive

**Expected Result:** ✅ All touch targets are 44px+ and easy to tap

---

## Device-Specific Tests

### iPhone SE (375px)
- [ ] Menu works
- [ ] Hero displays properly
- [ ] All text readable
- [ ] No horizontal scroll
- [ ] Images load correctly

### iPhone 12/13 (390px)
- [ ] Menu works
- [ ] Hero displays properly
- [ ] All sections visible
- [ ] Buttons easy to tap

### iPhone 14 Pro Max (430px)
- [ ] Layout looks good
- [ ] No wasted space
- [ ] Images scale properly

### iPad (768px)
- [ ] Tablet layout active
- [ ] 2-column grids work
- [ ] Navigation proper

### iPad Pro (1024px)
- [ ] Desktop-like layout
- [ ] All features visible
- [ ] Hover effects work

### Desktop (1920px+)
- [ ] Content not too wide
- [ ] Max-width container works
- [ ] Everything centered

---

## Orientation Tests

### Portrait Mode
- [ ] All sections stack properly
- [ ] Images fit screen width
- [ ] Text remains readable

### Landscape Mode (Mobile)
- [ ] Hero height adjusts
- [ ] Menu scrollable if needed
- [ ] Content doesn't overflow

---

## Browser-Specific Tests

### Chrome Mobile
- [ ] Smooth scrolling
- [ ] Animations work
- [ ] Menu functions

### Safari iOS
- [ ] Viewport height correct
- [ ] No zoom on input focus
- [ ] Safe areas respected

### Samsung Internet
- [ ] Layout correct
- [ ] Touch works
- [ ] Images load

### Firefox Mobile
- [ ] Responsive layout
- [ ] Menu works
- [ ] Animations smooth

---

## Performance Checks

### Mobile Performance
1. Open Chrome DevTools
2. Go to Lighthouse tab
3. Run mobile audit
4. Check scores:
   - Performance: Should be 80+
   - Accessibility: Should be 90+
   - Best Practices: Should be 90+
   - SEO: Should be 90+

### Network Throttling
1. Enable "Slow 3G" in DevTools
2. Reload page
3. Verify:
   - [ ] Page loads within 5 seconds
   - [ ] Images load progressively
   - [ ] Text visible immediately

---

## Common Issues & Fixes

### Issue: Horizontal scroll on mobile
**Fix:** Check for elements with fixed widths > 100vw

### Issue: Text too small on mobile
**Fix:** Verify font-size is at least 14px

### Issue: Buttons hard to tap
**Fix:** Ensure min-height and min-width of 44px

### Issue: Menu doesn't open
**Fix:** Check JavaScript console for errors

### Issue: Images don't scale
**Fix:** Verify max-width: 100% and height: auto

---

## Final Checklist

- [ ] All breakpoints tested
- [ ] Mobile menu works perfectly
- [ ] No horizontal scrolling
- [ ] All text readable without zoom
- [ ] Images scale properly
- [ ] Buttons easy to tap
- [ ] Forms work without zoom
- [ ] Animations smooth
- [ ] No console errors
- [ ] Lighthouse score 80+

---

**Status:** Ready for production! 🚀
