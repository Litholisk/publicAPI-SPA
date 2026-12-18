# Chef Cherie

**Cook Smarter. Eat Better. Life is Short.**

Chef Cherie is a responsive React single-page application
that allows users to discover recipes, manage kitchen
ingredients, and save their favorite meals.

The application integrates with TheMealDB public REST API
and provides simulated authentication, personalized
inventory management, and favorite recipe management.

## Technology Stack

- React and TypeScript
- Vite
- React Router
- React Context API
- TheMealDB REST API
- HTML and CSS
- React Icons
- React Hot Toast
- localStorage and sessionStorage
- Vitest and React Testing Library
- Oxlint
- pnpm
- Git and GitHub

## Authentication

Chef Cherie implements a simulated client-side authentication
system using React Context and browser storage.

### Authentication Features

- User registration with form validation
- Duplicate email prevention
- Email normalization
- SHA-256 password hashing
- User login with credential validation
- Global authentication state using React Context
- Session persistence across page refreshes
- Dynamic navigation based on authentication status
- User logout and session removal
- Protected routes for authenticated users
- Guest-only routes for login and registration

### Browser Storage

- localStorage: Stores registered user information and password hashes, favorite recipe IDs, and kitchen inventory.
- sessionStorage: Stores the current authenticated user and maintains the session across page refreshes.

### Authentication Architecture

| File | Responsibility |
|---|---|
| User.ts | Defines user data models |
| authService.ts | Handles registration, login and browser storage |
| AuthContext.ts | Defines the authentication context |
| AuthProvider.tsx | Manages global authentication state |
| useAuth.ts | Provides access to authentication context |
| LoginCard.tsx | Handles login form interactions |
| SignupCard.tsx | Handles registration and validation |
| ProtectedRoute.tsx | Restricts access to authenticated users |
| GuestRoute.tsx | Restricts access to unauthenticated users |
| Navbar.tsx | Displays authentication-dependent navigation |

## Automated Testing

The application uses Vitest, React Testing Library and jsdom
for automated unit and component testing.

### Authentication Test Suite

| Test File | Test Cases |
|---|---:|
| authService.test.ts | 15 |
| AuthProvider.test.tsx | 6 |
| ProtectedRoute.test.tsx | 2 |
| GuestRoute.test.tsx | 4 |
| LoginCard.test.tsx | 4 |
| SignupCard.test.tsx | 6 |
| Total | 37 |

The authentication tests cover registration, login, password
hashing, session management, form validation and route guards.

### My Kitchen Test Suite

| Test File | Test Cases |
|---|---:|
| inventoryService.test.ts | 55 |
| AddIngredientForm.test.tsx | 11 |
| IngredientCard.test.tsx | 16 |
| KitchenPage.test.tsx | 26 |
| Total | 108 |

The inventory tests cover ingredient management,
quantity updates, duplicate handling, input validation,
search, filtering, data persistence and user isolation.
### Favorites Test Suite

| Test Category | Test Cases |
|---|---:|
| Saving favorite recipes | 12 |
| Removing favorite recipes | 6 |
| Total | 18 |

The favorites tests cover saving, removing, duplicate
prevention, authentication errors, API failures,
data persistence and user-specific favorites.

### Meal API Test Suite

| Test File | Test Cases |
|---|---:|
| MealDAO.test.tsx | 56 |
| Total | 56 |

The API tests cover HTTP requests, response mapping,
error handling and recipe data retrieval.

### Overall Test Summary

| Test Suite | Test Cases |
|---|---:|
| Authentication | 37 |
| My Kitchen | 108 |
| Favorites | 18 |
| Meal API | 56 |
| **Total** | **219** |

### Running Tests

Run all automated tests:

    pnpm exec vitest run

Run code quality checks:

    pnpm lint

Create a production build:

    pnpm build


## My Kitchen - Inventory Management
My kitchen provides a centralized inventory management system that allows authenticated users to manage their available cooking ingredients. 

