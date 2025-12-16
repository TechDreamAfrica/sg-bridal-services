# Image Assets for Simple & Glorious Bridal Services

## 📸 Recommended Images to Add

Place your images in this folder to complete the website design.

### 1. Hero Background Image
- **Filename**: `hero-background.jpg`
- **Size**: 1920x1080px or larger
- **Subject**: Elegant wedding scene, couple, or romantic setting
- **Usage**: Background for the hero section
- **Update in**: `style.css` (line ~238)

### 2. Logo (Optional)
- **Filename**: `logo.png`
- **Size**: 200x80px (or proportional)
- **Format**: PNG with transparent background
- **Usage**: Navigation bar logo
- **Update in**: `index.html` (line ~18)

### 3. About Section Images (Optional)
- **Filenames**: `about-1.jpg`, `about-2.jpg`, `about-3.jpg`
- **Size**: 800x600px
- **Subject**: Wedding planning, counseling, happy couples
- **Usage**: About section background or cards

### 4. Gallery Images (Optional Enhancement)
If you want to add a gallery section:
- **Filenames**: `gallery-1.jpg` through `gallery-12.jpg`
- **Size**: 800x600px (landscape) or 600x800px (portrait)
- **Subject**: Previous weddings, decorations, ceremonies
- **Format**: JPG or WebP for better performance

### 5. Testimonial Images (Optional)
- **Filenames**: `client-1.jpg`, `client-2.jpg`, `client-3.jpg`
- **Size**: 200x200px (square)
- **Subject**: Client couple photos
- **Usage**: Testimonials section

### 6. Favicon
- **Filename**: `favicon.ico` or `favicon.png`
- **Size**: 32x32px or 64x64px
- **Usage**: Browser tab icon
- **Add to HTML**: 
  ```html
  <link rel="icon" type="image/png" href="images/favicon.png">
  ```

## 🎨 Image Guidelines

### Quality
- Use high-resolution images (at least 1920px wide for hero)
- Maintain good lighting and professional appearance
- Ensure images align with brand colors (ivory, blush pink, gold)

### Optimization
Before adding images to the website:

1. **Compress Images**: Use tools like:
   - [TinyPNG](https://tinypng.com/)
   - [Squoosh](https://squoosh.app/)
   - [ImageOptim](https://imageoptim.com/) (Mac)

2. **Convert to WebP** (optional, for better performance):
   ```bash
   # Using cwebp tool
   cwebp -q 80 image.jpg -o image.webp
   ```

3. **Recommended File Sizes**:
   - Hero background: < 500KB
   - Gallery images: < 200KB each
   - Logo/Icons: < 50KB

### Aspect Ratios
- **Hero**: 16:9 (landscape)
- **Gallery**: 4:3 (landscape) or 3:4 (portrait)
- **Portraits**: 1:1 (square)
- **Logo**: Flexible (typically 2.5:1 horizontal)

## 📝 How to Add Images

### 1. Hero Background
In `style.css`, find line ~238 and update:

```css
.hero {
    background-image: 
        linear-gradient(rgba(212, 165, 116, 0.85), rgba(232, 180, 184, 0.85)),
        url('../images/hero-background.jpg');
    background-size: cover;
    background-position: center;
}
```

### 2. Logo
In `index.html`, replace lines ~18-21:

```html
<div class="logo">
    <img src="images/logo.png" alt="Simple & Glorious Bridal Services">
</div>
```

### 3. Adding a Gallery Section (Optional)
Add this HTML after the Budget section:

```html
<section class="gallery" id="gallery">
    <div class="container">
        <div class="section-header">
            <h2 class="section-title">Our Work</h2>
            <div class="title-underline"></div>
        </div>
        <div class="gallery-grid">
            <div class="gallery-item">
                <img src="images/gallery-1.jpg" alt="Wedding 1" loading="lazy">
            </div>
            <!-- Repeat for more images -->
        </div>
    </div>
</section>
```

## 🖼️ Free Image Resources

If you need placeholder images:

1. **Unsplash** - https://unsplash.com/s/photos/wedding
2. **Pexels** - https://www.pexels.com/search/wedding/
3. **Pixabay** - https://pixabay.com/images/search/wedding/
4. **Burst by Shopify** - https://burst.shopify.com/weddings

## 🎯 Copyright Notice

- Ensure you have the rights to use all images
- Credit photographers if required
- Obtain client permission for wedding photos
- Use licensed or royalty-free images

## 📱 Responsive Images

For better mobile performance, consider using responsive images:

```html
<picture>
    <source srcset="images/hero-mobile.jpg" media="(max-width: 768px)">
    <source srcset="images/hero-tablet.jpg" media="(max-width: 1024px)">
    <img src="images/hero-desktop.jpg" alt="Hero background">
</picture>
```

## 🔧 Image Formats

- **JPG**: Best for photographs with many colors
- **PNG**: Best for logos, graphics with transparency
- **WebP**: Best overall quality/size ratio (modern browsers)
- **SVG**: Best for icons and simple graphics (scalable)

---

**Note**: The website is fully functional without images. The current design uses gradients and SVG icons for a complete look. Images will enhance the visual appeal but are optional.
