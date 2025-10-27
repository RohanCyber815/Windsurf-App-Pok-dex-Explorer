# 🚀 Deployment Guide - Pokédex Explorer

## Deploy to Netlify (Recommended)

### Method 1: Netlify CLI (Fastest)

1. **Install Netlify CLI** (if not already installed):
```bash
npm install -g netlify-cli
```

2. **Login to Netlify**:
```bash
netlify login
```

3. **Deploy**:
```bash
# From the project root
netlify deploy --prod
```

4. **Follow the prompts**:
   - Create & configure a new site? **Yes**
   - Team: Select your team
   - Site name: Enter a unique name (e.g., `my-pokedex-explorer`)
   - Publish directory: `dist`

5. **Done!** Your site will be live at `https://[your-site-name].netlify.app`

### Method 2: GitHub + Netlify (Continuous Deployment)

1. **Push to GitHub**:
```bash
git init
git add .
git commit -m "Initial commit: Pokédex Explorer"
git remote add origin [your-github-repo-url]
git push -u origin main
```

2. **Connect to Netlify**:
   - Go to [netlify.com](https://netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Choose GitHub and select your repository
   - Netlify will auto-detect settings from `netlify.toml`:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click "Deploy site"

3. **Automatic Deployments**:
   - Every push to `main` branch will trigger a new deployment
   - Preview deployments for pull requests

### Method 3: Drag & Drop (Simplest)

1. **Build the project**:
```bash
npm run build
```

2. **Go to Netlify**:
   - Visit [app.netlify.com/drop](https://app.netlify.com/drop)
   - Drag the `dist/` folder onto the page
   - Done! Your site is live

## Deploy to Vercel

1. **Install Vercel CLI**:
```bash
npm install -g vercel
```

2. **Deploy**:
```bash
vercel --prod
```

3. **Follow prompts** and your site will be live!

## Deploy to GitHub Pages

1. **Install gh-pages**:
```bash
npm install --save-dev gh-pages
```

2. **Add to package.json scripts**:
```json
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

3. **Update vite.config.js**:
```javascript
export default defineConfig({
  plugins: [react()],
  base: '/your-repo-name/',
})
```

4. **Deploy**:
```bash
npm run deploy
```

## Environment Variables

This project doesn't require any environment variables! 🎉

The PokéAPI is completely free and doesn't need an API key.

## Build Optimization

The production build is already optimized with:
- ✅ Code splitting
- ✅ Minification
- ✅ Tree shaking
- ✅ Asset optimization
- ✅ Gzip compression

## Custom Domain

### On Netlify:
1. Go to Site settings → Domain management
2. Add custom domain
3. Follow DNS configuration instructions

### On Vercel:
1. Go to Project settings → Domains
2. Add your domain
3. Configure DNS records

## Performance Tips

1. **Enable Caching**: Already configured in the app
2. **CDN**: Netlify/Vercel provide global CDN automatically
3. **Compression**: Enabled by default on both platforms
4. **HTTPS**: Automatic SSL certificates

## Troubleshooting

### Build Fails
- Ensure Node.js version is 16 or higher
- Run `npm install` to ensure all dependencies are installed
- Check for any console errors

### Blank Page After Deploy
- Check browser console for errors
- Verify the `base` path in `vite.config.js` matches your deployment path
- Ensure `netlify.toml` redirects are configured (already done)

### API Errors
- PokéAPI is free and doesn't require authentication
- Check if PokéAPI is down: https://pokeapi.co/
- The app has built-in caching to reduce API calls

## Monitoring

### Netlify Analytics
- Available in Netlify dashboard
- Shows page views, unique visitors, bandwidth

### Custom Analytics
Add to `index.html` before `</head>`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=YOUR-GA-ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'YOUR-GA-ID');
</script>
```

## Cost

**FREE** on all platforms! 🎉

- Netlify: 100GB bandwidth/month (free tier)
- Vercel: 100GB bandwidth/month (free tier)
- GitHub Pages: Unlimited for public repos

## Post-Deployment Checklist

- [ ] Site loads correctly
- [ ] All images display
- [ ] Search works
- [ ] Filters work
- [ ] Modal opens and closes
- [ ] Favorites persist
- [ ] Infinite scroll works
- [ ] Mobile responsive
- [ ] No console errors

## Support

If you encounter any issues:
1. Check the browser console for errors
2. Verify all dependencies are installed
3. Ensure you're using Node.js 16+
4. Try clearing cache and rebuilding

---

**Your Pokédex Explorer is ready to share with the world! 🌍✨**
