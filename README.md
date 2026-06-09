# Clock-U

Lightweight React clock app built with Vite.

**Overview**

- Simple world clock and stopwatch UI.
- Clean grey/white card-based design with dark accents.
- Built with React, Vite and Tailwind CSS (utility classes used).

**Features**

- World Clock: view local or selected timezones in real time.
- Stopwatch: start/stop/reset with centisecond accuracy.
- Responsive layout and accessible controls.

**Project Structure**

- `src/` - application source
  - `App.jsx` - router and route definitions
  - `Layout.jsx` - app chrome and main container
  - `components/` - `Nav.jsx`, `WorldClock.jsx`, `StopWatch.jsx`
- `index.html`, `vite.config.js`, `package.json` - build and metadata

**Tech Stack**

- React
- Vite
- Tailwind CSS (utility classes)
- react-router-dom

**Getting Started**

1. Install dependencies

```bash
npm install
```

2. Run development server

```bash
npm run dev
```

3. Build for production

```bash
npm run build
```

4. Preview production build

```bash
npm run preview
```

**Styling / Theme**

The app uses Tailwind utility classes. To adjust the color scheme:

- Edit `src/index.css` to change global backgrounds and fonts.
- Replace `bg-slate-100` / `bg-slate-950` tokens in component files for different contrast.

**Notes**

- Icons are provided by `react-icons` (optional). Install with `npm i react-icons`.
- Timezone mapping uses `toLocaleString` and may rely on the runtime's timezone database.

**Contributing**

Contributions are welcome. Open issues or PRs with proposed changes.

**License**

MIT
