# 🚀 Vercel Deployment Guide

## ⚠️ Environment Variables on Vercel

Your local `.env` file is **NOT** deployed to Vercel (it's in `.gitignore`). You need to add environment variables in the Vercel dashboard.

---

## 🔧 **Setup Steps:**

### **Step 1: Go to Vercel Dashboard**
1. Visit [vercel.com](https://vercel.com)
2. Log in to your account
3. Select your **DIETPLANNER** project

### **Step 2: Navigate to Settings**
1. Click on the **"Settings"** tab at the top
2. Click on **"Environment Variables"** in the left sidebar

### **Step 3: Add Your API Key**
1. Click **"Add New"** or **"Add Environment Variable"**
2. Fill in:
   - **Name**: `VITE_GROQ_API_KEY`
   - **Value**: `your_actual_groq_api_key_here`
   - **Environments**: Check ALL three:
     - ✓ Production
     - ✓ Preview
     - ✓ Development
3. Click **"Save"**

### **Step 4: Redeploy Your Application**
After adding the environment variable, you need to trigger a new deployment:

**Option A: From Vercel Dashboard**
1. Go to the **"Deployments"** tab
2. Click the **three dots (...)** on the latest deployment
3. Click **"Redeploy"**
4. Confirm the redeployment

**Option B: Push a New Commit**
1. Make any small change (like a comment in code)
2. Commit and push to GitHub
3. Vercel will automatically redeploy

**Option C: From Git (Easiest)**
```bash
# Make a small change to trigger deployment
git commit --allow-empty -m "Trigger Vercel redeployment"
git push origin main
```

---

## 📸 **Visual Guide:**

### Vercel Dashboard > Settings > Environment Variables

```
┌─────────────────────────────────────────────┐
│  Environment Variables                       │
├─────────────────────────────────────────────┤
│                                              │
│  NAME                   VALUE                │
│  ─────────────────────  ──────────────────   │
│  VITE_GROQ_API_KEY      gsk_••••••••••       │
│                                              │
│  Environments: ☑ Production                 │
│                ☑ Preview                     │
│                ☑ Development                 │
│                                              │
│  [Save]  [Cancel]                           │
└─────────────────────────────────────────────┘
```

---

## ✅ **Verification:**

After redeployment:

1. **Visit your Vercel URL**
2. **Open Browser Console** (F12)
3. **Click "Start Your Plan"**
4. **Check for errors**
   - Should see: "API Key loaded: Yes ✓"
   - Should NOT see: "GROQ_API_KEY is missing"

---

## 🔒 **Security Note:**

⚠️ **IMPORTANT:** Your API key was exposed in this chat. After setting it up on Vercel:

1. Go to [Groq Console](https://console.groq.com/keys)
2. **Delete** the current API key
3. **Create** a new API key
4. **Update** both:
   - Your local `.env` file
   - Vercel environment variables
5. **Redeploy** on Vercel

---

## 🐛 **Common Issues:**

### Issue: "Environment variable not found"
**Solution:** Make sure you saved the variable and redeployed

### Issue: "Still getting API key error"
**Solution:** 
- Check the variable name is exactly: `VITE_GROQ_API_KEY`
- No typos, no extra spaces
- Must have `VITE_` prefix for Vite to read it

### Issue: "Old code still running"
**Solution:** Clear Vercel cache and redeploy:
1. Vercel Dashboard > Deployments
2. Latest deployment > Three dots > Redeploy
3. Check "Clear cache and redeploy"

---

## 📋 **Quick Commands:**

### Check Current Deployment:
```bash
# Install Vercel CLI (if not installed)
npm i -g vercel

# Check deployment status
vercel ls

# View environment variables
vercel env ls
```

### Add Environment Variable via CLI:
```bash
vercel env add VITE_GROQ_API_KEY
# Then paste your API key when prompted
# Select: Production, Preview, Development
```

### Redeploy:
```bash
vercel --prod
```

---

## 🎯 **Complete Checklist:**

- [ ] Logged into Vercel dashboard
- [ ] Opened DIETPLANNER project
- [ ] Went to Settings > Environment Variables
- [ ] Added `VITE_GROQ_API_KEY` with value
- [ ] Checked all three environments (Production, Preview, Development)
- [ ] Saved the environment variable
- [ ] Triggered a redeployment
- [ ] Waited for deployment to complete (check Deployments tab)
- [ ] Visited the live URL
- [ ] Tested diet generation
- [ ] Verified in browser console

---

## 🚀 **After Setup:**

Your app will be live at:
```
https://your-project.vercel.app
```

The diet generation should work on:
- Production (your-project.vercel.app)
- Preview branches (automatically deployed)
- Local development (localhost:5173)

---

## 💡 **Pro Tips:**

1. **Use Vercel CLI** for faster deployments:
   ```bash
   npm i -g vercel
   vercel
   ```

2. **Add to multiple environments** to ensure it works everywhere

3. **Check deployment logs** if something fails:
   - Vercel Dashboard > Deployments > Click deployment > View Function Logs

4. **Preview deployments** get environment variables too, so test on preview URLs before merging to main

---

## 📞 **Need Help?**

If you're still having issues:
1. Check Vercel deployment logs
2. Verify environment variable is saved
3. Try redeploying with cache cleared
4. Check browser console for specific errors

---

<div align="center">

## 🎉 Once set up, your NutriVital app will work perfectly on Vercel!

</div>
