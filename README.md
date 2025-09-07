# Huff Puff Autopilot Website

This is the official website for Huff Puff Autopilot, a modern, responsive single-page application built with React and Vite. It showcases the company's dual expertise in creative production and intelligent automation.

## ✨ Features

- **Modern & Responsive Design**: A clean, professional layout that looks great on all devices, from desktops to mobile phones.
- **Smooth Animations**: Engaging user experience with subtle animations powered by Framer Motion.
- **Dual Expertise Showcase**: Clearly defined sections for "Automation Services" and "Production Services" to highlight the company's core offerings.
- **Newsletter Subscription**: A functional newsletter form that collects user emails and saves them to a local CSV file for easy integration with other marketing tools.
- **Unique Branding**: Features a custom "Compass" SVG logo and a dynamic "HUFF PUFF AUTOPILOT" text animation in the footer.

## 🛠️ Tech Stack

- **Frontend**: [React](https://reactjs.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: CSS Modules
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Backend (for Newsletter)**: [Node.js](https://nodejs.org/) with [Express](https://expressjs.com/)

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

You need to have [Node.js](https://nodejs.org/) and [npm](https://www.npmjs.com/) (or yarn/pnpm) installed on your system.

### Installation & Setup

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/RaghavSobti37/huff-puff-website.git
    cd huff-puff-website
    ```

2.  **Install dependencies:**
    ```sh
    npm install
    ```

3.  **Run the development servers:**
    This project has a separate backend for the newsletter functionality. You'll need to run both the frontend and backend servers in separate terminals.

    *   **Terminal 1: Start the backend server:**
        ```sh
        npm run start:server
        ```

    *   **Terminal 2: Start the frontend Vite dev server:**
        ```sh
        npm run dev
        ```

4.  **Open your browser** and navigate to the local URL provided by Vite (usually `http://localhost:5173`).