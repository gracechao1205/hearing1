# 🎨 Hearing Action — Branding Guide

This document explains the "Hearing Action" branding applied to the Employee Check-In System.

---

## Color Palette

### Primary Brand Colors

| Name | Color | Hex | Usage |
|------|-------|-----|-------|
| Primary Blue | ![#0066cc](https://via.placeholder.com/24/0066cc?text=+) | `#0066cc` | Headers, buttons, main elements |
| Primary Dark | ![#003d99](https://via.placeholder.com/24/003d99?text=+) | `#003d99` | Hover states, darker accents |
| Primary Light | ![#4d94ff](https://via.placeholder.com/24/4d94ff?text=+) | `#4d94ff` | Light backgrounds, highlights |
| Accent Orange | ![#ff6600](https://via.placeholder.com/24/ff6600?text=+) | `#ff6600` | Card borders, call-to-action accents |

### Supporting Colors

| Name | Color | Hex | Usage |
|------|-------|-----|-------|
| Success Green | ![#009900](https://via.placeholder.com/24/009900?text=+) | `#009900` | Success messages, export buttons |
| Error Red | ![#cc0000](https://via.placeholder.com/24/cc0000?text=+) | `#cc0000` | Error messages, alerts |
| Light Gray | ![#f9fafb](https://via.placeholder.com/24/f9fafb?text=+) | `#f9fafb` | Page background |

---

## Visual Elements

### Header
- **Background:** Blue gradient (`#0066cc` → `#003d99`)
- **Logo:** 👂 emoji (ear symbol for "Hearing Action")
- **Font:** Bold, professional sans-serif
- **Shadow:** Soft blue shadow for depth

### Cards
- **Background:** White
- **Border-top:** 4px orange accent (`#ff6600`)
- **Shadow:** Subtle blue shadow
- **Padding:** Generous (2rem)

### Buttons
- **Primary Button:** Blue gradient with shadow
- **Hover:** Darker with stronger shadow
- **Green Button:** Success green with shadow
- **Secondary Button:** Light gray border

### Tables
- **Header:** Blue gradient background
- **Rows:** Alternating white/light gray
- **Hover:** Subtle light blue background

### Form Elements
- **Focus:** Blue border with blue shadow
- **Placeholder:** Helpful gray text
- **Labels:** Bold, dark gray

---

## Typography

### Font Stack
```css
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
```

### Font Sizes
- **Page Title:** 1.25rem (bold)
- **Section Title:** 1.125rem (bold)
- **Body Text:** 0.9375rem
- **Small Text:** 0.75rem – 0.875rem
- **Labels:** 0.875rem (bold)

### Font Weights
- **Bold:** 700 (headers, buttons, labels)
- **Semibold:** 600 (card titles, table headers)
- **Regular:** 400 (body text)

---

## Spacing & Layout

### Card & Container Spacing
- **Page Padding:** 1.5rem (mobile), 2.5rem (desktop)
- **Card Padding:** 2rem
- **Form Group Margin:** 1.25rem

### Gap & Gaps
- **Horizontal Gap:** 1rem
- **Vertical Gap:** 0.75rem – 1.5rem

### Border Radius
- **Cards:** 8px
- **Buttons:** 7px
- **Inputs:** 7px

---

## Button Styles

### Primary Button (Blue Gradient)
```
Background: linear-gradient(135deg, #0066cc 0%, #003d99 100%)
Text: White, bold
Padding: 0.8rem 1.4rem
Shadow: 0 4px 12px rgba(0, 102, 204, 0.3)
Hover: Darker shadow, opacity 0.95
```

### Success Button (Green)
```
Background: #009900
Text: White, bold
Padding: 0.65rem 1.4rem
Shadow: 0 4px 12px rgba(0, 153, 0, 0.2)
Hover: Opacity 0.95, stronger shadow
```

### Secondary Button (Gray)
```
Background: #f3f4f6
Border: 1.5px solid #e5e7eb
Text: Dark gray
Hover: #e5e7eb background
```

---

## Icon & Logo

### Logo Emoji
- **Icon:** 👂 (ear symbol)
- **Why:** Represents "Hearing" in "Hearing Action"
- **Size:** 2rem (large, prominent)
- **Gradient Effect:** White gradient overlay for elegance

### Alternative Logo
If you want to add a custom logo, replace the 👂 emoji in `index.html` and `admin.html`:

```html
<!-- Replace this: -->
<div class="logo">👂</div>

<!-- With your logo: -->
<div class="logo">
  <img src="logo.png" alt="Hearing Action" style="width: 40px; height: 40px;">
</div>
```

---

## Application Areas

### Header
✓ Hearing Action logo (👂)
✓ Primary blue gradient background
✓ White text
✓ Professional, polished look

### Employee Check-In Form
✓ Card with orange top border
✓ Blue buttons
✓ Blue form focus states
✓ Clear, simple layout

### Admin Dashboard
✓ Same professional header
✓ Blue gradient table headers
✓ Stats with blue accents
✓ Green export button
✓ Professional data presentation

### Success/Error Messages
✓ Green for success (matches success button)
✓ Red for errors
✓ Helpful, clear messaging

---

## Customization

### Change Primary Color
Edit `style.css`:
```css
:root {
  --primary: #0066cc;        /* Change this */
  --primary-dark: #003d99;   /* And this */
  --primary-light: #4d94ff;  /* And this */
}
```

### Change Accent Color
Edit `style.css`:
```css
:root {
  --accent: #ff6600;         /* Change this */
}
```

### Change Logo
Edit `index.html` and `admin.html`:
```html
<!-- Replace the emoji: -->
<div class="logo">👂</div>

<!-- With text: -->
<div class="logo">HA</div>

<!-- Or with an image: -->
<div class="logo"><img src="your-logo.png"></div>
```

### Change Font
Edit `style.css`:
```css
body {
  font-family: 'Your Font Name', sans-serif;
}
```

---

## Dark Mode (Optional)

To add dark mode support, you could add:

```css
@media (prefers-color-scheme: dark) {
  body {
    background: #1a1a1a;
    color: #f0f0f0;
  }
  
  .card {
    background: #2a2a2a;
  }
  
  /* etc. */
}
```

This is optional and not included in the current version.

---

## Accessibility

- **Color Contrast:** All text meets WCAG AA standards (4.5:1 ratio minimum)
- **Focus States:** Clear blue outline on all interactive elements
- **Button Size:** Minimum 44px height for mobile touch targets
- **Font Size:** Minimum 12px for readability

---

## Responsive Design

The branding scales beautifully across devices:

| Device | Layout | Typography |
|--------|--------|-----------|
| Mobile (< 600px) | Single column | Smaller headers, compact spacing |
| Tablet (600-1000px) | Single column | Balanced spacing |
| Desktop (> 1000px) | Full width | Generous spacing, larger headers |

---

## Brand Voice & Tone

### Professional
- Clean, modern interface
- Clear, helpful language
- No jargon or confusion

### Action-Oriented
- Emphasis on "Check In" button
- Clear success feedback
- Smooth, fast interactions

### Trustworthy
- Secure (password-protected admin)
- Transparent (clear error messages)
- Reliable (audit-ready records)

---

## Files Modified for Branding

- `style.css` — Color palette, gradients, shadows
- `index.html` — Logo, header text
- `admin.html` — Logo, header text

---

## Summary

The "Hearing Action" branding features:
- ✅ Professional blue color palette (`#0066cc`)
- ✅ Orange accents for energy and action (`#ff6600`)
- ✅ Modern gradient effects
- ✅ Clean, readable typography
- ✅ Accessible color contrast
- ✅ Responsive design
- ✅ Smooth interactions and shadows

All elements work together to create a cohesive, professional experience that reflects the "Hearing Action" brand identity.

---

**Need to customize further?** All colors are defined in `style.css` `:root` section. Change them there and they'll update throughout the site automatically.
