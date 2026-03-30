# Quiz App

<p align="center">
  A professional full-stack quiz platform built with Next.js App Router, TypeScript, and Tailwind CSS, featuring a timed quiz experience, real-time progress tracking, result analytics, and a leaderboard-focused interface.
</p>

## About :dart:

`Quiz App` is a resume-ready full-stack project that delivers a focused and interactive quiz experience. The application presents one question at a time, tracks user progress, calculates final results, and displays leaderboard data through Next.js API routes and client-side state management with React hooks.

## Features :sparkles:

- Timed quiz flow with a per-question countdown for fast-paced interaction
- One-question-at-a-time experience for better focus and usability
- Score calculation and result summary after quiz completion
- Progress tracking throughout the quiz journey
- Leaderboard interface to showcase top performances
- Result analytics including retry count, best score, and average performance
- Full-stack architecture using Next.js pages and API routes in one project
- Clean, minimal, and user-focused UI built with Tailwind CSS
- Client-side state management using React hooks
- Modular code structure with reusable components and utility functions

## Tech Stack :hammer_and_wrench:

- `Next.js` with App Router
- `TypeScript`
- `React`
- `Tailwind CSS`
- `Next.js API Routes`
- `PostCSS`

## Project Structure :file_folder:

```bash
quiz-app/
|-- src/
|   |-- app/
|   |   |-- api/
|   |   |   |-- leaderboard/
|   |   |   |   `-- route.ts
|   |   |   |-- questions/
|   |   |   |   `-- route.ts
|   |   |   `-- results/
|   |   |       |-- [attemptId]/
|   |   |       |   `-- route.ts
|   |   |       `-- route.ts
|   |   |-- quiz/
|   |   |   `-- page.tsx
|   |   |-- result/
|   |   |   `-- page.tsx
|   |   |-- globals.css
|   |   |-- layout.tsx
|   |   `-- page.tsx
|   |-- components/
|   |   |-- LeaderboardPanel.tsx
|   |   |-- ProgressBar.tsx
|   |   |-- QuestionCard.tsx
|   |   `-- Timer.tsx
|   |-- data/
|   |   `-- questions.ts
|   |-- lib/
|   |   |-- quiz-store.ts
|   |   `-- quiz-utils.ts
|   `-- types/
|       `-- quiz.ts
|-- package.json
|-- tailwind.config.ts
|-- postcss.config.js
`-- tsconfig.json
```

## How to Run Locally :rocket:

1. Clone the repository

```bash
git clone <your-repository-url>
cd quiz-app
```

2. Install dependencies

```bash
npm install
```

3. Start the development server

```bash
npm run dev
```

4. Open the app in your browser

```bash
http://localhost:3000
```

## Available API Routes :electric_plug:

- `GET /api/questions` - Fetches quiz questions and timer configuration
- `GET /api/leaderboard` - Returns leaderboard data
- `POST /api/results` - Stores a submitted quiz attempt
- `GET /api/results/[attemptId]` - Fetches a specific quiz attempt result

## Screenshots :framed_picture:

Add project screenshots here to make the repository more visually impressive.

- `Home Page` - Add screenshot
- `Quiz Page` - Add screenshot
- `Result Page` - Add screenshot
- `Leaderboard View` - Add screenshot

Example:

```md
![Home Page](./screenshots/home.png)
![Quiz Page](./screenshots/quiz.png)
```

## Future Improvements :pushpin:

- Integrate a database such as PostgreSQL or MongoDB for persistent quiz history
- Add user authentication for personalized dashboards and secure sessions
- Persist leaderboard data across deployments
- Add quiz categories, filters, and difficulty-based game modes
- Introduce admin controls for managing question sets
- Add test coverage for API routes, utilities, and UI components

## Learnings :books:

This project helped strengthen practical skills in:

- Building full-stack applications with `Next.js App Router`
- Creating API endpoints inside a Next.js project
- Managing interactive UI state with React hooks
- Structuring reusable components and utility-driven logic
- Designing clean, user-focused interfaces with Tailwind CSS
- Handling timed interactions, progress tracking, and result computation




