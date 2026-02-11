# EcoTrade Lab

EcoTrade Lab is a beginner-friendly web app that teaches core economics concepts and lets users simulate policy trade-offs.

## Features

- Economics basics cards (scarcity, supply and demand, incentives, growth, inflation/employment)
- Interactive trade-off simulator with adjustable inputs
- Three built-in scenarios:
  - Tax Policy Trade-off
  - Climate Regulation Trade-off
  - Interest Rate Trade-off
- Live outcome meters and plain-language explanations
- Mobile-friendly layout

## Run Locally

Since this is a static app, you can run it with any local web server.

### Option 1 (Python)

```bash
cd "/Users/mcottone/Documents/New project"
python3 -m http.server 8080
```

Then open: `http://localhost:8080`

### Option 2 (open file directly)

Open `index.html` in your browser. (A local server is recommended.)

## Project Structure

- `index.html` - app layout
- `styles.css` - visual design and responsive styles
- `app.js` - lesson data, scenario models, and simulator logic

## Deploy to GitHub

1. Create a new GitHub repository (for example: `ecotrade-lab`).
2. In this project folder, run:

```bash
git add .
git commit -m "Initial economics learning app"
git branch -M main
git remote add origin https://github.com/<your-username>/ecotrade-lab.git
git push -u origin main
```

3. Enable GitHub Pages:
   - Go to your repo on GitHub
   - Open `Settings` > `Pages`
   - Under `Build and deployment`, choose:
     - Source: `Deploy from a branch`
     - Branch: `main` and folder `/ (root)`
   - Save

4. After deployment, your site will be available at:

`https://<your-username>.github.io/ecotrade-lab/`

## Next Improvements

- Add guided quizzes with scoring
- Add graph visualizations (supply/demand curves)
- Save user experiments to local storage
- Add additional macro and microeconomics scenarios
