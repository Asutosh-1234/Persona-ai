# Persona AI 🎙️

Persona AI is an interactive developer workspace that simulates a livestream environment featuring two popular Indian tech educators: **Hitesh Choudhary** and **Piyush Garg**. 

The UI mimics a YouTuber's streaming desk, including a live video frame simulator, animated audio waveforms, specific teaching metrics, and signature catchphrases. It dynamically adapts its styling, accent colors, preset suggestions, and AI voice responses to match the selected teacher's unique personality.

---

## ✨ Features

- **📺 Stream HUD Simulator**: A mockup streaming window displaying custom-generated cartoon avatars of the teachers, a blinking `LIVE` status pill, and live metrics (e.g. Practical Focus, Hype Skepticism, Live Reviews).
- **🌊 Audio Waveform Visualizer**: Bounces dynamically when the AI is processing or generating responses, simulating real-time speech.
- **🔄 Dual Persona System**: Tab between Hitesh Sir and Piyush Sir. The application maintains separate message logs for each teacher, so you can switch back and forth without losing your chat history.
- **💡 Suggested Prompt Chips**: Clickable suggestion cards representing questions tailored to the background of each teacher to quickly experience their distinct Hinglish patterns and catchphrases.
- **💻 Markdown & Copy-Ready Code Blocks**: Custom parsing for code snippets with styled headers and a quick copy-to-clipboard action.
- **🎨 Sleek Dark Aesthetics**: A carbon-dark dashboard theme (`#080b11`) built on Tailwind CSS v4 variables (avoiding purple, pink, and red backgrounds).

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
- **Runtime**: [Bun](https://bun.sh/)
- **UI & State**: React 19 Client Components
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **AI Engine**: [OpenRouter SDK](https://openrouter.ai/) (configured with `openai/gpt-4o`)

---

## 🚀 Getting Started

### 1. Prerequisites
Make sure you have [Bun](https://bun.sh/) installed on your machine.

### 2. Configuration
Create a `.env` file in the root directory and add your OpenRouter API key:
```env
OPENROUTER_API_KEY=your_openrouter_api_key_here
```

### 3. Install Dependencies
Run the following command to download and configure dependencies:
```bash
bun install
```

### 4. Run Development Server
Start the Next.js dev server:
```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to start chatting!

---

## 📁 Project Structure

```text
├── app/
│   ├── api/prompt/route.ts      # API Endpoint handling prompt selection
│   ├── globals.css              # Custom themes, animations, & webkit scrolls
│   ├── layout.tsx               # Root Layout
│   └── page.tsx                 # Core Dashboard and state management
├── lib/
│   ├── components/              # Modular UI components
│   │   ├── ChatInput.tsx        # Resizing text area & keyboard send triggers
│   │   ├── ChatTerminal.tsx     # Message scroll containers & loaders
│   │   ├── MessageItem.tsx      # Chat bubbles, markdown paragraphs, & copy blocks
│   │   ├── PersonaSwitcher.tsx  # Dynamic header & tab selection
│   │   ├── StreamSimulator.tsx  # OBS/livestream frame & profile cards
│   │   └── SuggestionChips.tsx  # Suggested prompt ideas
│   ├── services/
│   │   └── ai.service.ts        # OpenRouter SDK connection wrapper
│   └── utils/
│       └── persona.prompt.ts    # System instructions & vocabulary guidelines
```
