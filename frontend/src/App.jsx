import GrowTracker from "./pages/GrowTracker";
import { useEffect, useState } from "react";
import { toggleDark, isDark, setDark } from "./lib/theme";

import { Button } from "@/components/ui/button";

export default function App() {
  const [dark, setDarkState] = useState(false);

  // Option A: manual only. Default to light every load.
  useEffect(() => {
    setDark(false);
    setDarkState(isDark());
  }, []);

  function onToggle() {
    toggleDark();
    setDarkState(isDark());
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-5xl px-4 py-6">
        <header className="flex items-center justify-between gap-3 rounded-2xl border bg-card p-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
                Microgrow 🌱
              </h1>
              <p className="text-sm text-muted-foreground">
                Your personal microgreens grow journal.
              </p>
          </div>

          <Button variant="outline" onClick={onToggle} className="rounded-2xl">
            {dark ? "☀️ Light" : "🌙 Dark"}
          </Button>
        </header>

        <main className="mt-6">
          <GrowTracker />
        </main>
      </div>
    </div>
  );
}
