# 🎭 Random Joke Generator

A fun web application that generates random jokes from multiple external APIs.

## 🚀 Features

- 😂 Generate random jokes from multiple sources
- 📋 Copy jokes to clipboard
- 📤 Share jokes
- 📥 Download multiple jokes as text file
- 🎨 Beautiful and responsive UI
- ⚡ Fast and reliable

## 📦 Installation

1. **Clone the repository**
```bash
git clone https://github.com/hassnhha134-debug/random-joke-generator.git
cd random-joke-generator
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup environment**
```bash
cp .env.example .env
```

4. **Start the server**
```bash
npm start
```

Then open: `http://localhost:3000`

## 🎯 API Endpoints

### Get Random Joke
```
GET /api/jokes/random
```

**Response:**
```json
{
  "success": true,
  "joke": {
    "text": "Why did the joke go to school? Because it wanted to be funny!",
    "type": "single"
  },
  "source": "jokeapi"
}
```

### Get Multiple Jokes
```
GET /api/jokes/multiple/:count
```

**Response:**
```json
{
  "success": true,
  "count": 5,
  "jokes": [...]
}
```

## 🔧 Tech Stack

- **Backend:** Node.js, Express.js
- **Frontend:** HTML, CSS, JavaScript
- **API:** Multiple joke APIs
- **Other:** Axios, CORS, Dotenv

## 📝 External APIs Used

- [JokeAPI](https://v2.jokeapi.dev/)
- [Official Joke API](https://official-joke-api.appspot.com/)
- [API Ninjas](https://api-ninjas.com/api/jokes)

## 📄 License

MIT License

## 👨‍💻 Author

hassnhha134

---

**Made with 😄 and ❤️**