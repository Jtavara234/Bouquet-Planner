# Bouquet Planner

## Description

Bouquet planner is a web application where users can find floral arrangements based on their preferences. User can search and filter arrangements by color, name, occasion and size. There is also a favorites feature which allows users to save their favorite arrangements. The purpose is to make it easier for users to find flower arrangements to their liking before making a purchase.

## Target Browsers

Designed for Google Chrome, Safari, Firefox and Edge. It is also designed for IOS and android devices. This application has been tested on Google Chrome and Safari. Other browsers have not been tested. 

## Developer Manual Guide 

[View Developer Manual](docs/DeveloperManual.md) 

### Front End

- HTML
- CSS
- JavaScript
- Fetch API
- Swiper.js
- SweetAlert2

### Backend
- node.js
- express.js
- supabase
- graham and lane florists api

### Deployment 
- Vercel 

### Files

- index.html: Home page
- about.html: information on app and how its used
- planner.html: Search, filters and favorites
- style.css: styling and layout for the pages 
- script.js: Front end functionality and api calls
- index.js: Back end server and api endpoints
- package.json: project dependencies and scripts
- package-lock.json: dependency versions
- vercel.json: vercel deployment configuration
- customers.html: customer form from sample application (not used)
- customers.js: customer functionality from sample application (not used)
- .gitignore: specifies files that are not included in GitHub 

### JavaScript Libraries
- swiper.js: displays the flower arrangements in slideshow format 
- sweetalert2: displays pop up notification when saving a favorite 




### Installation & Setup
1. Open the github repository
2. Download the repository
3. Install node.js version 22 or later
4. Open terminal in main project directory
5. Run following command to install dependencies

npm install

Dependencies included in package.json:
- @supabase/supabase-js
- body parser
- dotenv
- express
- nodemon
- usa state validator

### Database setup

Supabase is used to store favorite flower arrangements

The favorites table uses the following fields for inserts:
- arrangement_id
- arrangement_name
- price
- image_url

Create a .env file in main project directory with variables:
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_key

The credentials should not be uploaded to github. Developers need access to supabase database and configuration. 

### Running application
Back end serves front end files from a folder named public. HTML, CSS and front end JavaScript files need to be located in folder

To start server, run:

npm start

The server runs on port 3000

Open url in web browser: http://localhost:3000

Project includes a vercel.json file for deployment through vercel

### API endpoints 
- GET /: Displays the Bouquet Planner home page.
- GET /arrangements: Retrieves flower arrangements from the Graham & Lane Florists API.
- GET /favorites: Retrieves saved flower arrangements from the Supabase database.
- POST /favorites: Saves a selected flower arrangement to the Supabase database.

The POST /favorites endpoint accepts the following fields:

- arrangementId
- arrangementName
- price
- imageUrl

External API:

https://grahamandlane.com/api/v1/arrangements.json

### Testing

No automated tests, application can be tested after starting server

Manual testing includes:
- navigation between pages
- loading arrangements
- search and filter arrangements
- save favorite arrangements
- display saved arrangements
- test slideshow
- test pop up notifications
- test different browsers and screen sizes
- test backend api endpoints

Application was successfully tested using Google Chrome and Safari 

### Known bugs
- backend does not currently include a delete endpoint for removing favorites
- saved favorites cant be removed through the application 
- prices are in CAD and not available in other currencies 
- error handling for external flower arrangement api needs to be improved 

### Future development
- add remove favorite functionality
- support additional currencies 
- remove unused customer sample files
- improve error handling
- add automated testing
- add individual user accounts 
