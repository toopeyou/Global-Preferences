# Global Preferences

A multi-page application for managing global user preferences using React Context API, TypeScript, and Next.js.

Users can change the application theme, language, and layout. Preferences are saved in localStorage and restored when the application is opened again.

## Features

- Global state management with React Context API
- Theme selection: Light, Dark, and System
- Language selection: English, Russian, and Azerbaijani
- Layout selection: Comfortable, Compact, and Wide
- Persistent preferences using localStorage
- Automatic system theme detection
- Multi-page navigation
- Responsive layout
- Reset preferences to defaults

## Technologies

- Next.js
- React
- TypeScript
- Tailwind CSS
- React Context API
- useReducer
- localStorage

## Project Structure

```text
src/
├── app/
│   ├── about/
│   ├── dashboard/
│   ├── profile/
│   ├── settings/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── layout/
│   ├── settings/
│   └── ui/
├── contexts/
│   ├── PreferencesContext.tsx
│   ├── preferences-reducer.ts
│   └── preferences-types.ts
├── hooks/
│   ├── usePreferences.ts
│   └── useTranslation.ts
└── lib/
    ├── storage.ts
    └── translations.ts
```

## State Management

The application uses React Context API together with useReducer.

The preferences state contains three properties:

- `theme` — controls the application appearance.
- `language` — controls the displayed language.
- `layout` — controls content width and spacing.

State and dispatch are provided through separate contexts.

This separation allows components that only need to dispatch actions to avoid subscribing to state updates.

Custom hooks provide access to preferences and translations without exposing the raw context objects.

## Persistence

Preferences are stored in the browser's localStorage.

When the application starts:

1. The provider loads saved preferences.
2. The stored data is validated.
3. Valid preferences are restored.
4. If no valid data exists, default preferences are used.
5. Changes are saved back to localStorage.

## Why Context API?

Context API is suitable for application-wide data that many components need to access, such as themes, language settings, and user preferences.

It avoids passing props through multiple component levels and works well with useReducer when state updates follow predictable actions.

## Limitations

Context API is not a complete replacement for every state management solution.

When a context value changes, all components subscribed to that context may re-render. React.memo does not prevent a component from re-rendering when its consumed context changes.

For larger applications with frequent updates, complex state dependencies, or a need for more advanced debugging and middleware, Redux Toolkit or Zustand may be more appropriate.

For this project, Context API is sufficient because preferences are relatively small and change infrequently.

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Build the