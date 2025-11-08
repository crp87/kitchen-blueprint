# Kitchen Blueprint

A modern recipe finder app built with React, Tailwind CSS, and Spoonacular API.

## Features

- 🍳 Search recipes by ingredients
- 📱 Responsive design with beautiful animations
- 🎨 Modern UI with brand colors and gradients
- 🔐 User authentication (Login/Register)
- 📖 Detailed recipe information with step-by-step instructions
- 🎥 YouTube video links (when available)
- ⏱️ Cooking time and serving information
- 💚 Health score ratings

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Get Spoonacular API Key

1. Visit [Spoonacular API](https://spoonacular.com/food-api)
2. Sign up for a free account
3. Get your API key from the dashboard

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```env
VITE_SPOONACULAR_API_KEY=your_api_key_here
```

Replace `your_api_key_here` with your actual Spoonacular API key.

**Note:** The `.env` file is already in `.gitignore` to keep your API key secure.

### 4. Run the Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### 5. Build for Production

```bash
npm run build
```

## API Usage

This app uses the [Spoonacular API](https://spoonacular.com/food-api) which requires an API key. 

**Free Tier Limits:**
- 150 requests per day
- 5 requests per minute

**Note:** For production use, consider upgrading to a paid plan for higher limits.

## Tech Stack

- **React 19** - UI framework
- **React Router** - Routing
- **Tailwind CSS 4** - Styling
- **Axios** - HTTP client
- **Spoonacular API** - Recipe data
- **Vite** - Build tool

## Project Structure

```
kitchen-blueprint/
├── src/
│   ├── api/
│   │   └── api.js          # Spoonacular API integration
│   ├── components/         # Reusable components
│   ├── pages/              # Page components
│   ├── App.jsx             # Main app component
│   └── main.jsx            # Entry point
├── .env                    # Environment variables (create this)
└── package.json
```

## License

MIT
