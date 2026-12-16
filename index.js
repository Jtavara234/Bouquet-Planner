const express = require('express');
const bodyParser = require('body-parser');
const supabaseClient = require('@supabase/supabase-js');
const { isValidStateAbbreviation } = require('usa-state-validator');
const dotenv = require('dotenv');

const app = express();
const port = 3000;
dotenv.config();

app.use(bodyParser.json());
app.use(express.static(__dirname + '/public'));

// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = supabaseClient.createClient(supabaseUrl, supabaseKey);

app.get('/', (req, res) => {
  res.sendFile('public/Customers.html', { root: __dirname });
});

app.get('/favorites', async (req, res) => {
  console.log('Attempting to get Favorites');

  const { data, error } = await supabase.from('favorites').select();

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to retrieve your data',
    });
  } else {
    console.log(`Received Data: ${JSON.stringify(data)}`);
    res.json(data);
  }
});

app.post('/favorites', async (req, res) => {
  console.log('Attempting to add Favorite');
  console.log(`Request: ${JSON.stringify(req.body)}`);

  const arrangementId = req.body.arrangementId;
  const arrangementName = req.body.arrangementName;
  const price = req.body.price;
  const imageUrl = req.body.imageUrl;

  const { data, error } = await supabase
    .from('favorites')
    .insert([
      {
        arrangement_id: arrangementId,
        arrangement_name: arrangementName,
        price: price,
        image_url: imageUrl,
      },
    ])
    .select();

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to save your data',
    });
  } else {
    console.log(`Saved Data: ${JSON.stringify(data)}`);
    res.json(data);
  }
});

app.get('/arrangements', (req, res) => {
  console.log('Attempting to get Arrangements');

  fetch('https://grahamandlane.com/api/v1/arrangements.json')
    .then((response) => response.json())
    .then((data) => {
      res.json(data);
    });
});

app.listen(port, () => {
  console.log(`App is available on port: ${port}`);
});
