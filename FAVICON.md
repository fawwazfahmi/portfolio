# How to Change the Website Icon (Favicon)

## Files to Replace

Replace these files in the `/public` directory with your new icon:

| File | Size | Purpose |
|------|------|---------|
| `favicon.ico` | 48x48 (multi-size) | Main browser tab icon |
| `favicon.png` | 512x512 | Fallback/high-res |
| `favicon-32x32.png` | 32x32 | Modern browsers |
| `favicon-16x16.png` | 16x16 | Small browser tabs |
| `apple-touch-icon.png` | 180x180 | iOS home screen |
| `android-chrome-192x192.png` | 192x192 | Android home screen |
| `android-chrome-512x512.png` | 512x512 | Android splash screen |

## Easy Method: Use a Generator

1. Go to [realfavicongenerator.net](https://realfavicongenerator.net/)
2. Upload your icon image (at least 512x512px, square)
3. Configure settings and generate
4. Download the favicon package
5. Extract and replace files in `/public`

## Manual Method

### Step 1: Prepare Your Source Image
- Use a square image (recommended: 512x512px or larger)
- PNG format with transparency works best
- Simple icons work better at small sizes

### Step 2: Generate Required Sizes

Using ImageMagick (install with `brew install imagemagick`):

```bash
cd public

# From a 512x512 source image called "icon.png"
convert icon.png -resize 16x16 favicon-16x16.png
convert icon.png -resize 32x32 favicon-32x32.png
convert icon.png -resize 180x180 apple-touch-icon.png
convert icon.png -resize 192x192 android-chrome-192x192.png
convert icon.png -resize 512x512 android-chrome-512x512.png

# Generate .ico (contains multiple sizes)
convert icon.png -define icon:auto-resize=48,32,16 favicon.ico
```

### Step 3: Update site.webmanifest (if needed)

The manifest file at `/public/site.webmanifest` references Android icons:

```json
{
  "icons": [
    {
      "src": "/android-chrome-192x192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/android-chrome-512x512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

## Where Icons Are Configured

The favicon links are defined in `src/routes/__root.tsx`:

```tsx
links: [
  { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
  { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
  { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
  { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
  { rel: 'manifest', href: '/site.webmanifest' },
]
```

## Clearing Browser Cache

After updating favicons, browsers may cache the old icon. To see changes:

1. **Hard refresh**: `Cmd + Shift + R` (Mac) or `Ctrl + Shift + R` (Windows)
2. **Clear cache**: Browser settings > Clear browsing data > Cached images
3. **Incognito mode**: Test in a private window to bypass cache
