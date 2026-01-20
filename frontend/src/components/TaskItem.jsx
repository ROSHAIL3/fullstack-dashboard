import './TaskItem.css'

function TaskItem({ task, onEdit, onDelete, onUpdateStatus }) {
  const statusColors = {
    'Todo': '#f59e0b',
    'In Progress': '#3b82f6',
    'Done': '#10b981'
  }

  const priorityColors = {
    'Low': '#6b7280',
    'Medium': '#f59e0b',
    'High': '#ef4444'
  }

  const handleStatusChange = (e) => {
    onUpdateStatus(task._id, { ...task, status: e.target.value })
  }

  const formatDate = (date) => {
    if (!date) return ''
    return new Date(date).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    })
  }

  return (
    <div className="task-item">
      <div className="task-header">
        <div className="task-title-section">
          <h3>{task.title}</h3>
          <div className="task-badges">
            <span 
              className="badge status-badge"
              style={{ backgroundColor: statusColors[task.status] }}
            >
              {task.status}
            </span>
            <span 
              className="badge priority-badge"
              style={{ backgroundColor: priorityColors[task.priority] }}
            >
              {task.priority}
            </span>
          </div>
        </div>
        <div className="task-actions">
          <button 
            className="btn-icon btn-edit"
            onClick={() => onEdit(task)}
            title="Edit task"
          >
            ✏️
          </button>
          <button 
            className="btn-icon btn-delete"
            onClick={() => onDelete(task._id)}
            title="Delete task"
          >
            🗑️
          </button>
        </div>
      </div>

      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      <div className="task-footer">
        <div className="task-meta">
          {task.dueDate && (
            <span className="due-date">📅 {formatDate(task.dueDate)}</span>
          )}
          <span className="created-date">
            Created: {formatDate(task.createdAt)}
          </span>
        </div>
        <div className="status-selector">
          <label>Status:</label>
          <select 
            value={task.status}
            onChange={handleStatusChange}
            className="status-select"
          >
            <option value="Todo">Todo</option>
            <option value="In Progress">In Progress</option>
            <option value="Done">Done</option>
          </select>
        </div>
      </div>
    </div>
  )
}

export default TaskItem
