# Vercel Deployment Guide

This project is ready to be deployed on Vercel with zero configuration.

## Quick Deploy

1. **Push to a Git repository** (GitHub, GitLab, or Bitbucket)

   ```bash
   git add .
   git commit -m "Initial commit"
   git push
   ```

2. **Import to Vercel**

   - Go to [vercel.com/new](https://vercel.com/new)
   - Select your repository
   - Click "Deploy"

That's it! Vercel will automatically detect the project settings and deploy.

## Build Settings (Auto-detected)

- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

## Environment Variables

This project doesn't require any environment variables for basic deployment. The base URL is automatically detected from `window.location.origin` at runtime.

## Custom Domain (Optional)

After deployment, you can add a custom domain in the Vercel dashboard:

1. Go to your project settings
2. Navigate to "Domains"
3. Add your custom domain

## Local Development

```bash
npm install
npm run dev
```

Visit [http://localhost:5173](http://localhost:5173)

## Production Build (Local Testing)

```bash
npm run build
npm run preview
```

## Troubleshooting

### Build Failures

If you encounter build failures:

1. Ensure all dependencies are installed: `npm install`
2. Test the build locally: `npm run build`
3. Check the Vercel build logs for specific errors

### SPA Routing

The included `vercel.json` handles single-page app routing automatically. All routes will be served with `index.html`.

## Support

For more information about deploying to Vercel, visit:

- [Vercel Documentation](https://vercel.com/docs)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
