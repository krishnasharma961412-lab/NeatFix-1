# NeatFix Website — Deployment Guide

## STEP 1: Upload to GitHub

1. Go to [github.com](https://github.com) → Click **"New Repository"**
2. Name it anything (e.g., `neatfix-website`)
3. Keep it **Public** (required for free GitHub Pages)
4. Click **"Create Repository"**
5. On the next screen, click **"uploading an existing file"**
6. **Select ALL files** from your `Client 1` folder **EXCEPT** the `trash` folder
7. Click **"Commit changes"**

---

## STEP 2: Enable GitHub Pages

1. In your repo, go to **Settings** → **Pages** (left sidebar)
2. Under "Source", select **Deploy from a branch**
3. Choose **main** branch → **/ (root)** folder
4. Click **Save**
5. Wait 1-2 minutes → Your site is live at: `https://yourusername.github.io/neatfix-website/`

---

## STEP 3: Connect Your Custom Domain

### A. Buy a domain from GoDaddy/Hostinger/Namecheap

### B. Update the CNAME file
Open the `CNAME` file in your repo and replace `yourdomain.in` with your actual domain (e.g., `neatfix.in`)

### C. Add DNS Records (in GoDaddy/Hostinger dashboard)

Go to your domain's **DNS Settings** and add these records:

| Type  | Name | Value                  |
|-------|------|------------------------|
| A     | @    | 185.199.108.153        |
| A     | @    | 185.199.109.153        |
| A     | @    | 185.199.110.153        |
| A     | @    | 185.199.111.153        |
| CNAME | www  | yourusername.github.io |

### D. Verify in GitHub
1. Go to repo **Settings** → **Pages**
2. Under "Custom domain", type your domain (e.g., `neatfix.in`)
3. Click **Save**
4. Check **"Enforce HTTPS"** (free SSL)
5. Wait 10-30 minutes for DNS to propagate

---

## STEP 4: How to Add a Blog Post (Future)

1. Open `blog.html` in GitHub (click the file → pencil icon to edit)
2. Find the comment `<!-- ADD YOUR BLOG CARDS HERE -->`
3. Paste this template **ABOVE** that comment:

```html
<article class="box-shadow-soft" style="background: #fff; border-radius: 16px; overflow: hidden; transition: transform 0.25s ease, box-shadow 0.25s ease; cursor: pointer;" onmouseover="this.style.transform='translateY(-4px)'; this.style.boxShadow='0 12px 32px rgba(47,111,237,0.12)'" onmouseout="this.style.transform=''; this.style.boxShadow=''">
    <div style="height: 180px; background: linear-gradient(135deg, #dbeafe 0%, #eff6ff 100%); display: flex; align-items: center; justify-content: center;">
        <i class="fa-solid fa-snowflake" style="font-size: 3.5rem; color: #3b82f6; opacity: 0.6;"></i>
    </div>
    <div style="padding: 1.5rem;">
        <span style="font-size: 0.75rem; font-weight: 600; color: #3b82f6; text-transform: uppercase; letter-spacing: 0.5px;">CATEGORY HERE</span>
        <h3 style="font-weight: 700; color: #111; margin: 0.5rem 0 0.75rem; font-size: 1.15rem; line-height: 1.4;">YOUR BLOG TITLE HERE</h3>
        <p style="color: #6b7280; font-size: 0.9rem; line-height: 1.55; margin: 0;">Short description of your blog post goes here...</p>
        <div style="margin-top: 1.25rem; display: flex; align-items: center; justify-content: space-between;">
            <span style="font-size: 0.78rem; color: #9ca3af;">March 5, 2026</span>
            <span style="font-size: 0.78rem; font-weight: 600; color: #3b82f6;">Read More →</span>
        </div>
    </div>
</article>
```

4. Change the CATEGORY, TITLE, description, and date
5. To change the card icon, replace `fa-snowflake` with any [Font Awesome icon](https://fontawesome.com/icons)
6. To change the card color, replace `#3b82f6` (blue) with: `#f59e0b` (yellow), `#10b981` (green), `#ef4444` (red), `#8b5cf6` (purple)
7. Once you add at least one card, hide the "Coming Soon" message by changing `style="text-align: center;` to `style="display: none; text-align: center;` in the `blog-empty-state` div
8. Click **"Commit changes"** → The blog post goes live instantly!

---

## Files You Should Upload to GitHub

Upload everything in `Client 1` **EXCEPT** the `trash` folder:

```
✅ index.html
✅ blog.html
✅ styles.css
✅ script.js
✅ CNAME
✅ Logo.jpg
✅ All .png, .jpg, .svg files (logos, faces, icons, hero images)
❌ trash/ folder (delete this or don't upload it)
❌ DEPLOYMENT_GUIDE.md (this is for your reference only)
```
