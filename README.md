# 🎮 GameVault

GameVault is a modern Angular application that allows users to discover and explore thousands of video games using the RAWG Video Games Database API.

Browse games, search by title, filter by genre or platform, sort results, and explore detailed information including screenshots through a responsive and intuitive interface.

## 🌐 Live Demo

> 🚀 **Live Demo:** https://game-vault-livid-one.vercel.app/home

---

## ✨ Features

- 🔍 Search games by name
- 🎮 Filter by genre
- 💻 Filter by platform
- 📊 Sort by rating, popularity, release date or name
- 📄 Detailed game information
- 🖼️ Interactive screenshot gallery
- ⌨️ Keyboard navigation inside the image modal
- 📱 Responsive design
- ⚡ Debounced search requests
- 📄 Pagination
- 🔗 Clean component architecture using Atomic Design

---

## 📸 Screenshots

> Add screenshots of the application here.

### Home

![Home](./screenshots/home.png)

### Game Details

![Details](./screenshots/details.png)

### Gallery

![Gallery](./screenshots/gallery.png)

---

## 🛠️ Built With

- Angular 21
- TypeScript
- Angular Signals
- Angular Router
- Angular HttpClient
- CSS3
- RAWG Video Games Database API

---

## 🧩 Project Structure

```
src/
│
├── components/
│   ├── atoms/
│   ├── molecules/
│   ├── organisms/
│   └── pages/
│
├── interfaces/
├── services/
├── interceptors/
├── environments/
└── assets/
```

The project follows an **Atomic Design** architecture to keep components reusable, scalable and easy to maintain.

---

## 🚀 Getting Started

Clone the repository

```bash
git clone https://github.com/diegozsr1/game-vault.git
```

Install dependencies

```bash
npm install
```

Run the development server

```bash
ng serve
```

Navigate to

```
http://localhost:4200
```

Build for production

```bash
ng build
```

---

## 🔑 Environment

Create your own `environment.ts` file with your RAWG API credentials.

Example:

```ts
export const environment = {
  production: false,
  rawgApiUrl: 'https://api.rawg.io/api',
  rawgApiKey: 'YOUR_API_KEY'
};
```

You can get a free API key at:

https://rawg.io/apidocs

---

## 📚 API

This project uses the **RAWG Video Games Database API**.

It provides:

- Game catalogue
- Game details
- Genres
- Platforms
- Screenshots
- Ratings
- Publishers
- Developers

---

## 💡 Future Improvements

- ❤️ Favorites using Local Storage
- 🌙 Dark/Light theme
- 🎥 Game trailers
- 🎮 Similar games recommendations
- 📈 Advanced filtering

---

## 👨‍💻 Author

**Diego Zapata**

- GitHub: https://github.com/diegozsr1
- LinkedIn: https://www.linkedin.com/in/diegozapatasolano/

---

## 📄 License

This project is open source and available under the MIT License.
