'use client'

import { useState, useEffect } from 'react'

export default function Home() {
  const [routines, setRoutines] = useState([])
  const [newRoutine, setNewRoutine] = useState('')
  const [date, setDate] = useState('')

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0]
    setDate(today)

    const saved = localStorage.getItem(`routines-${today}`)
    if (saved) {
      setRoutines(JSON.parse(saved))
    } else {
      const defaultRoutines = [
        { id: 1, name: 'Morning Meditation', completed: false, time: '07:00' },
        { id: 2, name: 'Workout', completed: false, time: '08:00' },
        { id: 3, name: 'Breakfast', completed: false, time: '09:00' },
        { id: 4, name: 'Work Session', completed: false, time: '10:00' },
        { id: 5, name: 'Lunch Break', completed: false, time: '13:00' },
        { id: 6, name: 'Afternoon Walk', completed: false, time: '17:00' },
        { id: 7, name: 'Dinner', completed: false, time: '19:00' },
        { id: 8, name: 'Evening Reading', completed: false, time: '21:00' },
      ]
      setRoutines(defaultRoutines)
    }
  }, [])

  useEffect(() => {
    if (routines.length > 0) {
      localStorage.setItem(`routines-${date}`, JSON.stringify(routines))
    }
  }, [routines, date])

  const toggleRoutine = (id) => {
    setRoutines(routines.map(r =>
      r.id === id ? { ...r, completed: !r.completed } : r
    ))
  }

  const addRoutine = () => {
    if (newRoutine.trim()) {
      const newId = Math.max(...routines.map(r => r.id), 0) + 1
      setRoutines([...routines, {
        id: newId,
        name: newRoutine,
        completed: false,
        time: new Date().toTimeString().slice(0, 5)
      }])
      setNewRoutine('')
    }
  }

  const deleteRoutine = (id) => {
    setRoutines(routines.filter(r => r.id !== id))
  }

  const completedCount = routines.filter(r => r.completed).length
  const progress = routines.length > 0 ? (completedCount / routines.length) * 100 : 0

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <header style={styles.header}>
          <h1 style={styles.title}>Daily Routine</h1>
          <div style={styles.date}>{new Date(date).toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })}</div>
        </header>

        <div style={styles.progressSection}>
          <div style={styles.progressBar}>
            <div style={{...styles.progressFill, width: `${progress}%`}}></div>
          </div>
          <div style={styles.progressText}>{completedCount} / {routines.length} completed</div>
        </div>

        <div style={styles.routineList}>
          {routines.map(routine => (
            <div key={routine.id} style={styles.routineItem}>
              <div style={styles.routineLeft}>
                <input
                  type="checkbox"
                  checked={routine.completed}
                  onChange={() => toggleRoutine(routine.id)}
                  style={styles.checkbox}
                />
                <span style={routine.completed ? styles.completedText : styles.routineText}>
                  {routine.name}
                </span>
              </div>
              <div style={styles.routineRight}>
                <span style={styles.time}>{routine.time}</span>
                <button
                  onClick={() => deleteRoutine(routine.id)}
                  style={styles.deleteBtn}
                >×</button>
              </div>
            </div>
          ))}
        </div>

        <div style={styles.addSection}>
          <input
            type="text"
            value={newRoutine}
            onChange={(e) => setNewRoutine(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addRoutine()}
            placeholder="Add new routine..."
            style={styles.input}
          />
          <button onClick={addRoutine} style={styles.addBtn}>+</button>
        </div>
      </div>
    </div>
  )
}

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  card: {
    background: 'white',
    borderRadius: '16px',
    padding: '32px',
    maxWidth: '600px',
    width: '100%',
    boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
  },
  header: {
    marginBottom: '24px',
    textAlign: 'center',
  },
  title: {
    margin: '0 0 8px 0',
    fontSize: '32px',
    fontWeight: '700',
    color: '#1a1a1a',
  },
  date: {
    color: '#666',
    fontSize: '14px',
  },
  progressSection: {
    marginBottom: '32px',
  },
  progressBar: {
    width: '100%',
    height: '8px',
    background: '#e0e0e0',
    borderRadius: '4px',
    overflow: 'hidden',
    marginBottom: '8px',
  },
  progressFill: {
    height: '100%',
    background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
    transition: 'width 0.3s ease',
  },
  progressText: {
    textAlign: 'center',
    fontSize: '14px',
    color: '#666',
  },
  routineList: {
    marginBottom: '24px',
  },
  routineItem: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '16px',
    marginBottom: '8px',
    background: '#f8f9fa',
    borderRadius: '8px',
    transition: 'all 0.2s',
  },
  routineLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    flex: 1,
  },
  routineRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  checkbox: {
    width: '20px',
    height: '20px',
    cursor: 'pointer',
  },
  routineText: {
    fontSize: '16px',
    color: '#1a1a1a',
  },
  completedText: {
    fontSize: '16px',
    color: '#999',
    textDecoration: 'line-through',
  },
  time: {
    fontSize: '14px',
    color: '#666',
    fontFamily: 'monospace',
  },
  deleteBtn: {
    background: 'transparent',
    border: 'none',
    fontSize: '24px',
    color: '#999',
    cursor: 'pointer',
    padding: '0 8px',
    lineHeight: '1',
  },
  addSection: {
    display: 'flex',
    gap: '8px',
  },
  input: {
    flex: 1,
    padding: '12px 16px',
    border: '2px solid #e0e0e0',
    borderRadius: '8px',
    fontSize: '16px',
    outline: 'none',
  },
  addBtn: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    padding: '12px 24px',
    fontSize: '24px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
}
