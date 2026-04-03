# Finance Dashboard

## Overview

This is a frontend finance dashboard built using React. It allows users to track transactions, view summaries, and analyze data through charts. The focus of this project is on clean UI, smooth user experience, and reusable component structure.

## Features

- Dashboard with summary cards (income, expense, balance)
- Line chart and pie chart for data visualization
- Add and manage transactions
- Filter transactions
- Empty state handling
- Smooth animations and count-up values
- Responsive design

## Tech Stack

- React (with Vite)
- Tailwind CSS
- Framer Motion (for animations)
- Recharts (for charts)
- Context API (state management)

## Project Structure

src/
 ├── components/
 │    ├── Charts/
 │    ├── dashboard/
 │    ├── layout/
 │    └── Transactions/
 ├── pages/
 ├── context/
 ├── data/
 ├── utils/

## Setup Instructions

npm install  
npm run dev  

## Approach

I focused on building reusable components and maintaining a clean structure. Context API is used for managing global state, and Tailwind CSS helps in creating a consistent and responsive UI. Animations are added using Framer Motion to improve user experience without overloading the interface.

## Notes

- This is a frontend-only project using mock data
- Can be extended with backend integration and authentication
- UI and performance can be further improved with more optimization

## Screenshots

### Dashboard
![Dashboard](./screenshots/dashboard.png)

### Charts
![Charts](./screenshots/charts.png)

### Transactions
![Charts](./screenshots/transactions.png)