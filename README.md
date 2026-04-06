
  # Mobile App Webpage Design

  This is a code bundle for Mobile App Webpage Design. The original project is available at https://www.figma.com/design/thNuuxR4h2unqmRxyRPHuC/Mobile-App-Webpage-Design.

  ## Project Framework

  - Frontend: React + TypeScript
  - Bundler: Vite
  - CSS: Tailwind CSS v4 (via `@tailwindcss/vite`)
  - Component style: shadcn-style utility components
  - Charting: Recharts for dashboard visualization

  ## What this project is for

  - This is mainly a presentation/demo app.
  - The survey page collects answers in the browser state only.
  - The results page currently shows mock data, not live backend data.
  - It is not connected to a real-time data source, so it is not up-to-date by itself.

  ## Note on data and limitations

  - The app does not currently save survey responses to a database.
  - There is no live dashboard sync or automatic weekly update.
  - Data shown on the dashboard is static example data for demonstration.
  - To enable true persistence and up-to-date reporting, connect a backend such as Supabase.

  ## Age range support

  - An age range question has been added to the survey.
  - Most respondents are expected to be women aged 38-50.

  ## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.
  