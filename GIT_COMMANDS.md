# Git Setup Commands

If Git is installed but not in PATH, add Git to your PATH or use the full path to `git.exe`.

## Quick Setup (if Git is in PATH)

Run these commands in PowerShell from the project directory:

```powershell
cd "c:\Users\Uma\Desktop\kodnest\greeting_app"

# Initialize repository
git init

# Add all files
git add .

# Commit with message
git commit -m "Initial commit: Modern greeting app with animations

- Add centered UI with label, input, and Greet button
- Implement greeting display functionality
- Add three celebration animations: confetti, party popper, glowing burst
- Ensure random single animation per click with proper cleanup
- Add E2E tests with Playwright
- Add build verification script
- Include modern styling and responsive design"

# Add remote repository
git remote add origin https://github.com/Uma-jane/Greeting-App.git

# Set main branch and push
git branch -M main
git push -u origin main
```

## Alternative: Run the Script

If Git is available, you can run:

```powershell
.\setup-git.ps1
```

## If Git is Not Installed

1. Download Git from: https://git-scm.com/download/win
2. Install Git (ensure "Add Git to PATH" is checked during installation)
3. Restart your terminal/PowerShell
4. Run the commands above or the script

## Troubleshooting

- **"git is not recognized"**: Git is not in PATH. Add Git's `cmd` folder to your system PATH or reinstall Git with PATH option enabled.
- **Authentication required**: GitHub may prompt for credentials. Use a Personal Access Token (PAT) instead of password, or set up SSH keys.
- **"remote origin already exists"**: Run `git remote remove origin` first, then add it again.
