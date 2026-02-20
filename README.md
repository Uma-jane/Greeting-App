# Greeting App

A modern greeting web application with a centered UI and three celebration animations (confetti, party popper, glowing burst). Each time you click **Greet**, one random animation runs; animations clear before the next one.

## Project structure

```
greeting_app/
├── index.html           # Entry HTML
├── package.json
├── vite.config.js
├── playwright.config.js
├── src/
│   ├── main.js         # App bootstrap
│   ├── greeting.js     # Input, button, greeting display logic
│   ├── animations.js   # Confetti, party popper, glowing burst
│   └── styles.css      # Layout and animation styles
├── tests/
│   └── greeting.spec.js # E2E tests (Playwright)
├── scripts/
│   └── verify-built-app.js # Build verification (no browser)
└── dist/               # Production build (after npm run build)
```

## Commands to run

### 1. Install dependencies

```bash
npm install
```

### 2. Build the app

```bash
npm run build
```

### 3. Verify the built app (no browser required)

```bash
npm run verify
```

### 4. Run the app locally

**Development (with hot reload):**

```bash
npm run dev
```

Then open **http://localhost:5173** in your browser.

**Preview production build:**

```bash
npm run preview
```

Then open **http://localhost:4173**.

### 5. Run E2E tests (Playwright)

Install browsers once (if not already installed):

```bash
npx playwright install chromium
```

Run tests (starts dev server automatically):

```bash
npm run test
```

Run tests in headed mode (see the browser):

```bash
npm run test:headed
```

## Git Setup & Push to GitHub

To initialize Git and push to the repository:

**Option 1: Run the batch script**
```bash
setup-git.bat
```

**Option 2: Run PowerShell script**
```powershell
.\setup-git.ps1
```

**Option 3: Manual commands**
```bash
git init
git add .
git commit -m "Initial commit: Modern greeting app with animations

- Add centered UI with label, input, and Greet button
- Implement greeting display functionality
- Add three celebration animations: confetti, party popper, glowing burst
- Ensure random single animation per click with proper cleanup
- Add E2E tests with Playwright
- Add build verification script
- Include modern styling and responsive design"

git remote add origin https://github.com/Uma-jane/Greeting-App.git
git branch -M main
git push -u origin main
```

**Note:** If Git is not installed, download it from [git-scm.com](https://git-scm.com/download/win) and ensure "Add Git to PATH" is checked during installation.

## Features

- **Label:** "Enter Your Name"
- **Input:** Placeholder "Type your name here"
- **Button:** "Greet"
- **On click:** Displays "Hello, &lt;name&gt;" (or "Hello, there!" if empty) below the button
- **Animations:** One of confetti, party popper, or glowing burst at random per click; no overlap; container clears before the next run
- **UI:** Centered, modern card layout with dark theme
