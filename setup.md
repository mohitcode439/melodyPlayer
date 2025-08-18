# 🚀 Quick Setup Guide for Evaluators

## ⚠️ Important Note
This project uses React 19 and some packages may show peer dependency warnings. This is normal and the project will work correctly.

## 📋 Prerequisites
- Node.js 18.17+ (check with `node --version`)
- npm (comes with Node.js)

## 🎯 Quick Start (3 steps)

### 1. Install Dependencies
```bash
npm install
```
*Note: You may see some peer dependency warnings - this is expected and safe to ignore.*

### 2. Start Development Server
```bash
npm run dev
```

### 3. Open Browser
Navigate to [http://localhost:3000](http://localhost:3000)

## 🔧 If You Encounter Issues

### Option 1: Use Legacy Peer Dependencies (Recommended)
```bash
npm install --legacy-peer-deps
```

### Option 2: Clear Cache and Reinstall
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Option 3: Check Node Version
```bash
node --version
# Should be 18.17.0 or higher
```

## ✅ Verification
After setup, you should see:
- A beautiful music player interface
- Light/dark theme toggle
- Responsive design on different screen sizes
- No console errors in browser dev tools

## 📱 Test Responsiveness
- Resize browser window
- Use browser dev tools device simulation
- Test on mobile/tablet if available

---
**The project is designed to work out-of-the-box! 🎵**
