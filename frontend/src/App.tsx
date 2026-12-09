import { Analytics } from '@vercel/analytics/react';
import { AppRouter } from "@/router";

function App() {
  return (
    <>
      <AppRouter />
      <Analytics />
    </>
  );
}

export default App;
