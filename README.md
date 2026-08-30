# Expense Tracker

A lightweight, fast expense tracking application for managing your daily spending.

## Features
- 📊 Real-time expense tracking
- 📈 Monthly and daily summaries
- 🏷️ Categorized expenses
- 💾 Local data storage (no cloud required)
- 🎯 Budget management
- 📱 Works on mobile and desktop

## Deploy to Web

### GitHub Pages (Free)
1. Create a GitHub account: https://github.com
2. Create a new repository named `expense-tracker`
3. Push your files to the repository
4. Go to Settings → Pages
5. Select `main` branch as source
6. Your site will be live at: `https://your-username.github.io/expense-tracker`

### Netlify (Free with Custom Domain)
1. Go to https://netlify.com and sign up
2. Drag and drop your project folder
3. Your site will be live instantly

## Create Android App

### Using Cordova (Recommended)

**Prerequisites:**
- Node.js: https://nodejs.org/
- Android SDK: https://developer.android.com/studio
- Java Development Kit (JDK)

**Installation Steps:**

```bash
# Install Cordova globally
npm install -g cordova

# Navigate to your project
cd "d:\OneDrive\Desktop\Expense Tracker"

# Create Cordova project
cordova create ExpenseTrackerApp com.expensetracker.app "Expense Tracker"

# Copy your files to www folder
cp index.html ExpenseTrackerApp/www/
cp script.js ExpenseTrackerApp/www/
cp style.css ExpenseTrackerApp/www/
cp manifest.json ExpenseTrackerApp/www/

# Add Android platform
cd ExpenseTrackerApp
cordova platform add android

# Build APK
cordova build android

# Your APK will be at:
# ExpenseTrackerApp/platforms/android/app/build/outputs/apk/debug/app-debug.apk
```

### Using Apache Cordova CLI - Complete Build

```bash
npm install -g cordova

cordova create ExpenseTrackerApp com.expensetracker.app "Expense Tracker"
cd ExpenseTrackerApp
cordova platform add android@latest
cordova build android --release
```

## File Structure
```
├── index.html          # Main HTML file
├── script.js           # JavaScript logic
├── style.css           # Styling
├── manifest.json       # PWA manifest
└── config.xml          # Cordova configuration
```

## Local Development
Simply open `index.html` in your browser to test locally.

## License
MIT

## Support
For issues and questions, create an issue in the GitHub repository.
