import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { getTasks, createTask, updateTask, deleteTask } from '../services/api'
import TaskList from '../components/TaskList'
import TaskForm from '../components/TaskForm'
import Header from '../components/Header'
import './Dashboard.css'

function Dashboard() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [filter, setFilter] = useState('All')

  useEffect(() => {
    fetchTasks()
  }, [])

  const fetchTasks = async () => {
    try {
      setLoading(true)
      const data = await getTasks()
      setTasks(data)
      setError('')
    } catch (err) {
      setError('Failed to fetch tasks')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateTask = async (taskData) => {
    try {
      const newTask = await createTask(taskData)
      setTasks([newTask, ...tasks])
      setShowForm(false)
      setError('')
    } catch (err) {
      setError('Failed to create task')
      throw err
    }
  }

  const handleUpdateTask = async (id, taskData) => {
    try {
      const updatedTask = await updateTask(id, taskData)
      setTasks(tasks.map(task => task._id === id ? updatedTask : task))
      setEditingTask(null)
      setShowForm(false)
      setError('')
    } catch (err) {
      setError('Failed to update task')
      throw err
    }
  }

  const handleDeleteTask = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return
    }

    try {
      await deleteTask(id)
      setTasks(tasks.filter(task => task._id !== id))
      setError('')
    } catch (err) {
      setError('Failed to delete task')
    }
  }

  const handleEditClick = (task) => {
    setEditingTask(task)
    setShowForm(true)
  }

  const handleCancelForm = () => {
    setShowForm(false)
    setEditingTask(null)
  }

  const filteredTasks = filter === 'All' 
    ? tasks 
    : tasks.filter(task => task.status === filter)

  const taskStats = {
    total: tasks.length,
    todo: tasks.filter(t => t.status === 'Todo').length,
    inProgress: tasks.filter(t => t.status === 'In Progress').length,
    done: tasks.filter(t => t.status === 'Done').length
  }

  return (
    <div className="dashboard">
      <Header />
      
      <div className="dashboard-content">
        <div className="dashboard-header">
          <h2>My Tasks</h2>
          <button 
            className="btn-primary"
            onClick={() => setShowForm(true)}
          >
            + Add Task
          </button>
        </div>

        {error && <div className="error-message">{error}</div>}

        <div className="stats-container">
          <div className="stat-card">
            <h3>{taskStats.total}</h3>
            <p>Total Tasks</p>
          </div>
          <div className="stat-card todo">
            <h3>{taskStats.todo}</h3>
            <p>To Do</p>
          </div>
          <div className="stat-card in-progress">
            <h3>{taskStats.inProgress}</h3>
            <p>In Progress</p>
          </div>
          <div className="stat-card done">
            <h3>{taskStats.done}</h3>
            <p>Done</p>
          </div>
        </div>

        <div className="filter-buttons">
          {['All', 'Todo', 'In Progress', 'Done'].map(status => (
            <button
              key={status}
              className={`filter-btn ${filter === status ? 'active' : ''}`}
              onClick={() => setFilter(status)}
            >
              {status}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="loading">Loading tasks...</div>
        ) : (
          <TaskList
            tasks={filteredTasks}
            onEdit={handleEditClick}
            onDelete={handleDeleteTask}
            onUpdateStatus={handleUpdateTask}
          />
        )}
      </div>

      {showForm && (
        <TaskForm
          task={editingTask}
          onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
          onCancel={handleCancelForm}
        />
      )}
    </div>
  )
}

export default Dashboard
