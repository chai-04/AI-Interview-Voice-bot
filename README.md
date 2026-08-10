# 🎙️ AI Interview Representative

A voice-enabled AI interview application that lets users **speak interview questions, receive personalized LLM-generated responses, and hear the answers through text-to-speech**.

The application combines browser-based speech recognition, an Express.js backend, OpenRouter-powered LLM inference, prompt engineering, and a responsive conversational interface.

## ✨ Features

* 🎤 **Voice Input** — Converts spoken interview questions into text using the browser's Web Speech API.
* 🤖 **Personalized AI Responses** — Generates interview answers using an LLM with a detailed candidate-specific system prompt.
* 🔊 **Text-to-Speech** — Reads generated responses aloud using the browser's speech synthesis capabilities.
* 💬 **Conversation History** — Maintains previous questions and answers during the session.
* ⚡ **Quick Start Questions** — Provides predefined interview questions for quick interaction.
* 📄 **Resume Access** — Includes access to the candidate's resume directly from the application.
* 📱 **Responsive UI** — Designed to work across desktop and mobile screen sizes.

## 🧠 How It Works

```text
User speaks
    ↓
Web Speech API
    ↓
Speech converted to text
    ↓
Express.js /ask endpoint
    ↓
LLM + Candidate-specific Prompt
    ↓
Personalized interview response
    ↓
Browser Text-to-Speech
    ↓
User hears the response
```

## 🛠️ Tech Stack

**Frontend**

* HTML
* CSS
* JavaScript
* Web Speech API
* Speech Synthesis API

**Backend**

* Node.js
* Express.js
* CORS
* dotenv

**AI**

* OpenAI SDK
* OpenRouter
* Mistral 7B Instruct
* Prompt Engineering

## 📂 Project Structure

```text
AI-Interview-Voice-bot/
│
├── public/
│   ├── index.html
│   ├── script.js
│   ├── style.css
│   └── FinalResume.pdf
│
├── server.js
├── package.json
├── package-lock.json
└── .gitignore
```

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/chai-04/AI-Interview-Voice-bot.git
cd AI-Interview-Voice-bot
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure the API key

Create a `.env` file in the project root:

```env
OPENAI_API_KEY=your_openrouter_api_key
```

The application uses the OpenAI SDK configured with OpenRouter as the API base URL.

### 4. Start the server

```bash
node server.js
```

The application will run at:

```text
http://localhost:3000
```

## 💡 Example Use Cases

* Practice technical interview questions
* Practice behavioral interview responses
* Practice speaking answers aloud
* Review personalized interview responses
* Simulate an interactive interview experience

## 🔮 Future Improvements

* Resume-aware retrieval using RAG
* Job-description-specific interview preparation
* Follow-up question generation
* Interview performance scoring
* Answer quality and filler-word analysis
* Persistent interview sessions
* Multiple interview modes such as technical, behavioral, and HR

## 👤 Author

**Chaithanya Bandari**

* GitHub: https://github.com/chai-04
* LinkedIn: https://linkedin.com/in/chaithanya-bandari-94a6632a
* Email: [chaithanyabandari30@gmail.com](mailto:chaithanyabandari30@gmail.com)
