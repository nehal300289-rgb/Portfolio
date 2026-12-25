# Personal Portfolio Website

This is my personal portfolio website built with Next.js, React and TypeScript.

The portfolio showcases my background, technical skills, education, certifications, and projects in Artificial Intelligence, Machine Learning, Data Analytics, Product Strategy, and full-stack AI applications.

## Live Website

https://portfolio-nehal4.vercel.app/

## Tech Stack

- Next.js
- React
- TypeScript
- Vercel

## Features

- An illustrated, single-page sketchbook with an avatar that breathes, blinks, waves and walks beside the page as you scroll
- Moving scenery, with a pause button and support for reduced-motion settings
- Data-driven sections for experience, projects, process, education, skills and certifications
- Responsive layout and keyboard-friendly controls
- Search and social-sharing details

## Project Structure

```text
app/
  layout.tsx          fonts, page title and sharing details
  page.tsx            the page
  base.css, sketchbook.css

components/sketchbook/
  LivingAvatar.tsx    animates the avatar artwork
  rigs.ts             where the moving parts are in each drawing
  SketchbookStage.tsx the trail and where the avatar stands
  illustrations.tsx   scenery drawings

data/
  sketchbook.ts       all of the text content
```

## Running Locally

Clone the repository:

```bash
git clone https://github.com/nehal300289-rgb/Portfolio.git
```

Go into the project folder:

```bash
cd Portfolio
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open the project in your browser:

```text
http://localhost:3000
```

## Build

To create a production build:

```bash
npm run build
```

## Deployment

This project is intended to be deployed on Vercel.

## About This Project

This portfolio was created as a central place to present my learning journey from Statistics and Product Management into Integrated Artificial Intelligence.

It is also a practical Next.js project demonstrating component-based architecture, TypeScript, reusable data structures, and frontend design.
