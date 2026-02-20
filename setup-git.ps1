# Git setup script for Greeting App
# Run this script after ensuring Git is installed and in your PATH

Write-Host "Initializing Git repository..." -ForegroundColor Green
git init

Write-Host "`nAdding all files..." -ForegroundColor Green
git add .

Write-Host "`nCommitting changes..." -ForegroundColor Green
git commit -m "Initial commit: Modern greeting app with animations

- Add centered UI with label, input, and Greet button
- Implement greeting display functionality
- Add three celebration animations: confetti, party popper, glowing burst
- Ensure random single animation per click with proper cleanup
- Add E2E tests with Playwright
- Add build verification script
- Include modern styling and responsive design"

Write-Host "`nAdding remote repository..." -ForegroundColor Green
git remote add origin https://github.com/Uma-jane/Greeting-App.git

Write-Host "`nPushing to GitHub..." -ForegroundColor Green
git branch -M main
git push -u origin main

Write-Host "`nDone! Your code has been pushed to GitHub." -ForegroundColor Green
