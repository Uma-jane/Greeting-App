@echo off
echo Initializing Git repository...
git init

echo.
echo Adding all files...
git add .

echo.
echo Committing changes...
git commit -m "Initial commit: Modern greeting app with animations

- Add centered UI with label, input, and Greet button
- Implement greeting display functionality
- Add three celebration animations: confetti, party popper, glowing burst
- Ensure random single animation per click with proper cleanup
- Add E2E tests with Playwright
- Add build verification script
- Include modern styling and responsive design"

echo.
echo Adding remote repository...
git remote add origin https://github.com/Uma-jane/Greeting-App.git

echo.
echo Setting main branch...
git branch -M main

echo.
echo Pushing to GitHub...
git push -u origin main

echo.
echo Done! Your code has been pushed to GitHub.
pause
