import { Analytics } from '@vercel/analytics/react';
import { MotionConfig } from "motion/react";
import { AppRouter } from "@/router";

function App() {
  return (
    <>
      <MotionConfig reducedMotion="user">
        <AppRouter />
      </MotionConfig>
      <Analytics />
    </>
  );
}

export default App;
