import { useEffect, useMemo, useState } from "react";
import {
  Sprout,
  Leaf,
  Beaker,
  Flame,
  Zap,
} from "lucide-react";

import {
  addGrow,
  getCropTypes,
  getGrows,
  removeGrow,
  updateGrow,
} from "../lib/growStore";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

import { Calendar, Droplets, Moon, Sparkles, CheckCircle2 } from "lucide-react";

const STATUSES = [
  "planned",
  "soaking",
  "blackout",
  "germinating",
  "growing",
  "ready",
  "harvested",
];

const STAGE_ORDER = [
  "planned",
  "soaking",
  "blackout",
  "germinating",
  "growing",
  "ready",
  "harvested",
] as const;

const STAGE_LABEL: Record<string, string> = {
  planned: "Planned",
  soaking: "Soak",
  blackout: "Blackout",
  germinating: "Germ",
  growing: "Grow",
  ready: "Ready",
  harvested: "Done",
};


function StageIcon({ status }: { status: string }) {
  const base = "h-4 w-4 text-primary";

  switch (status) {
    case "planned":
      return <Calendar className={base} />;
    case "soaking":
      return <Droplets className={`${base} animate-pulse`} />;
    case "blackout":
      return <Moon className={base} />;
    case "germinating":
      return <Sparkles className={`${base} animate-pulse`} />;
    case "growing":
      return <Leaf className={`${base} motion-safe:animate-bounce`} />;
    case "ready":
      return <CheckCircle2 className={base} />;
    case "harvested":
      return <CheckCircle2 className="h-4 w-4 text-muted-foreground" />;
    default:
      return <Leaf className={base} />;
  }
}


function CropIcon({ cropId }: { cropId: string }) {
  const props = { className: "h-4 w-4 text-primary" };

  switch (cropId) {
    case "peas":
      return <Sprout {...props} />;
    case "broccoli":
      return <Leaf {...props} />;
    case "beets":
      return <Beaker {...props} />;
    case "radish":
      return <Flame {...props} />;
    case "spicy_salad":
      return <Zap {...props} />;
    default:
      return <Sprout {...props} />;
  }
}

function todayISO() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.toISOString().slice(0, 10);
}

function addDays(dateISO, days) {
  const d = new Date(dateISO + "T00:00:00");
  d.setDate(d.getDate() + Number(days));
  return d.toISOString().slice(0, 10);
}

function daysBetween(aISO, bISO) {
  const a = new Date(aISO + "T00:00:00").getTime();
  const b = new Date(bISO + "T00:00:00").getTime();
  return Math.round((b - a) / (1000 * 60 * 60 * 24));
}

function statusBadgeVariant(status) {
  // shadcn Badge variants are: default | secondary | destructive | outline
  if (status === "ready") return "default";
  if (status === "planned") return "secondary";
  if (status === "harvested") return "outline";
  return "secondary";
}

function statusAccentClasses(status) {
  // extra color (works in light/dark)
  const base = "ring-1 ring-inset";
  switch (status) {
    case "planned":
      return `${base} ring-muted-foreground/15`;
    case "soaking":
      return `${base} ring-blue-500/20`;
    case "blackout":
      return `${base} ring-zinc-500/25`;
    case "germinating":
      return `${base} ring-amber-500/25`;
    case "growing":
      return `${base} ring-emerald-500/25`;
    case "ready":
      return `${base} ring-sky-500/25`;
    case "harvested":
      return `${base} ring-muted-foreground/10`;
    default:
      return `${base} ring-muted-foreground/10`;
  }
}

