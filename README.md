# MovieFinder Frontend

This is the frontend React app for MovieFinder (Create React App).

## Setup

1. Install dependencies:

```powershell
cd "C:\Users\dell\OneDrive\Desktop\MovieAssignment\frontend"
npm install
```

2. (Optional) Create a `.env` in the `frontend/` folder with your TMDB key:

```
REACT_APP_TMDB_API_KEY=your_tmdb_key_here
```

3. Update Firebase config in `src/firebase.js` to your Firebase project credentials.

## Run (development)

```powershell
npm start
```

Open http://localhost:3000

## Tests

Run the Jest tests once:

```powershell
npm test -- --watchAll=false
```

Run a single test file (helpful when debugging):

```powershell
npm test -- src/components/__tests__/ReviewsList.test.js -- --watchAll=false
```

If Jest reports `0 collected tests`, try the single-file command above and ensure the testing libraries are installed (they come with CRA).

## Notes

- Make sure Firestore rules allow reads/writes for authenticated users while developing, or use the Firebase emulator for local testing.
- If you want CI, I can add a simple GitHub Actions workflow to run tests on push.

If you want, I can also add more tests, a Cypress smoke test, or a GitHub Actions CI file.
### Analyzing the Bundle Size
