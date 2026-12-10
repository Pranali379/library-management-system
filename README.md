# BookNest – Library Management System

BookNest is a responsive library landing page built using React and Vite. It provides a clean interface for exploring books, browsing categories, and searching for books by title or author.

## Live Demo
_Add your deployed Vercel URL here._

## Features

- Responsive landing page design
- Semantic HTML structure
- Responsive layouts using CSS Flexbox and Grid
- Book catalogue with book covers and details
- Search books by title or author
- Filter books by category
- Clear filters functionality
- Interactive navigation and category selection
- Error handling with React Error Boundary
- Error logging for debugging
- Fallback display for unavailable book cover images
- Accessible controls with ARIA labels and keyboard support

## Technologies Used

- React
- JavaScript
- Vite
- CSS3
- Lucide React
- Vitest
- React Testing Library
- HTML5

## Project Structure

```text
src/
├── assets/
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── BookCard.jsx
│   ├── Categories.jsx
│   ├── About.jsx
│   ├── Footer.jsx
│   └── ErrorBoundary.jsx
├── data/
│   └── books.js
├── test/
│   └── setup.js
├── utils/
│   ├── bookUtils.js
│   ├── bookUtils.test.js
│   └── errorHandler.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Error Handling

- React Error Boundary prevents component rendering errors from crashing the entire application.
- Errors are logged in the browser console.
- Invalid book data is handled safely.
- Missing book cover images display a fallback.
- Empty search results display a helpful message.

## Testing

Automated tests are written using Vitest.

The tests cover:
- Empty search results
- Searching by book title
- Searching by author
- Category filtering
- Combined search and category filtering
- No matching books
- Invalid book entries
- Invalid catalogue input

Run tests:

```bash
npm run test:run
```

## Design Decisions

- Used a clean, book-inspired visual theme.
- Used CSS Grid for the book catalogue.
- Used Flexbox for responsive component layouts.
- Maintained consistent spacing, typography, and colours.
- Added responsive layouts for smaller screens.
- Used semantic HTML and accessible labels for better usability.

## Run Locally

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate to the project:

```bash
cd library-management-system
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Future Improvements

- User authentication
- Book borrowing and return functionality
- Admin dashboard
- Database integration
- Book availability tracking

---

Developed as part of a Web Development Internship Task.


## Day 5 – Interactive Library Dashboard

### Features
- Dynamic dashboard statistics.
- Real-time book search by title and author.
- Filtering by available, issued and overdue status.
- Combined search and status filtering.
- Responsive dashboard layout.
- Error handling using try-catch.
- Error logging using console.error().
- Safe fallback values for invalid data.

### Design Decisions
- Used native JavaScript array methods such as filter().
- Used reusable utility functions for dashboard calculations.
- Used React state to manage interactive filters.
- Used useMemo to optimize dashboard calculations.
- Used responsive CSS Grid and Flexbox.
- Avoided additional libraries for dashboard logic.

### Testing
- Tested dashboard statistics.
- Tested title and author search.
- Tested availability filters.
- Tested combined filters.
- Tested invalid input handling using Vitest.


## Day 6 – Asynchronous API Integration

### Features
- Integrated Rick and Morty public REST API.
- Used Fetch API and async/await.
- Dynamically rendered character cards.
- Displayed character images, species, origin and status.
- Added pagination.
- Implemented loading, error and empty states.
- Added retry functionality.
- Added API response validation.
- Implemented error logging using console.error().

### Edge Case Testing
- Empty array input.
- Very large array (10,000 records).
- Wrong-type input.
- Invalid API page input.
- API server errors.
- Malformed API responses.
- Invalid character records.

### Design Decisions
- Used native Fetch API without additional API libraries.
- Used React state for asynchronous UI updates.
- Used reusable API utility functions.
- Used CSS Grid for responsive character cards.
- Used try-catch-finally for error and loading management.

### API Reference
https://rickandmortyapi.com/documentation


## Day 6 – Asynchronous Fetch Operations & CSS Micro-effects

### Features Implemented
- Integrated the Rick and Morty API to display character information.
- Added asynchronous API fetching with loading and error states.
- Implemented pagination and retry functionality.
- Added animated loading skeletons and smooth book-card entrance transitions.
- Created custom animated toast notification panels.
- Added hover effects, button interactions, and smooth CSS transitions.
- Improved accessibility with status messages and reduced-motion support.

### Input Validation and Testing
- Added validation for empty, very large, and invalid input values.
- Handled incorrect data types safely.
- Added unit tests for search functionality and edge cases.
- Verified the project using ESLint, Vitest, and production build.

### Design Decisions
- Used subtle animations to improve the browsing experience.
- Kept transitions smooth and consistent across components.
- Added loading indicators to make asynchronous operations clear.
- Included reduced-motion support for accessibility.

### Quality Checks
- ESLint: Passed
- Vitest: 18 tests passed
- Production Build: Passed



## Day 7 – Mobile Breakpoint Layouts

### Responsive Design Improvements

Implemented a mobile-first responsive layout across the BookNest Library Management System.

**1. Responsive Navigation and Hero**
- Added mobile-friendly navigation with a hamburger menu.
- Improved Hero section layout for mobile, tablet and desktop screens.
- Adjusted typography, spacing and image sizing.

**2. Responsive Book Catalogue and Categories**
- Improved card layouts across different screen sizes.
- Added responsive grid breakpoints.
- Optimized card spacing and readability on smaller screens.

**3. Character Explorer**
- Implemented responsive character grids.
- Adjusted card layouts for mobile, tablet and desktop.
- Improved pagination button touch targets.

**4. Dashboard**
- Improved responsive statistics cards.
- Optimized dashboard controls, filters and book-list layouts.
- Improved readability on smaller screens.

### Mobile and Touchscreen Optimizations
- Added touch-friendly button and navigation sizes.
- Adapted hover effects for touchscreen devices.
- Added reduced-motion support.
- Preserved keyboard focus indicators.

### Responsive Breakpoints

| Breakpoint | Layout |
|---|---|
| Below 600px | Mobile |
| 600px and above | Tablet |
| 900px and above | Desktop |
| 1200px and above | Wide desktop |

### Design Decisions
- Followed a mobile-first CSS approach.
- Used CSS Grid and Flexbox for responsive layouts.
- Used media queries to adapt component layouts.
- Used hover and pointer media features for device-specific interactions.
- Prioritized readability, accessibility and touch usability.

### Validation
- ESLint checks passed.
- Vitest unit tests passed.
- Production build completed successfully.
- Responsive layouts manually checked at 375px, 425px, 768px, 1024px and 1440px.
