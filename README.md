# 🥘 Tortilla's Croquetería

A time-management cooking game for the browser: customers walk in and order croquettes, and you run every station of the kitchen to make them just right, from the béchamel to the plate.

### ▶️ [Play it in your browser](https://lewas88.github.io/tortillas-croqueteria/)

Built by a team of five for the *Interfaces* course at the University of Málaga. Works on desktop and mobile.

![Home screen](docs/screenshots/home.jpg)

## 🎮 How to play

Each customer orders a number of croquettes with a filling, a frying time and a sauce. Prepare the order station by station:

1. **Counter:** take the customer's order.
2. **Béchamel:** mix milk, flour and the filling.
3. **Breading:** coat each croquette in flour, egg and breadcrumbs.
4. **Frying:** fry them for just the right time, not too raw and not burnt.
5. **Plating:** add the sauce and serve. You are scored on how close you got to the order.

| Counter | Béchamel | Breading |
| --- | --- | --- |
| ![Counter](docs/screenshots/counter.jpg) | ![Béchamel](docs/screenshots/bechamel.jpg) | ![Breading](docs/screenshots/breading.jpg) |

## ✨ Features

- **Drag and drop** on desktop and **touch** on mobile, with a responsive layout.
- **Three save slots** with score and creation date, stored in the browser.
- **Music and sound effects**, with volume settings.
- **In-game rules** with an animated guide for every station.

## 🧰 Tech stack

React 19 · React Router · React DnD · React Bootstrap · Vite · GitHub Actions + GitHub Pages

## 🙋 My contribution

- The **Breading** and **Frying** stations.
- The **responsive and mobile** version, including the customer's speech bubble on small screens.
- **Save game persistence:** saving, deleting and settings.
- The in-game **navigation bar**.
- This fork: the **GitHub Pages deployment** with its CI workflow.

## ⚡ Run it locally

```bash
npm ci
npm run dev
```

## 👥 Team

Built with [@AlexanderPalominoUMA](https://github.com/AlexanderPalominoUMA), [@Dalibex](https://github.com/Dalibex), [@JANUEVE5](https://github.com/JANUEVE5) and [@Pablit023](https://github.com/Pablit023).
Original repository: [AlexanderPalominoUMA/ProyectoInterfaces](https://github.com/AlexanderPalominoUMA/ProyectoInterfaces).
