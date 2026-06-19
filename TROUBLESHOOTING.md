# 🔧 Troubleshooting Guide

## ❌ Error: "GROQ_API_KEY is missing or empty"

This error means your Groq API key is not being loaded by the application.

### ✅ Solution Steps (Follow in Order):

#### 1. **Verify `.env` File Exists**
Check that you have a `.env` file in the root directory:
```
C:\Users\Abhishek\Dietplanner\.env
```

#### 2. **Verify `.env` File Content**
Open `.env` and make sure it looks like this (NO QUOTES):
```env
VITE_GROQ_API_KEY=your_actual_groq_api_key_here
```

**Common Mistakes:**
```env
❌ VITE_GROQ_API_KEY="gsk_..."  # NO quotes!
❌ VITE_GROQ_API_KEY = gsk_...  # NO spaces around =
❌ GROQ_API_KEY=gsk_...         # Missing VITE_ prefix!
```

#### 3. **RESTART the Development Server** ⚡
This is the most important step!

In your terminal:
1. Press `Ctrl + C` to stop the server
2. Run `npm run dev` again
3. Wait for it to fully start

**Why?** Vite only reads `.env` files when the server starts. Changes to `.env` don't take effect until you restart!

#### 4. **Hard Refresh Your Browser**
- Windows/Linux: `Ctrl + Shift + R`
- Mac: `Cmd + Shift + R`

#### 5. **Check Browser Console**
1. Open Developer Tools (F12)
2. Go to Console tab
3. Look for these messages:
   - ✓ "API Key loaded: Yes ✓"
   - ✗ "API Key loaded: No ✗" (means restart needed)

---

## 🐛 Other Common Issues

### Issue: "Tailwind CDN Warning"
```
cdn.tailwindcss.com should not be used in production
```

**Solution:** This is just a warning, not an error. Your app works fine!

To fix for production:
```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### Issue: "Network Error" or "Timeout"
**Possible Causes:**
- Internet connection issues
- Firewall blocking requests
- Groq API is down

**Solution:**
- Check your internet connection
- Try again in a few minutes
- Check Groq status: https://status.groq.com

### Issue: API Key Invalid
**Solution:**
1. Go to https://console.groq.com/keys
2. Verify your key is active
3. If expired, create a new one
4. Update `.env` file
5. Restart dev server

---

## 📋 Quick Checklist

Before asking for help, verify:

- [ ] `.env` file exists in root directory
- [ ] `.env` has `VITE_GROQ_API_KEY=your_key` (no quotes)
- [ ] Dev server was restarted after creating/editing `.env`
- [ ] Browser was hard refreshed
- [ ] Console shows "API Key loaded: Yes ✓"
- [ ] Internet connection is working
- [ ] API key is valid (check Groq Console)

---

## 🔍 Debug Mode

The app now includes debug logging. Check the browser console for:

```
API Key loaded: Yes ✓
API Key length: 56
```

If you see:
```
API Key loaded: No ✗
API Key length: 0
```

Then the `.env` file is not being read. **Restart the dev server!**

---

## 💡 Test Your Setup

1. Open browser console (F12)
2. Paste this code:
   ```javascript
   console.log('ENV Check:', import.meta.env.VITE_GROQ_API_KEY ? '✓ Loaded' : '✗ Missing');
   ```
3. If it says "Missing", restart the dev server

---

## 📞 Still Having Issues?

If none of the above works:

1. Stop the dev server
2. Delete `node_modules` folder
3. Delete `package-lock.json`
4. Run: `npm install`
5. Run: `npm run dev`
6. Refresh browser

---

## ✅ Success Indicators

You'll know it's working when:
- ✓ Console shows "API Key loaded: Yes ✓"
- ✓ Button says "Generating..." when clicked
- ✓ Diet plan appears after a few seconds
- ✓ No error messages in console

---

**Remember:** Any time you change the `.env` file, you MUST restart the dev server! 🔄
