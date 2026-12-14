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

- localStorage: Stores registered user information and password hashes.
- sessionStorage: Stores the current authenticated user.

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
