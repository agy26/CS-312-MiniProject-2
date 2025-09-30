const express = require('express');
const axios = require('axios');
const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.get('/', (req, res) => {
    res.render('index');
});

app.post('/joke', async (req, res) => {
    const userName = req.body.name || 'Friend';

    try {
        const response = await axios.get('https://v2.jokeapi.dev/joke/Any?type=single');
        let joke = response.data.joke;

        // Replace a default name in the joke if you want
        // or just personalize it at the start
        const personalizedJoke = `${userName}, here's a joke for you: ${joke}`;

        res.render('joke', { joke: personalizedJoke });
    } catch (error) {
        console.error(error.message);
        res.send("Oops! Couldn't fetch a joke. Try again.");
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
