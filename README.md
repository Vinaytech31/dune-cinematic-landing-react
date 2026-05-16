<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Dune Cinematic Landing React

## Short Description
A cinematic, scrollytelling web experience built with React and Vite that transports users to the world of Arrakis. Integrating the Google Gemini AI, it features an Imperial Mentat Librarian to help you explore the deep lore of the Dune universe through an interactive chat interface.

## Home Page : ![alt text](<Screenshot 2026-05-14 131530.png>)

## Features Section
- **Cinematic Loading Screen**: A visually immersive entrance into the experience.
- **Scrollytelling Hero & Content Sections**: Beautifully animated sections using Framer Motion to create a premium, dynamic feel.
- **Gemini AI Lore Explorer**: An interactive AI chat interface powered by the `gemini-3-flash-preview` model that answers your questions about the Dune universe in the tone of an Imperial Archive Librarian.
- **Responsive Design**: Carefully crafted layout using Tailwind CSS for a seamless experience on both desktop and mobile devices.

## Tech Stack
- **Frontend Framework**: React 19, TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **AI Integration**: Google Gen AI SDK (`@google/genai`)

## Folder Structure
```text
dune-cinematic-landing-react/
├── components/
│   ├── ContentSection.tsx     # Animated content sections
│   ├── GeminiLoreExplorer.tsx # AI-powered Imperial Archive Chat
│   ├── Hero.tsx               # Main hero section
│   ├── LoadingScreen.tsx      # Initial immersive loader
│   └── Navbar.tsx             # Application navigation
├── .env.local                 # Environment variables (API Keys)
├── App.tsx                    # Main application component
├── index.html                 # Entry HTML file
├── index.tsx                  # React DOM entry point
├── package.json               # Project dependencies and scripts
├── tailwind.config.js         # Tailwind CSS configuration
├── tsconfig.json              # TypeScript configuration
└── vite.config.ts             # Vite build and server configuration
```

## Installation Steps
1. **Clone the repository:**
   ```bash
   git clone https://github.com/Vinaytech31/dune-cinematic-landing-react.git
   ```
2. **Navigate to the project directory:**
   ```bash
   cd dune-cinematic-landing-react
   ```
3. **Install dependencies:**
   ```bash
   npm install
   ```
4. **Configure environment variables:**
   Set up your `.env.local` file (see the [Environment Variables](#environment-variables) section below).
5. **Run the development server:**
   ```bash
   npm run dev
   ```
6. **Open your browser:**
   Navigate to `http://localhost:3000` to view the application.

## Environment Variables
Create a `.env.local` file in the root directory and add your Google Gemini API key:
```env
GEMINI_API_KEY=your_gemini_api_key_here
```
*(Note: The Vite configuration maps `GEMINI_API_KEY` to `process.env.API_KEY` to be consumed by the Google Gen AI SDK.)*

## API Endpoints
- **Google Gemini API**: 
  - **Endpoint Function**: Generates responses for the "Imperial Archive" lore explorer.
  - **Model**: `gemini-3-flash-preview`
  - **SDK**: Accessed via `@google/genai` rather than direct HTTP requests.

## Deployment
To deploy this project to production:
1. **Build the application:**
   ```bash
   npm run build
   ```
   This will generate a `dist/` folder containing the compiled assets.
2. **Host the application:**
   You can deploy the `dist/` folder to platforms like Vercel, Netlify, or GitHub Pages. Ensure you configure the `GEMINI_API_KEY` in the environment variable settings of your chosen hosting provider.

## Future Improvements
- **Expanded Lore Database**: Fine-tune the AI model on specific Dune texts for greater accuracy.
- **3D Interactive Elements**: Integrate Three.js to render 3D models of sandworms or ornithopters.
- **Authentication**: Add user accounts to save search histories and favorite archive transcripts.
- **Audio Experience**: Implement ambient desert soundscapes and cinematic music that respond to scroll events.

## Author Section
**Vinaytech31**
- GitHub: [https://github.com/Vinaytech31](https://github.com/Vinaytech31)
