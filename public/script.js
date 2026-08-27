async function getRandomJoke() {
    const loading = document.getElementById('loading');
    const result = document.getElementById('joke-result');
    
    loading.style.display = 'block';
    result.style.display = 'none';
    
    try {
        const response = await fetch('/api/jokes/random');
        const data = await response.json();
        
        if (data.success) {
            const joke = data.joke;
            const jokeText = document.getElementById('joke-text');
            const jokeDelivery = document.getElementById('joke-delivery');
            
            if (joke.text) {
                jokeText.textContent = joke.text;
                jokeDelivery.style.display = 'none';
            } else {
                jokeText.textContent = joke.setup;
                jokeDelivery.textContent = joke.delivery;
                jokeDelivery.style.display = 'block';
            }
            
            result.style.display = 'block';
        }
    } catch (error) {
        alert('Failed to fetch joke: ' + error.message);
    } finally {
        loading.style.display = 'none';
    }
}

async function getMultipleJokes() {
    const count = document.getElementById('joke-count').value;
    const loading = document.getElementById('loading-multiple');
    const result = document.getElementById('jokes-result');
    const jokesList = document.getElementById('jokes-list');
    
    loading.style.display = 'block';
    result.style.display = 'none';
    
    try {
        const response = await fetch(`/api/jokes/multiple/${count}`);
        const data = await response.json();
        
        if (data.success) {
            jokesList.innerHTML = '';
            data.jokes.forEach((joke, index) => {
                const div = document.createElement('div');
                div.className = 'joke-item';
                div.innerHTML = `
                    <strong>Joke ${index + 1}:</strong><br>
                    ${joke.text || joke.setup}
                    ${joke.delivery ? `<br><em>${joke.delivery}</em>` : ''}
                `;
                jokesList.appendChild(div);
            });
            result.style.display = 'block';
        }
    } catch (error) {
        alert('Failed to fetch jokes: ' + error.message);
    } finally {
        loading.style.display = 'none';
    }
}

function copyJoke() {
    const jokeText = document.getElementById('joke-text').textContent;
    const jokeDelivery = document.getElementById('joke-delivery').textContent;
    const fullJoke = jokeDelivery ? `${jokeText}\n${jokeDelivery}` : jokeText;
    
    navigator.clipboard.writeText(fullJoke).then(() => {
        alert('✅ Joke copied to clipboard!');
    }).catch(() => {
        alert('Failed to copy');
    });
}

function shareJoke() {
    const jokeText = document.getElementById('joke-text').textContent;
    const text = `Check out this joke: "${jokeText}" 😂`;
    
    if (navigator.share) {
        navigator.share({
            title: 'Random Joke',
            text: text
        }).catch(err => console.log('Error sharing:', err));
    } else {
        alert('Share: ' + text);
    }
}

function downloadJokes() {
    const jokesList = document.getElementById('jokes-list').innerText;
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(jokesList));
    element.setAttribute('download', 'jokes.txt');
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
}