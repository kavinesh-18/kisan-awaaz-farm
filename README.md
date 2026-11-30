# Kisan Awaaz

**Kisan Awaaz — Voice-First Assistant for Farmers** is a responsive, frontend-only prototype that demonstrates how farmers could access general agricultural information in English or Tamil.

## Features

- Responsive dashboard for desktop and mobile.
- English and Tamil interface.
- Voice questions with browser speech recognition when supported.
- Text question alternative and spoken answers when browser speech synthesis is available.
- Prepared demo answers for common farming questions.
- General crop-care tips for rice/paddy, tomato, millet, groundnut, and banana.
- Crop and soil selectors with general irrigation, sunlight, and care pointers.
- Crop concern form with general next-step suggestions.
- Local crop photo preview. Images are not uploaded or analysed.
- Weather dashboard with clearly labelled demonstration values.

## Open the prototype in VS Code

1. Open the `kisan-awaaz-farm` folder in VS Code.
2. Install the **Live Server** extension if needed.
3. In VS Code Explorer, right-click `index.html` and select **Open with Live Server**. You can also select **Go Live** in the status bar.
4. The prototype will open in your browser.

The project uses plain HTML, CSS, and JavaScript. No package installation or build step is required.

## Save the project to GitHub

1. Create a new, empty repository on GitHub. Give it a unique name, such as `kisan-awaaz-farm-assistant`.
2. Open the integrated terminal in VS Code and make sure it is in the `kisan-awaaz-farm` folder.
3. Run these commands:

   ```powershell
   git init
   git add index.html styles.css app.js README.md
   git commit -m "Add Kisan Awaaz prototype"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
   git push -u origin main
