# 🍽️ Savora

> Discover recipes. Find your next favorite dish.

Savora is a modern, responsive recipe discovery website designed to make finding and exploring recipes simple, fast, and enjoyable.

Browse a curated collection of recipes, search by dish or ingredient, filter results by cuisine, difficulty, and cooking time, save recipes to your favorites, and open detailed recipe instructions without leaving the page.

---

## ✨ Features

### 🔎 Smart Recipe Search
Search recipes instantly by:
- Recipe name
- Ingredients
- Cuisine
- Category
- Description

### 🎯 Advanced Filtering
Narrow down recipes using:
- Categories
- Cuisine
- Difficulty
- Maximum cooking time
- Favorites

### ❤️ Favorites
Save recipes you want to cook later.

Favorites are stored using the browser's `localStorage`, so no account or backend is required.

### 📖 Detailed Recipe View
Each recipe includes:
- Preparation time
- Cooking time
- Total time
- Servings
- Difficulty
- Ingredients
- Step-by-step cooking instructions
- Recipe image
- Dietary and other tags

### 🌙 Dark Mode
Switch between light and dark themes for a more comfortable browsing experience.

### 📱 Responsive Design
Rapta adapts across:
- Desktop
- Laptop
- Tablet
- Mobile

The recipe grid automatically adjusts its layout based on screen size.

### 🧭 Mobile Navigation
Includes a dedicated mobile menu with smooth transitions, outside-click handling, and Escape-key support.

### ♿ Accessibility
The interface includes accessibility-focused features such as:
- Semantic controls
- ARIA labels and states
- Visible keyboard focus
- Skip navigation
- Reduced-motion support
- Keyboard-friendly modal and navigation interactions

### 🎨 Modern UI
The interface uses:
- Custom CSS variables
- Responsive layouts
- Smooth transitions
- Recipe-card animations
- Hover effects
- Modern typography
- Light/dark color systems

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Page structure and semantic markup |
| CSS3 | Responsive design, animations, themes and UI |
| JavaScript | Search, filtering, favorites, navigation and recipe interactions |
| Web APIs | Browser-based functionality |
| LocalStorage | Persistent favorites |
| Google Fonts | Typography |
| Unsplash | Recipe imagery |

---

## 📂 Project Structure

```text
Rapta/
│
├── index.html
├── style.css
├── script.js
├── package.json
├── README.md
└── .vscode/
    └── tasks.json
