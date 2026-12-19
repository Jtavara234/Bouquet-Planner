# Bouquet Planner

## Description

Bouquet planner is a web application where users can find floral arrangements based their prefernces. User can search and filter options by color, occasion and size. There is also a favorites feature which allows users to save their favorite arrangements. The purpose is to make it easier for users to find flower arrangements to their liking before making a purchase.

## Target Browsers

Designed for Google Shome, Safari, Firefox and Edge Also designed for IOS and android devices.

## Developer Manual Guide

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
- vercel

### Files

- index.html: home apge
- about.html: information on app and how its used
- planner.html: search, filter and favorites
- tyle.css: layout for pages
- script.js: front end functionality and api calls
- index.js: backend server and api calls
- package.json: project dependencies and scripts
- package-lock.json: dependency versions
- vercel.json: vercel deployment configuration
- customers.html: customer form from sample application
- customers.js: customer functionality from sample application

### JavaScript Libraries
- swiper.js: displays arrangements slideshow
- sweetalert2: display pop up notifications




### Installation & Setup
1. Open github repository
2. Download repository
3. Install node.js version 22 or later
4. Open terminal in main project directory
5. Run following compand to install dependencies

npm install

Dependencies included in package.json:
- @supabase/supabase.js
- bodyparser
- dotenv
- express
- nodemon
- usa state validator

### Database setup

Supabase is used to store favorited flower arrangements

The favorites table uses the following fields for inserts:
- arrangement_id
- arrangement_name
- price
- image_url

Create a .env file in main project directory with variables:
supabase_url=your_supabase_url
supabase_key=your_supabase_key

The credentials should not be uploaded to github. Developers need access to supabase database and the configuration

### Running application
Backend serves front end files from a folder named public. HTML, CSS and front end JavaScript files need to be located in folder

To start server, run:

npm start

The server runs on port 3000

Open url in web browser:
http://localhost:3000/index.html

Project includes a vercel.json file for deployment through vercel

### API endpoints

### Testing

No automated tests, can be tested after starting server

Manual testing includes:
- navigation between pages
- loading arrangements
- search and filter arrangements
- save favorite arrangements
- display saved arrangements
- remove favorites arrangements
- test slideshow
- test pop up notifications
- test different browsers and screen sizes

### Known bugs
- backend does not currently include a delete endpoint for removing favorites
- front end and backend field names for favorites need to be matched
- main back end route references customer sample page
- customer sample page requests endpoints not implemented
- arrangement data format needs to be verified against front end code
- error handling for external flower arrangement api needs to be improved

### Future development
- complete remove facorite functionality
- improve communication between front and back end
- update main server route to display bouquet planner home page
- remove unused customer sample files
- improve error handling
- add automated testing
