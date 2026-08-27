import express from 'express';
import axios from 'axios';

const router = express.Router();

const APIs = [
  { url: 'https://v2.jokeapi.dev/joke/Any?format=json', type: 'jokeapi' },
  { url: 'https://official-joke-api.appspot.com/jokes/random', type: 'official' },
  { url: 'https://api.api-ninjas.com/v1/jokes', type: 'ninjas' }
];

// Get random joke
router.get('/random', async (req, res) => {
  try {
    const randomApi = APIs[Math.floor(Math.random() * APIs.length)];
    const response = await axios.get(randomApi.url, { timeout: 5000 });
    
    let joke = {};
    
    if (randomApi.type === 'jokeapi') {
      if (response.data.type === 'single') {
        joke = { text: response.data.joke, type: 'single' };
      } else {
        joke = { setup: response.data.setup, delivery: response.data.delivery, type: 'twopart' };
      }
    } else if (randomApi.type === 'official') {
      joke = { setup: response.data.setup, delivery: response.data.punchline, type: 'twopart' };
    } else if (randomApi.type === 'ninjas') {
      joke = { text: response.data[0].joke, type: 'single' };
    }
    
    res.json({ success: true, joke, source: randomApi.type });
  } catch (error) {
    console.error('❌ Error fetching joke:', error.message);
    res.status(500).json({ success: false, error: 'Failed to fetch joke', details: error.message });
  }
});

// Get multiple jokes
router.get('/multiple/:count', async (req, res) => {
  try {
    const count = Math.min(parseInt(req.params.count) || 5, 20);
    const jokes = [];
    
    for (let i = 0; i < count; i++) {
      const randomApi = APIs[Math.floor(Math.random() * APIs.length)];
      const response = await axios.get(randomApi.url, { timeout: 5000 });
      
      let joke = {};
      if (randomApi.type === 'jokeapi') {
        joke = response.data.type === 'single' 
          ? { text: response.data.joke } 
          : { setup: response.data.setup, delivery: response.data.delivery };
      } else if (randomApi.type === 'official') {
        joke = { setup: response.data.setup, delivery: response.data.punchline };
      } else if (randomApi.type === 'ninjas') {
        joke = { text: response.data[0].joke };
      }
      jokes.push(joke);
    }
    
    res.json({ success: true, count: jokes.length, jokes });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch jokes' });
  }
});

export default router;