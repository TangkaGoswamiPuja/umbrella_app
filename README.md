# ☂️ Umbrella App

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-Build%20Tool-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Status-Completed-success?style=for-the-badge" alt="Completed" />
</p>

<p align="center">
  **Weather that understands your day.** 🌦️
  
  A weather web application designed to make weather information more practical, personal, and useful for everyday life.
</p>

<p align="center">
  <a href="https://umbrella-app-rho.vercel.app"><strong>🌐 Live Demo</strong></a>
  &nbsp; · &nbsp;
  <a href="https://github.com/TangkaGoswamiPuja/umbrella_app"><strong>💻 Source Code</strong></a>
  &nbsp; · &nbsp;
  <a href="https://github.com/TangkaGoswamiPuja/umbrella_app/issues"><strong>🐛 Report a Bug</strong></a>
</p>

---

## 📖 About the Project

Umbrella App is a weather web application built to go beyond displaying temperature and weather conditions. It provides practical, context-aware suggestions to help people make better everyday decisions based on the weather.

Bangladesh is an agricultural country, where weather conditions can directly affect farmers' daily activities. Similarly, unexpected rainfall can disrupt students' classes and commuters' journeys through waterlogged roads.

We wanted to create something more meaningful than a traditional weather application.

That's why Umbrella App combines live weather information, personalized weather advice, waterlogging risk assessment, and a simple daily well-being diary in one place.

## ✨ Features

### 🌤️ 1. Live Weather Updates

- Search for any city around the world.
- View current temperature and feels-like temperature.
- Check humidity and wind speed.
- Get smart weather suggestions based on current conditions.
- Change locations without returning to the homepage.
- Animated loading experience while weather data is being fetched.

### 🛡️ 2. Daily Guard

Weather affects everyone differently. Daily Guard provides personalized weather guidance based on the user's profession.

Users can select one of three profiles:

- 🌾 **Farmer:** Get practical suggestions for agricultural activities. For example, avoid applying pesticides before expected rainfall.
- 🎓 **Student:** Receive suggestions to prepare for rainy days, such as leaving home earlier to avoid delays.
- 🛵 **Rider:** Get weather-related precautions for daily travel.

**Waterlogging Risk Assessment**

- Low Risk
- Medium Risk
- High Risk

A visual risk meter helps users understand the potential waterlogging risk based on the rain forecast, along with practical suggestions for the day.

### 📓 3. Weather & Body Diary

A simple daily check-in designed to help users explore the relationship between their well-being and weather conditions.

Users can record how they feel with just one tap:

- 😊 Good
- 😐 Okay
- 😔 Not good

**How it works:**

- Saves the daily check-in alongside temperature and humidity.
- Displays recorded information through a 7-day chart.
- Helps users explore patterns between their daily well-being and weather conditions.
- Keeps diary entries locally in the browser without sending them to a server.

The goal is to make personal weather and well-being tracking simple and accessible.

### 🎨 4. Dynamic Weather Experience

- Weather-based card colors and themes.
- Lottie animations for different weather conditions.
- Animated backgrounds that respond to rain, snow, clouds, fog, stars, and lightning.
- Separate visual appearance for nighttime conditions.
- Dynamic visual experience based on the current weather.

### 🌐 5. Language & Accessibility

- English and Bangla (বাংলা) language support.
- Bangla digit formatting.
- Light and dark mode.
- Remembers the user's preferred theme.

---

## 🛠️ Tech Stack

| Category | Technology |
|---|---|
| Frontend Framework | React 19 |
| Build Tool | Vite |
| Routing | React Router |
| Styling | Tailwind CSS v4, daisyUI |
| Animation | lottie-react |
| Icons | lucide-react |
| Weather Data | Open-Meteo API |
| Deployment | Vercel |

**Weather API:** [Open-Meteo](https://open-meteo.com/) — a free weather API that does not require an API key.

---

## ⚙️ Getting Started

Follow these instructions to run the project locally.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/) version 20 or newer.
- npm.

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/TangkaGoswamiPuja/umbrella_app.git
```

**2. Navigate to the project directory**

```bash
cd umbrella_app
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

