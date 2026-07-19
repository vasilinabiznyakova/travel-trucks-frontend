# TravelTrucks

TravelTrucks is a React frontend application for browsing and booking camper rentals. The app includes a home page, camper catalog with filters, camper details page, reviews, favorites, and a booking form.

## Features

- Home page with hero banner and catalog call to action
- Camper catalog loaded from the MockAPI backend
- Filtering by location, vehicle type, and equipment
- Pagination with `Load more`
- Favorites stored in `localStorage`
- Camper details page with gallery, description, vehicle features, details, reviews, and booking form
- Booking form validation with success notification
- Empty catalog state for filters with no matching campers
- Loader for asynchronous requests

## Tech Stack

- Vite
- React
- Redux Toolkit
- React Redux
- React Router
- Axios
- CSS Modules
- Formik
- Yup
- React Toastify
- Lucide React

## API

The project uses the provided backend:

```txt
https://66b1f8e71ca8ad33d4f5f63e.mockapi.io/campers
```

Endpoints:

- `GET /campers` - fetch campers list
- `GET /campers/:id` - fetch camper details

## Routes

- `/` - home page
- `/catalog` - catalog page
- `/catalog/:id` - camper details page

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

Run linting:

```bash
npm run lint
```

## Project Structure

```txt
src/
  api/          Axios API client
  components/   Reusable UI components
  pages/        Route pages
  redux/        Redux slices, selectors, and async operations
  styles/       Global styles
  utils/        Formatting helpers
```
