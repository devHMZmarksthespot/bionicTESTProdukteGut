"use client"

import { useState } from "react"

// ============================================
// Types
// ============================================

type Quadrant = "do_first" | "schedule" | "delegate" | "eliminate"

interface Task {
  id: string
  title: string
  quadrant: Quadrant
  done: boolean
  createdAt: string
}

const QUADRANT_CONFIG: Record<Quadrant, { label: string; color: string; bg: string }> = {
  do_first: { label: "Dringend & Wichtig", color: "#ef4444", bg: "#1a0505" },
  schedule: { label: "Wichtig, nicht dringend", color: "#f59e0b", bg: "#1a1205" },
  delegate: { label: "Dringend, nicht wichtig", color: "#3b82f6", bg: "#050a1a" },
  eliminate: { label: "Weder noch", color: "#6b7280", bg: "#0a0a0a" },
}

// ============================================
// Demo Data
// ============================================

const DEMO_TASKS: Task[] = [
  { id: "1", title: "Bug fix: Login-Redirect Loop", quadrant: "do_first", done: false, createdAt: "2026-02-18" },
  { id: "2", title: "API Rate Limiting implementieren", quadrant: "do_first", done: true, createdAt: "2026-02-17" },
  { id: "3", title: "Unit Tests fuer Task-Service", quadrant: "schedule", done: false, createdAt: "2026-02-18" },
  { id: "4", title: "Dokumentation aktualisieren", quadrant: "schedule", done: false, createdAt: "2026-02-16" },
  { id: "5", title: "Slack Notification Setup", quadrant: "delegate", done: false, createdAt: "2026-02-18" },
  { id: "6", title: "Meeting Notes aufbereiten", quadrant: "delegate", done: true, createdAt: "2026-02-15" },
  { id: "7", title: "Newsletter-Template anpassen", quadrant: "eliminate", done: false, createdAt: "2026-02-14" },
  { id: "8", title: "Pomodoro Timer optimieren", quadrant: "schedule", done: false, createdAt: "2026-02-18" },
]

