# Evaluate a News Article with NLP
This web app lets you enter any article link, then it extracts the content, analyzes its sentiment with NLP, and shows the outcome — even when you're offline, thanks to stored history.

## Features
 -Validates and processes article URLs.
 -Performs sentiment analysis using udacity NLP API.
 -Saves past analysis results for offline access.
 -Built with Express (backend) and Webpack (frontend).
 -Tested with Jest (form handler, URL checker,name checker).
 -Auto-launches in browser on startup.
 -Supports both development and production builds.

## How to  Install
-Download the zip file and extract it.
-npm install
##  How to run the app 
-npm run start-Runs both Express and Webpack dev server.
-npm run build-dev:Builds development bundle; needs Express server running.
-npm run build-prod — Builds for production and launches the server

##  How to test the app 
-npm run test -to test the app

## Notes
- Backend processes the URL with NLP.
- Frontend displays sentiment and category results.

