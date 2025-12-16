# Simple & Glorious Bridal Services Website

A modern, elegant, and mobile-responsive wedding services website built with HTML, CSS, and vanilla JavaScript.

## 🌟 Features

- **Fully Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI/UX** - Elegant design with soft romantic colors (ivory, blush pink, gold)
- **Smooth Scrolling Navigation** - Sticky navbar with active link highlighting
- **Interactive Components**:
  - Accordion sections for Terms & Conditions
  - Contact form with validation
  - Mobile hamburger menu
  - Back-to-top button
  - Hover effects on cards
- **SEO Optimized** - Semantic HTML and proper meta tags
- **Performance Optimized** - Throttled/debounced scroll events
- **Accessible** - Keyboard navigation support, ARIA labels

## 📁 File Structure

```
website/
│
├── index.html          # Main HTML file with all sections
├── style.css           # Complete CSS styling with responsive design
├── script.js           # JavaScript for interactivity
├── README.md           # This file
│
└── images/            # Folder for images
    └── (Add your images here)
```

## 🎨 Design Theme

- **Colors**: 
  - Primary: #d4a574 (Gold)
  - Accent: #e8b4b8 (Blush Pink)
  - Secondary: #f5e6d3 (Ivory)
  - Text: #2c2c2c (Dark Gray)

- **Fonts**:
  - Headings: Georgia, Times New Roman (Serif)
  - Body: Segoe UI, Helvetica Neue (Sans-serif)

## 📄 Website Sections

1. **Home** - Hero section with call-to-action buttons
2. **About Us** - Company story, mission, vision, and values
3. **How It All Began** - Storytelling section with timeline
4. **Services** - 12 service cards with hover effects
5. **Why Choose Us** - 5 key differentiators
6. **Wedding Budget Plan** - 20,000 GHC sample package table
7. **Terms & Conditions** - Accordion-style expandable sections
8. **Privacy Policy** - Clear, structured privacy information
9. **Contact** - Contact form with validation + contact cards
10. **Footer** - Quick links, social media, copyright

## 🚀 Getting Started

1. **Open the website**:
   - Simply open `index.html` in your web browser
   - Or use a local server (recommended):
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js (http-server)
     npx http-server
     
     # Using VS Code Live Server extension
     Right-click on index.html → "Open with Live Server"
     ```

2. **Add Your Images**:
   - Place wedding-related images in the `images/` folder
   - Update the hero background in `style.css` (line ~238)
   - Add gallery images if desired

3. **Customize Content**:
   - Update contact information in [index.html](index.html#L1118-L1158)
   - Modify budget plan prices as needed
   - Add your company logo

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 992px
- **Mobile**: 480px - 768px
- **Small Mobile**: Below 480px

## ⚙️ JavaScript Features

- Sticky navigation on scroll
- Mobile menu toggle with animation
- Smooth scrolling to sections
- Active nav link highlighting
- Accordion functionality for T&C
- Form validation (email, phone, message)
- Back-to-top button with smooth scroll
- Intersection Observer for scroll animations
- Debounced/throttled scroll events

## 🎯 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 Customization Guide

### Change Colors

Edit CSS variables in `style.css` (lines 10-15):

```css
:root {
    --primary-color: #d4a574;
    --accent-color: #e8b4b8;
    --secondary-color: #f5e6d3;
    /* ... */
}
```

### Update Contact Form

The form currently logs to console. To connect to a backend:

1. Update form submission handler in `script.js` (line ~242)
2. Send data to your server endpoint:

```javascript
// Example with Fetch API
fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, phone, message })
})
```

### Add More Services

In `index.html`, copy a service card template (lines ~270-280) and modify:

```html
<div class="service-card">
    <div class="service-icon">
        <!-- Add SVG icon -->
    </div>
    <h3>Your Service Name</h3>
    <p>Your service description</p>
</div>
```

## 🔧 Performance Tips

1. **Optimize Images**: 
   - Use WebP format for better compression
   - Compress images (TinyPNG, Squoosh)
   - Add lazy loading: `<img loading="lazy">`

2. **Minify Files** (for production):
   ```bash
   # CSS
   npm install -g clean-css-cli
   cleancss -o style.min.css style.css
   
   # JavaScript
   npm install -g terser
   terser script.js -o script.min.js
   ```

3. **Enable Caching**: Add cache headers on your server

## 📧 Contact Form Setup

### Option 1: Formspree (Free)
```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
    <!-- Keep existing fields -->
</form>
```

### Option 2: Netlify Forms
Add `data-netlify="true"` to form tag:
```html
<form data-netlify="true" id="contactForm">
```

### Option 3: Custom Backend
Use the existing JavaScript validation and send to your API endpoint.

## 🎨 Adding Your Logo

Replace text logo in `index.html` (line ~18):
```html
<div class="logo">
    <img src="images/logo.png" alt="Simple & Glorious Bridal Services" height="50">
</div>
```

## 🌐 Deployment Options

### 1. Netlify (Recommended)
- Drag and drop the `website` folder to [Netlify](https://app.netlify.com)
- Free SSL, custom domain, forms included

### 2. GitHub Pages
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin YOUR_REPO_URL
git push -u origin main
```
Enable GitHub Pages in repository settings.

### 3. Vercel
- Install Vercel CLI: `npm i -g vercel`
- Run: `vercel` in the website folder

### 4. Traditional Web Hosting
- Upload files via FTP to your hosting provider
- Ensure `index.html` is in the root directory

## 📊 Analytics

To add Google Analytics, insert before `</head>` in `index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## 🔒 Security Notes

- Form submissions should be processed server-side
- Sanitize all user inputs before storage
- Use HTTPS in production
- Implement CAPTCHA for spam protection
- Add CSP (Content Security Policy) headers

## 🐛 Troubleshooting

**Mobile menu not working?**
- Check JavaScript console for errors
- Ensure script.js is loading correctly

**Smooth scrolling not working?**
- Clear browser cache
- Check if `scroll-behavior: smooth` is supported

**Form not submitting?**
- Check browser console for validation errors
- Ensure all required fields are filled

## 📚 Resources

- [MDN Web Docs](https://developer.mozilla.org/)
- [Can I Use](https://caniuse.com/) - Browser compatibility
- [Google Fonts](https://fonts.google.com/) - Web fonts
- [Font Awesome](https://fontawesome.com/) - Icons
- [Unsplash](https://unsplash.com/) - Free wedding images

## 👨‍💻 Development

Created by **Tech Dream Africa** for **Simple & Glorious Bridal Services**

## 📄 License

Copyright © 2025 Simple & Glorious Bridal Services. All rights reserved.

---

**Need help?** Contact Tech Dream Africa for support and customization services.

**Made with ❤️ for couples beginning their journey together**