// ============================================
// Component
// ============================================

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>(DEMO_TASKS)
  const [newTask, setNewTask] = useState("")
  const [view, setView] = useState<"matrix" | "focus">("matrix")

  function addTask() {
    if (!newTask.trim()) return
    const task: Task = {
      id: Date.now().toString(),
      title: newTask.trim(),
      quadrant: "do_first",
      done: false,
      createdAt: new Date().toISOString().split("T")[0],
    }
    setTasks([task, ...tasks])
    setNewTask("")
  }

  function toggleTask(id: string) {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  function deleteTask(id: string) {
    setTasks(tasks.filter((t) => t.id !== id))
  }

  // Top 3 undone tasks for focus mode
  const focusTasks = tasks.filter((t) => !t.done && t.quadrant === "do_first").slice(0, 3)
  const doneToday = tasks.filter((t) => t.done).length

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "2rem" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
        <div>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 700, margin: 0 }}>
            TaskFlow
          </h1>
          <p style={{ color: "#888", margin: "0.25rem 0 0", fontSize: "0.875rem" }}>
            Smart Priorisierung fuer produktive Solo-Entwickler
          </p>
        </div>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <button
            onClick={() => setView("matrix")}
            style={{
              padding: "0.5rem 1rem",
              borderRadius: 6,
              border: "1px solid #333",
              background: view === "matrix" ? "#fff" : "transparent",
              color: view === "matrix" ? "#000" : "#888",
              cursor: "pointer",
              fontSize: "0.875rem",
            }}
          >
            Matrix
          </button>
          <button
            onClick={() => setView("focus")}
            style={{
              padding: "0.5rem 1rem",
              borderRadius: 6,
              border: "1px solid #333",
              background: view === "focus" ? "#fff" : "transparent",
              color: view === "focus" ? "#000" : "#888",
              cursor: "pointer",
              fontSize: "0.875rem",
            }}
          >
            Focus
          </button>
        </div>
      </div>

      {/* Quick Add */}
      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "2rem" }}>
        <input
          placeholder="Neuer Task... (Enter zum Hinzufuegen)"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
          style={{
            flex: 1,
            padding: "0.75rem 1rem",
            borderRadius: 8,
            border: "1px solid #333",
            background: "#111",
            color: "#ededed",
            fontSize: "0.875rem",
          }}
        />
        <button
          onClick={addTask}
          style={{
            padding: "0.75rem 1.5rem",
            borderRadius: 8,
            border: "none",
            background: "#fff",
            color: "#000",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          + Task
        </button>
      </div>

      {/* Matrix View */}
      {view === "matrix" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          {(Object.keys(QUADRANT_CONFIG) as Quadrant[]).map((q) => (
            <div
              key={q}
              style={{
                border: `1px solid ${QUADRANT_CONFIG[q].color}33`,
                borderRadius: 12,
                padding: "1rem",
                background: QUADRANT_CONFIG[q].bg,
                minHeight: 200,
              }}
            >
              <h3 style={{ color: QUADRANT_CONFIG[q].color, fontSize: "0.875rem", fontWeight: 600, margin: "0 0 1rem" }}>
                {QUADRANT_CONFIG[q].label}
              </h3>
              {tasks
                .filter((t) => t.quadrant === q)
                .map((task) => (
                  <div
                    key={task.id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      padding: "0.5rem",
                      borderRadius: 6,
                      marginBottom: "0.25rem",
                      background: "#ffffff08",
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={task.done}
                      onChange={() => toggleTask(task.id)}
                      style={{ cursor: "pointer" }}
                    />
                    <span
                      style={{
                        flex: 1,
                        fontSize: "0.875rem",
                        textDecoration: task.done ? "line-through" : "none",
                        color: task.done ? "#555" : "#ededed",
                      }}
                    >
                      {task.title}
                    </span>
                    <button
                      onClick={() => deleteTask(task.id)}
                      style={{
                        background: "none",
                        border: "none",
                        color: "#555",
                        cursor: "pointer",
                        fontSize: "0.75rem",
                      }}
                    >
                      x
                    </button>
                  </div>
                ))}
            </div>
          ))}
        </div>
      )}

      {/* Focus View */}
      {view === "focus" && (
        <div style={{ maxWidth: 500, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: "1.25rem", fontWeight: 600, marginBottom: "0.5rem" }}>
            Daily Focus
          </h2>
          <p style={{ color: "#888", fontSize: "0.875rem", marginBottom: "2rem" }}>
            {doneToday} von {tasks.length} Tasks heute erledigt
          </p>
          {focusTasks.length === 0 ? (
            <p style={{ color: "#555", padding: "3rem 0" }}>
              Keine dringenden Tasks offen. Gute Arbeit!
            </p>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {focusTasks.map((task, i) => (
                <div
                  key={task.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "1rem",
                    padding: "1rem",
                    borderRadius: 12,
                    border: "1px solid #333",
                    background: "#111",
                    textAlign: "left",
                  }}
                >
                  <span
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      background: "#ef4444",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 700,
                      fontSize: "0.875rem",
                      flexShrink: 0,
                    }}
                  >
                    {i + 1}
                  </span>
                  <span style={{ flex: 1, fontSize: "0.875rem" }}>{task.title}</span>
                  <button
                    onClick={() => toggleTask(task.id)}
                    style={{
                      padding: "0.5rem 1rem",
                      borderRadius: 6,
                      border: "1px solid #333",
                      background: "transparent",
                      color: "#ededed",
                      cursor: "pointer",
                      fontSize: "0.75rem",
                    }}
                  >
                    Erledigt
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Footer */}
      <div style={{ marginTop: "3rem", textAlign: "center", color: "#555", fontSize: "0.75rem" }}>
        TaskFlow v1.0.0 — Erstellt via Bionic Platform
      </div>
    </div>
  )
}