### Features
- Add ingredients with name, quantity, unit, and category.
- Edit and delete existing ingredients.
- Increase or decrease ingredient quantities.
- Automatically combine duplicate ingredients with matching units.
- Display out-of-stock indicators.
- Search ingredients by name.
- Filter ingredients by category.
- Display inventory statistics through a summary dashboard.
- Maintain separate inventories for individual users.
- Persist inventory data using browser localStorage.
- Support responsive layouts for desktop and mobile devices.
- Add and remove favorite meals.

### API Endpoints
- Utilizes MealDB to gather data from various endpoints about meals.
- Can get meals by name, ID, catagory, area, ingredients, and first letter.
- Can also gather lists of all ingredients, countries, areas and categories.

## Favorites Management

The Favorites feature allows authenticated users to
save and manage their favorite recipes.

### Features

- Save recipes using a heart button.
- Prevent duplicate favorite recipes.
- Remove recipes using a delete button.
- Display a dynamic saved recipe count.
- Maintain separate favorites for individual users.
- Persist favorites using localStorage.
- Display loading, error and empty states.
- Navigate directly to recipe discovery.
- Display toast notifications.
- Support responsive recipe cards and hover effects.

### Favorites Architecture

| File | Responsibility |
|---|---|
| favoriteMealService.ts | Saves and removes favorites |
| FavoritesPage.tsx | Displays saved recipes |
| MealCard.tsx | Displays recipe cards and delete buttons |
| MealSummaryCard.tsx | Displays recipe search cards |
| FavoritesPage.css | Styles the Favorites page |
| MealActions.css | Styles heart and delete buttons |
| favoriteMealService.test.ts | Tests favorites functionality |

## Recipe Discovery - Search and Filtering

The Recipes page allows users to discover recipes from
TheMealDB by searching by name and filtering by category,
cuisine and ingredient, then viewing full recipe details.

### Features

- Search recipes by name.
- Filter recipes by categories, cuisines and ingredients.
- Select multiple values in each filter using searchable dropdowns.
- Load filter options dynamically from TheMealDB API.
- Combine search terms and filters to narrow results.
- Debounce searches to reduce unnecessary API requests.
- Display results in a responsive recipe card grid.
- View recipe details in a popup, including ingredients,
  measurements, instructions, tags, YouTube and source links.
- Close the popup with the close button, the Escape key or
  by clicking outside it.
- Display loading, error and empty states.

### Search Behavior

- With a search term, recipes are retrieved by name and then
  narrowed by any selected filters.
- With filters only, the selected values within each filter
  are combined, and the results are intersected across filters.
- Filter options load independently, so one failed request
  does not prevent the others from displaying.

### Recipe Discovery Architecture

| File | Responsibility |
|---|---|
| RecipesPage.tsx | Manages search criteria and the selected recipe |
| SearchBar.tsx | Handles search form submission |
| DropdownFilter.tsx | Displays multi-select filter dropdowns |
| SearchResultsGrid.tsx | Displays search results and status messages |
| MealSummaryCard.tsx | Displays recipe result cards |
| Modal.tsx | Displays an accessible dialog |
| MealDetailsPopup.tsx | Displays full recipe details |
| mealSearchService.ts | Runs searches and loads filter options |
| useMealSearch.ts | Manages search results, loading and error states |
| useFilterOptions.ts | Loads category, cuisine and ingredient options |
| useMealDetails.ts | Loads details for the selected recipe |
| MealSearchCriteria.ts | Defines the search criteria model |
| FilterOptions.ts | Defines the filter options model |

## Getting Started

### Prerequisites

- Node.js 24 recommended
- pnpm
- Git

### Installation

Clone the repository:

    git clone https://github.com/Litholisk/publicAPI-SPA.git

Navigate to the project directory:

    cd publicAPI-SPA

Install dependencies:

    pnpm install

Start the development server:

    pnpm dev

Open http://localhost:5173 in your browser.

## Project Limitations

- Authentication is simulated on the client side.
- Browser storage is used instead of a database.
- User data is specific to the browser.
- Recipe data depends on TheMealDB API availability.