function sectionTitle(label, count) {
  return `${label} (${count})`;
}
function StageTimeline({
  status,
  onChange,
}: {
  status: string;
  onChange: (nextStatus: string) => void;
}) {
  const idx = STAGE_ORDER.indexOf(status as any);
  const currentIndex = idx === -1 ? 0 : idx;

  return (
    <div className="mt-3">
      <div className="flex items-center">
        {STAGE_ORDER.map((s, i) => {
          const done = i < currentIndex;
          const current = i === currentIndex;
          const upcoming = i > currentIndex;

          return (
            <div key={s} className="flex flex-1 items-center">
              {/* Dot + label */}
              <button
                type="button"
                onClick={() => onChange(s)}
                className={[
                  "group flex flex-col items-center",
                  "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                  "ring-offset-background rounded-md",
                ].join(" ")}
                title={`Set stage: ${STAGE_LABEL[s]}`}
              >
                <div
                  className={[
                    "h-3 w-3 rounded-full border transition-transform",
                    "group-hover:scale-110",
                    done && "bg-primary border-primary",
                    current &&
                    "bg-primary border-primary ring-4 ring-primary/20 motion-safe:animate-pulse",
                    upcoming && "bg-background border-muted-foreground/30",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                />

                <div
                  className={[
                    "mt-1 text-[10px] leading-none transition-colors",
                    done && "text-muted-foreground",
                    current && "text-foreground font-semibold",
                    upcoming && "text-muted-foreground/70 group-hover:text-muted-foreground",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  {STAGE_LABEL[s]}
                </div>
              </button>

              {/* Connector line (not after last) */}
              {i !== STAGE_ORDER.length - 1 && (
                <div
                  className={[
                    "mx-2 h-[2px] flex-1 rounded-full",
                    done || current ? "bg-primary/70" : "bg-muted",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                />
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-2 text-[11px] text-muted-foreground">
        Tip: click a stage dot to update the grow.
      </div>
    </div>
  );
}

function startOfWeekISO(dateISO: string) {
  const d = new Date(dateISO + "T00:00:00");
  const day = d.getDay(); // 0=Sun .. 6=Sat
  const diff = (day + 6) % 7; // make Monday start
  d.setDate(d.getDate() - diff);
  return d.toISOString().slice(0, 10);
}

function addDaysISO(dateISO: string, days: number) {
  return addDays(dateISO, days); // uses your existing addDays helper
}

function formatDayLabel(dateISO: string) {
  const d = new Date(dateISO + "T00:00:00");
  return d.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
}

function WeeklyCalendar({ grows }: { grows: any[] }) {
  const today = todayISO();
  const weekStart = startOfWeekISO(today);

  const days = Array.from({ length: 7 }, (_, i) => addDaysISO(weekStart, i));

  function isBefore(aISO: string, bISO: string) {
    return aISO < bISO; // ISO YYYY-MM-DD string compare works
  }
  const itemsByDay: Record<string, { type: "start" | "harvest"; grow: any }[]> = {};
  for (const day of days) itemsByDay[day] = [];

  for (const g of grows) {
    // Planned start
    if (g.planned_start_date && itemsByDay[g.planned_start_date]) {
      itemsByDay[g.planned_start_date].push({ type: "start", grow: g });
    }

    // Expected harvest
    if (g.expected_harvest_date) {
      const overdue =
        g.status !== "harvested" && isBefore(g.expected_harvest_date, today);

      // If overdue, show it on TODAY (not the old date)
      const key = overdue ? today : g.expected_harvest_date;

      if (itemsByDay[key]) {
        itemsByDay[key].push({
          type: overdue ? "overdue" : "harvest",
          grow: g,
        } as any);
      }
    }
  }


  return (
    <Card className="rounded-2xl">
      <CardHeader>
        <CardTitle className="text-lg">This week</CardTitle>
        <CardDescription>
          Planned starts and expected harvests for the current week.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-7">
          {days.map((day) => {
            const isToday = day === today;
            const items = (itemsByDay[day] ?? []).slice().sort((a, b) => {
              const rank = (t: any) => (t.type === "overdue" ? 0 : t.type === "harvest" ? 1 : 2);
              return rank(a) - rank(b);
            });

            return (
              <div
                key={day}
                className={[
                  "rounded-2xl border p-3",
                  isToday ? "border-primary/40 bg-primary/5" : "bg-card",
                ].join(" ")}
              >
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold">{formatDayLabel(day)}</div>
                  {isToday && <Badge className="rounded-xl">Today</Badge>}
                </div>

                <div className="mt-2 space-y-2">
                  {items.length === 0 ? (
                    <div className="text-xs text-muted-foreground">No events</div>
                  ) : (
                    items.map((it, idx) => (
                      <div
                        className={[
                          "rounded-xl border p-2",
                          it.type === "overdue"
                            ? "border-destructive/30 bg-destructive/10"
                            : "bg-background/50",
                        ].join(" ")}
                      >

                        <div className="flex items-center justify-between gap-2">
                          <div className="truncate text-xs font-medium">
                            {it.grow.crop_name}
                          </div>
                          <Badge
                            variant={
                              it.type === "overdue"
                                ? "destructive"
                                : it.type === "harvest"
                                  ? "default"
                                  : "secondary"
                            }
                            className="rounded-xl"
                          >
                            {it.type === "overdue"
                              ? "Overdue"
                              : it.type === "harvest"
                                ? "Harvest"
                                : "Start"}
                          </Badge>

                        </div>
                        <div className="mt-1 text-[11px] text-muted-foreground truncate">
                          {it.grow.location}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-3 text-xs text-muted-foreground">
          Tip: this view updates automatically as you change stages and dates.
        </div>
      </CardContent>
    </Card>
  );
}



export default function GrowTracker() {
  const [crops] = useState(() => getCropTypes());

  const cropMap = useMemo(
    () => Object.fromEntries(crops.map((c) => [c.id, c])),
    [crops]
  );

  const [cropId, setCropId] = useState(crops[0]?.id ?? "peas");
  const selectedCrop = cropMap[cropId];

  const [grows, setGrowsState] = useState([]);
  useEffect(() => setGrowsState(getGrows()), []);

  // New grow form state
  const [location, setLocation] = useState("Tray 1");
  const [plannedStart, setPlannedStart] = useState(todayISO());
  const [startNow, setStartNow] = useState(false);
  const [photoUrl, setPhotoUrl] = useState("");

  function refresh() {
    setGrowsState(getGrows());
  }

  function createGrow(e) {
    e.preventDefault();
    const crop = cropMap[cropId];
    const id = crypto.randomUUID ? crypto.randomUUID() : String(Date.now());

    const planned_start_date = plannedStart;
    const started_at = startNow ? plannedStart : null;
    const expected_harvest_date = started_at
      ? addDays(started_at, crop.days)
      : null;

    addGrow({
      id,
      crop_id: cropId,
      crop_name: crop.name,
      days_to_harvest: crop.days,
      location: location.trim() || "Unassigned",
      status: startNow ? "soaking" : "planned",
      planned_start_date,
      started_at,
      expected_harvest_date,
      created_at: new Date().toISOString(),
      notes: "",
      photo_url: photoUrl.trim() || "",
      image_url: selectedCrop?.image_url || "",
    });

    refresh();
    setPhotoUrl("");
    setPhotoOk(true);
  }

  function startGrow(g) {
    const started_at = todayISO();
    updateGrow(g.id, {
      status: "soaking",
      started_at,
      expected_harvest_date: addDays(started_at, g.days_to_harvest),
    });
    refresh();
  }

  function setStatus(g, status) {
    const patch = { status };
    if (status === "harvested") patch.harvested_at = new Date().toISOString();
    updateGrow(g.id, patch);
    refresh();
  }

  function delGrow(g) {
    removeGrow(g.id);
    refresh();
  }

  const planned = grows.filter((g) => g.status === "planned");
  const active = grows.filter(
    (g) => g.status !== "planned" && g.status !== "harvested"
  );
  const harvested = grows.filter((g) => g.status === "harvested");
  const todayActions = getTodayActions(grows);

  function getTodayActions(grows: any[]) {
    const today = todayISO();

    return grows.flatMap((g) => {
      const actions = [];

      if (g.status === "planned" && g.planned_start_date === today) {
        actions.push({
          id: `${g.id}-start`,
          type: "start",
          label: `Start ${g.crop_name}`,
          grow: g,
        });
      }

      if (
        g.status !== "harvested" &&
        g.expected_harvest_date &&
        g.expected_harvest_date <= today
      ) {
        actions.push({
          id: `${g.id}-harvest`,
          type: "harvest",
          label:
            g.expected_harvest_date < today
              ? `Harvest ${g.crop_name} (overdue)`
              : `Harvest ${g.crop_name}`,
          grow: g,
        });
      }

      return actions;
    });
  }

  function GrowCard({ g }) {
    const isPlanned = g.status === "planned";
    const isActive = !isPlanned && g.status !== "harvested";

    let subtitle = "";
    if (isPlanned) {
      subtitle = `Planned start: ${g.planned_start_date}`;
    } else if (isActive && g.started_at) {
      const day = Math.max(0, 1 + daysBetween(g.started_at, todayISO()));
      subtitle = `Day ${day} of ${g.days_to_harvest} • Started: ${g.started_at}`;
    }

    let countdownText = null;
    let progressValue = null;

    if (isActive && g.started_at) {
      const day = Math.max(0, 1 + daysBetween(g.started_at, todayISO()));
      progressValue = Math.min(100, Math.round((day / g.days_to_harvest) * 100));
    }

    if (isActive && g.expected_harvest_date) {
      const d = daysBetween(todayISO(), g.expected_harvest_date);
      countdownText =
        d >= 0 ? `Harvest in ${d} day(s)` : `Past harvest by ${Math.abs(d)} day(s)`;
    }

    return (
      <Card className={`group rounded-2xl ${statusAccentClasses(g.status)}`}>

        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <CardTitle className="flex flex-wrap items-center gap-2 text-lg">
                {g.image_url && (
                  <img
                    src={g.image_url}
                    alt=""
                    className="h-8 w-8 rounded-xl border object-cover"
                    loading="lazy"
                  />
                )}
                <span className="truncate">{g.crop_name}</span>
                <Badge variant={statusBadgeVariant(g.status)} className="capitalize">
                  {g.status}
                </Badge>
              </CardTitle>

              <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                <span className="font-medium text-foreground/80">{g.location}</span>
                <span>•</span>
                <StageIcon status={g.status} />
                <span className="capitalize">{g.status}</span>
                <span>•</span>
                <span>Target: {g.days_to_harvest} days</span>
              </div>


            </div>

            <div className="flex shrink-0 flex-col gap-2">
              {isPlanned && (
                <Button
                  variant="outline"
                  className="rounded-2xl"
                  onClick={() => startGrow(g)}
                >
                  Start today
                </Button>
              )}
              <Button
                variant="ghost"
                className="rounded-2xl text-destructive hover:text-destructive"
                onClick={() => delGrow(g)}
                title="Delete grow"
              >
                Delete
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="pt-0">
          {countdownText && (
            <div className="text-sm font-semibold">{countdownText}</div>
          )}

          {progressValue != null && (
            <div className="mt-3">
              <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground">
                <span>Progress</span>
                <span>{progressValue}%</span>
              </div>
              <Progress value={progressValue} />
            </div>
          )}

          {g.status !== "planned" && <StageTimeline
            status={g.status}
            onChange={(next) => {
              if (next === "harvested") {
                if (!confirm(`Mark "${g.crop_name}" as harvested?`)) return;
              }
              setStatus(g, next);
            }}
          />}

          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-xs text-muted-foreground">
              Target: {g.days_to_harvest} days
              {g.expected_harvest_date ? ` • Harvest: ${g.expected_harvest_date}` : ""}
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">Status</span>
              <Select value={g.status} onValueChange={(v) => setStatus(g, v)}>
                <SelectTrigger className="h-9 w-[180px] rounded-2xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {STATUSES.map((s) => (
                    <SelectItem key={s} value={s} className="capitalize">
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">

      {/* Today */}
      {todayActions.length > 0 && (
        <Card className="rounded-2xl border-primary/30 bg-primary/5">
          <CardHeader>
            <CardTitle className="text-lg">Today 🌱</CardTitle>
            <CardDescription>
              Things that need your attention today.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {todayActions.map((a) => (
              <div
                key={a.id}
                className="flex items-center justify-between gap-3 rounded-xl border bg-card p-3"
              >
                <div className="text-sm font-medium">
                  {a.label}
                </div>

                {a.type === "start" && (
                  <Button
                    size="sm"
                    className="rounded-xl"
                    onClick={() => startGrow(a.grow)}
                  >
                    Start
                  </Button>
                )}

                {a.type === "harvest" && (
                  <Button
                    size="sm"
                    variant="outline"
                    className="rounded-xl"
                    onClick={() => setStatus(a.grow, "harvested")}
                  >
                    Harvest
                  </Button>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      )}
      <WeeklyCalendar grows={grows} />

      {/* New grow */}
      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle className="text-lg">New grow</CardTitle>
          <CardDescription>
            Plan next week’s tray, or start one now and track stages.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={createGrow}
            className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5"
          >
            <div className="space-y-2">
              <div className="text-xs font-medium text-muted-foreground">Photo URL (optional)</div>

              <Input
                className="rounded-2xl"
                value={photoUrl}
                onChange={(e) => {
                  setPhotoUrl(e.target.value);
                  setPhotoOk(true);
                }}
                placeholder="/photos/broccoli.png"
              />

              {selectedCrop?.image_url && (
                <div className="overflow-hidden rounded-2xl border bg-card">
                  <img
                    src={selectedCrop.image_url}
                    alt={selectedCrop.name}
                    className="h-20 w-full object-cover"
                    loading="lazy"
                  />
                </div>
              )}

              {photoUrl?.trim() && (
                <div className="overflow-hidden rounded-2xl border bg-card">
                  <img
                    src={photoUrl}
                    alt="Preview"
                    className="h-20 w-full object-cover"
                    onError={() => setPhotoOk(false)}
                  />
                  {!photoOk && (
                    <div className="p-2 text-xs text-destructive">
                      Image not found. Check filename + that it lives in <span className="font-mono">public/photos</span>.
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="space-y-2">
              <div className="text-xs font-medium text-muted-foreground">Crop</div>
              <Select value={cropId} onValueChange={setCropId}>
                <SelectTrigger className="rounded-2xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {crops.map((c) => (
                    <SelectItem key={c.id} value={c.id}>
                      {c.name} ({c.days} days)
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-medium text-muted-foreground">Location</div>
              <Input
                className="rounded-2xl"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Tray 1 / Rack A - Tray 2"
              />
            </div>

            <div className="space-y-2">
              <div className="text-xs font-medium text-muted-foreground">
                Planned start date
              </div>
              <Input
                className="rounded-2xl"
                type="date"
                value={plannedStart}
                onChange={(e) => setPlannedStart(e.target.value)}
              />
            </div>

            <label className="flex items-center gap-2 pt-6 text-sm">
              <input
                type="checkbox"
                className="h-4 w-4"
                checked={startNow}
                onChange={(e) => setStartNow(e.target.checked)}
              />
              Start immediately
            </label>

            <div className="pt-5 lg:pt-6 lg:col-span-2">
              <Button type="submit" className="w-full rounded-2xl">
                Create grow
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Active */}
      <section className="space-y-3">
        <div className="flex items-baseline justify-between">
          <h2 className="text-lg font-bold">
            {sectionTitle("Active grows", active.length)}
          </h2>
        </div>
        <div className="grid gap-3">
          {active.length ? (
            active.map((g) => <GrowCard key={g.id} g={g} />)
          ) : (
            <div className="text-sm text-muted-foreground">
              No active grows yet.
            </div>
          )}
        </div>
      </section>

      {/* Planned */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold">
          {sectionTitle("Planned grows", planned.length)}
        </h2>
        <div className="grid gap-3">
          {planned.length ? (
            planned.map((g) => <GrowCard key={g.id} g={g} />)
          ) : (
            <div className="text-sm text-muted-foreground">
              Nothing planned yet.
            </div>
          )}
        </div>
      </section>

      {/* Harvested */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold">
          {sectionTitle("Harvested", harvested.length)}
        </h2>
        <div className="grid gap-3">
          {harvested.length ? (
            harvested.map((g) => <GrowCard key={g.id} g={g} />)
          ) : (
            <div className="text-sm text-muted-foreground">
              No harvested grows yet.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}