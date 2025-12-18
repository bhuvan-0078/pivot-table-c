# GitHub Upload Instructions

This guide will help you upload your customized react-pivottable package to GitHub.

## Prerequisites

1. A GitHub account
2. Git installed on your system
3. GitHub CLI or access to create a repository on GitHub.com

## Step-by-Step Instructions

### 1. Create a GitHub Repository

**Option A: Using GitHub Website**
1. Go to https://github.com/new
2. Repository name: `react-pivottable-react17` (or your preferred name)
3. Description: "React PivotTable customized for React 17 with layout options"
4. Choose Public or Private
5. **DO NOT** initialize with README, .gitignore, or license (we already have these)
6. Click "Create repository"

**Option B: Using GitHub CLI**
```bash
gh repo create react-pivottable-react17 --public --description "React PivotTable customized for React 17 with layout options"
```

### 2. Initialize Git (if not already done)

```bash
git init
```

### 3. Add All Files

```bash
git add .
```

### 4. Create Initial Commit

```bash
git commit -m "Initial commit: React 17 compatible react-pivottable with layout customization"
```

### 5. Add Remote Repository

Replace `YOUR_USERNAME` with your GitHub username:

```bash
git remote add origin https://github.com/YOUR_USERNAME/react-pivottable-react17.git
```

Or if you prefer SSH:

```bash
git remote add origin git@github.com:YOUR_USERNAME/react-pivottable-react17.git
```

### 6. Push to GitHub

```bash
git branch -M main
git push -u origin main
```

## What's Included

This repository includes:
- ✅ React 17.0.2 compatibility fixes
- ✅ New layout customization feature (left/right layouts)
- ✅ Updated documentation in README.md
- ✅ Working example in `examples/` folder
- ✅ All source code in `src/` folder
- ✅ Webpack configuration for development

## After Upload

### Optional: Add Topics/Tags

On your GitHub repository page, click the gear icon next to "About" and add topics:
- `react`
- `react17`
- `pivottable`
- `data-visualization`
- `plotly`
- `drag-and-drop`

### Optional: Create a Release

1. Go to your repository on GitHub
2. Click "Releases" → "Create a new release"
3. Tag version: `v0.11.0-react17`
4. Release title: `React 17 Compatible Version with Layout Options`
5. Description:
   ```
   ## What's New
   - ✅ React 17.0.2 compatibility
   - ✅ New layout options (left/right)
   - ✅ Fixed deprecated lifecycle methods
   - ✅ Improved drag and drop functionality
   ```
6. Click "Publish release"

## Installation from GitHub

Users can install directly from GitHub:

```bash
npm install YOUR_USERNAME/react-pivottable-react17
```

Or if you publish to npm:

```bash
npm install react-pivottable-react17
```

## License

This package maintains the MIT license from the original react-pivottable.

