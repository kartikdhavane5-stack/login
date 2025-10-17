## Login App (React 19 + Tailwind CSS 4)

Modern login ➜ dashboard flow demonstrating component structure, state management, validation, error handling, routing, dark mode, and an error boundary. No external APIs; uses local state and mock credentials.

### Tech
- React 19 (no TypeScript)
- React Router 6
- Tailwind CSS 4
- Parcel 2 (no Vite)

### Features
- Login page: email + password with validation, loading state, and failure errors
- Dashboard page: welcome message and logout
- Reusable components: `Input`, `Button`, `Alert`, `Spinner`
- Responsive and modern UI with dark/light mode toggle (persisted)
- Error Boundary wrapping the app

### Credentials
- Email: `test@example.com`
- Password: `password123`

### Get Started
```bash
npm install
npm run dev
```
Open `http://localhost:1234` in your browser.

### Build
```bash
npm run build
```
Outputs to `dist/`.

### Project Structure
```
src/
  main.jsx
  styles.css
  modules/
    App.jsx
    common/
      ErrorBoundary.jsx
      Navbar.jsx
      ThemeContext.jsx
    ui/
      Input.jsx
      Button.jsx
      Alert.jsx
      Spinner.jsx
    auth/
      AuthContext.jsx
      LoginPage.jsx
    dashboard/
      DashboardPage.jsx
index.html
```

### Notes
- Tailwind v4 is configured via `src/styles.css` using the `@import "tailwindcss";` entry and PostCSS in `package.json` (`@tailwindcss/postcss`).
- The app uses sessionStorage to persist mock auth state until the tab is closed.
- Parcel includes autoprefixing; PostCSS `autoprefixer` is optional.