Open the local URL displayed in your terminal (usually `http://localhost:5173`).

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Check the code using ESLint |

---

## 📂 Project Structure

```text
umbrella_app/
├── public/
│   ├── favicon.svg
│   └── animations/
│       ├── weather/          # Weather condition animations
│       └── advice/           # Suggestion animations
│
└── src/
    ├── assets/
    │   └── images/           # Images used in the UI
    │
    ├── components/
    │   ├── common/           # Reusable UI components
    │   ├── layout/           # Header, footer, background and toggles
    │   ├── weather/          # Weather cards and recommendations
    │   └── guard/            # Daily Guard and diary components
    │
    ├── hooks/                # Custom React hooks
    ├── i18n/                 # English and Bangla translations
    ├── layouts/              # Main application layout
    ├── pages/                # Home, Weather, Guard and About pages
    ├── scene/                # Weather-based animated scenes
    ├── services/             # Weather and geolocation services
    ├── theme/                # Light and dark mode providers
    ├── utils/                # Weather logic, risk engine and helpers
    │
    ├── App.jsx               # Application routes
    └── main.jsx              # Application entry point
```

---

## 🔍 How It Works

### Weather Information

1. The user enters a city on the homepage.
2. The application identifies the city's geographical coordinates.
3. The weather service requests weather information from the Open-Meteo API.
4. Weather codes are converted into readable weather conditions.
5. The application selects matching colors, animations, and background scenes.
6. A smart recommendation is displayed based on the weather condition and temperature.

### Daily Guard

1. The user selects a profession: Farmer, Student, or Rider.
2. The application evaluates the rain forecast and estimates waterlogging risk.
3. A risk level is displayed through a visual meter.
4. Personalized suggestions are provided according to the selected profession.

### Weather & Body Diary

1. The user records their daily well-being using a one-tap selection.
2. The application saves the entry with the day's temperature and humidity.
3. The recorded information is displayed in a 7-day chart.
4. Users can explore possible patterns between their well-being and weather conditions.

---

## 🎨 Customization

You can customize different parts of the application:

| What to Customize | File Location |
|---|---|
| Text and translations | `src/i18n/translations.js` |
| Light and dark mode colors | `src/index.css` |
| Animated background scenes | `src/utils/scenes.js` |
| Weather-based color themes | `src/utils/getTheme.js` |
| Weather recommendations | `src/utils/getRecom.js` |
| Weather animations | `public/animations/weather/` |
| Advice animations | `public/animations/advice/` |

To replace an animation, add or replace the corresponding Lottie JSON file in the appropriate animation folder. Keep the expected filename unchanged.

---

## 🐛 Troubleshooting

**1. Failed to resolve import "lottie-react"**

Run:

```bash
npm install
```

Then restart the development server.

**2. An animation does not appear**

- Open the browser's Developer Tools.
- Check the Network tab.
- Look for failed animation file requests.
- Verify that the animation filename and path are correct.

**3. VS Code shows `@plugin` as unknown**

This may be an editor warning. Installing the Tailwind CSS IntelliSense extension can improve editor support.

---

## 🔒 Privacy

The Weather & Body Diary is designed with user privacy in mind.

Daily diary entries are stored locally in the user's browser and are not sent to an external server.

Weather information is retrieved through the Open-Meteo API.

---

## 👩‍💻 Contributors

This project was developed collaboratively as our final-year academic project.

**1. Tangka Goswami Puja**

- GitHub: [@TangkaGoswamiPuja](https://github.com/TangkaGoswamiPuja)

**2. Foujia Tarannum Protiva**

- GitHub: [@foujia00](https://github.com/foujia00)

### 🎓 Project Acknowledgement

We sincerely thank our project supervisor, **Ms. Shipu Shikder**, for her guidance, encouragement, and support throughout the project development and final defense.

---

## 🚀 Project Status

<kbd>Final Defense Completed</kbd> <kbd>Project Submitted</kbd> <kbd>Deployed on Vercel</kbd>

Umbrella App represents our effort to make everyday weather information more useful through practical suggestions, interactive experiences, and personalized features.

**Thanks for visiting Umbrella App! ☂️**

If you find this project interesting, consider giving the repository a ⭐ on GitHub!
