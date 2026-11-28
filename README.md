<div align="center">

# Blogs by Soumik

### Discover Ideas. Explore Stories. Expand Knowledge.

A modern, responsive blog platform built with React.js, Vite, and Tailwind CSS.

[Features](#-features) · [Tech Stack](#-technology-stack) · [Installation](#-getting-started) · [Project Structure](#-project-structure)

</div>

---

## 📖 Overview

**Blogs by Soumik** is a modern blog website developed to provide a clean, simple, and engaging article-reading experience.

The application fetches blog posts from the JSONPlaceholder REST API and displays them through an organized interface. Users can browse articles, read individual post details, and explore information about the platform.

The project focuses on component-based architecture, client-side routing, API integration, responsive layouts, and user-friendly interactions.

## ✨ Features

- **Dynamic Blog Listing** — Fetch and display blog posts from a public REST API.
- **Individual Article Pages** — Read complete blog posts through dedicated detail pages.
- **About Page** — Explore the platform's purpose, features, and technology stack.
- **Responsive Interface** — Optimized layouts for desktop, tablet, and mobile screens.
- **Animated Skeleton Loading** — Smooth loading placeholders while data is being fetched.
- **Error Handling** — User-friendly error messages with retry functionality.
- **Client-Side Routing** — Seamless navigation using React Router DOM.
- **Modern UI Design** — Clean layouts, consistent styling, and Lucide icons.

## 🛠️ Technology Stack

| Technology | Description |
|---|---|
| React.js | Component-based UI development |
| Vite | Fast development environment and build tool |
| Tailwind CSS | Utility-first CSS framework |
| React Router DOM | Client-side routing |
| Lucide React | Icon library |
| JSONPlaceholder | Public REST API for blog data |
| JavaScript (ES6+) | Application logic |

## 🖥️ Pages & Navigation

| Route | Page | Description |
|---|---|---|
| `/` | Home | Browse all available blog posts |
| `/blog/:id` | Blog Details | Read an individual article |
| `/about` | About | Learn more about Blogs by Soumik |

## 📡 API Integration

Blogs by Soumik uses the free [JSONPlaceholder API](https://jsonplaceholder.typicode.com/) to retrieve sample blog content.

**Fetch all posts**

```http
GET https://jsonplaceholder.typicode.com/posts
```

**Fetch a single post**

```http
GET https://jsonplaceholder.typicode.com/posts/1
```

The application handles API loading states, unsuccessful responses, and network errors.

## 🚀 Getting Started

Follow these instructions to run Blogs by Soumik locally.

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) (LTS recommended)
- npm (included with Node.js)
- Git

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project Directory

```bash
cd blogspace
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Vite will provide a local development URL, usually:

```text
http://localhost:5173
```

Open that URL in your browser to explore Blogs by Soumik.

## 📁 Project Structure

```text
blogspace/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── BlogCard.jsx
│   │   ├── Footer.jsx
│   │   ├── Loading.jsx
│   │   └── Navbar.jsx
│   │
│   ├── pages/
│   │   ├── About.jsx
│   │   ├── BlogDetails.jsx
│   │   └── Home.jsx
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## 📦 Available Scripts

The following commands are available through npm:

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build the application for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run the configured linting script, if available |

## 🏗️ Production Build

To generate an optimized production build:

```bash
npm run build
```

The generated files will be available in the `dist/` directory.

To preview the production build locally:

```bash
npm run preview
```

## 🙏 Acknowledgements

Special thanks to the following projects and communities:

- [JSONPlaceholder](https://jsonplaceholder.typicode.com/) — Sample REST API.
- [React](https://react.dev/) — Frontend library.
- [Tailwind CSS](https://tailwindcss.com/) — Styling framework.
- [Lucide](https://lucide.dev/) — Icon library.
- [Vite](https://vite.dev/) — Development and build tooling.

## 🎓 Project Information

**Project:** Blogs by Soumik  
**Course:** Full Stack Web Development with JavaScript (MERN) & AI  
**Platform:** Ostad  
**Project Type:** React.js Assignment  
**Status:** Completed

---

<div align="center">

### Blogs by Soumik

**Read. Discover. Learn.**

Built with React.js and modern web technologies.

</div>
