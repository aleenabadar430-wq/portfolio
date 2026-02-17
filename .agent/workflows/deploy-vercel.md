---
description: Deploy the portfolio to Vercel (Recommended)
---
# Deploy using Vercel CLI

1. **Install Vercel CLI**
   If you haven't installed the Vercel CLI yet, run:
   // turbo
   npm install -g vercel

2. **Login to Vercel**
   vercel login
   *(Follow the instructions in the browser to log in with your GitHub, GitLab, or Email)*

3. **Deploy Project**
   Run the deploy command:
   vercel
   *(When asked questions, just press Enter to accept all default settings)*
   - Set up and deploy? [Y]
   - Which scope? [Select your account]
   - Link to existing project? [N]
   - Project name? [portfolio]
   - In which directory? [./]
   - Want to modify settings? [N]

4. **Deploy to Production**
   Once you are happy with the preview, deploy to production:
   vercel --prod
