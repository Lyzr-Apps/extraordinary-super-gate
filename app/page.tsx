'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import { CheckCircle2, Circle, Trash2, Plus, Calendar, AlertCircle } from 'lucide-react'

interface Todo {
  id: string
  title: string
  description: string
  completed: boolean
  dueDate: string
  priority: 'low' | 'medium' | 'high'
  createdAt: string
}

interface FormData {
  title: string
  description: string
  dueDate: string
  priority: 'low' | 'medium' | 'high'
}

const PRIORITY_COLORS = {
  low: 'bg-blue-100 text-blue-800',
  medium: 'bg-yellow-100 text-yellow-800',
  high: 'bg-red-100 text-red-800'
}

export default function HomePage() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [formData, setFormData] = useState<FormData>({
    title: '',
    description: '',
    dueDate: '',
    priority: 'medium'
  })
  const [error, setError] = useState<string | null>(null)
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all')

  // Load todos from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('todos')
    if (saved) {
      try {
        setTodos(JSON.parse(saved))
      } catch (err) {
        console.error('Failed to load todos:', err)
      }
    }
  }, [])

  // Save todos to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  function handleAddTodo(e: React.FormEvent) {
    e.preventDefault()
    setError(null)

    if (!formData.title.trim()) {
      setError('Please enter a todo title')
      return
    }

    const newTodo: Todo = {
      id: Date.now().toString(),
      title: formData.title,
      description: formData.description,
      completed: false,
      dueDate: formData.dueDate,
      priority: formData.priority,
      createdAt: new Date().toISOString()
    }

    setTodos([newTodo, ...todos])
    setFormData({
      title: '',
      description: '',
      dueDate: '',
      priority: 'medium'
    })
  }

  function handleToggleTodo(id: string) {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  function handleDeleteTodo(id: string) {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  function getFilteredTodos() {
    return todos.filter(todo => {
      if (filter === 'active') return !todo.completed
      if (filter === 'completed') return todo.completed
      return true
    })
  }

  const filteredTodos = getFilteredTodos()
  const completedCount = todos.filter(t => t.completed).length
  const activeCount = todos.filter(t => !t.completed).length

  function formatDate(dateString: string) {
    if (!dateString) return ''
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }

  function isOverdue(dueDate: string, completed: boolean) {
    if (!dueDate || completed) return false
    return new Date(dueDate) < new Date()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900">Todo List</h1>
          <p className="text-gray-600 mt-1">Stay organized and track your tasks</p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <Card className="bg-white">
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">{todos.length}</p>
                <p className="text-gray-600 text-sm">Total Todos</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white">
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-600">{activeCount}</p>
                <p className="text-gray-600 text-sm">Active</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white">
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">{completedCount}</p>
                <p className="text-gray-600 text-sm">Completed</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Add Todo Form */}
        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="text-xl text-gray-900">Add New Todo</CardTitle>
            <CardDescription className="text-gray-600">Create a new task to track</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAddTodo} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title" className="text-gray-700">
                  Title *
                </Label>
                <Input
                  id="title"
                  placeholder="Enter todo title..."
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="bg-white text-gray-900"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description" className="text-gray-700">
                  Description
                </Label>
                <Textarea
                  id="description"
                  placeholder="Add any additional details..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="bg-white text-gray-900 min-h-[80px]"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="dueDate" className="text-gray-700">
                    Due Date
                  </Label>
                  <Input
                    id="dueDate"
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                    className="bg-white text-gray-900"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="priority" className="text-gray-700">
                    Priority
                  </Label>
                  <select
                    id="priority"
                    value={formData.priority}
                    onChange={(e) =>
                      setFormData({ ...formData, priority: e.target.value as 'low' | 'medium' | 'high' })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 text-sm"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
              </div>

              {error && (
                <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 p-3 rounded-lg">
                  <AlertCircle className="h-4 w-4" />
                  {error}
                </div>
              )}

              <Button type="submit" className="w-full md:w-auto">
                <Plus className="mr-2 h-4 w-4" />
                Add Todo
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Filter Buttons */}
        <div className="flex gap-2">
          <Button
            variant={filter === 'all' ? 'default' : 'outline'}
            onClick={() => setFilter('all')}
            className="text-gray-900"
          >
            All
          </Button>
          <Button
            variant={filter === 'active' ? 'default' : 'outline'}
            onClick={() => setFilter('active')}
            className="text-gray-900"
          >
            Active
          </Button>
          <Button
            variant={filter === 'completed' ? 'default' : 'outline'}
            onClick={() => setFilter('completed')}
            className="text-gray-900"
          >
            Completed
          </Button>
        </div>

        {/* Todo List */}
        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="text-xl text-gray-900">
              {filter === 'all' && 'All Todos'}
              {filter === 'active' && 'Active Todos'}
              {filter === 'completed' && 'Completed Todos'}
            </CardTitle>
            <CardDescription className="text-gray-600">
              {filteredTodos.length} {filteredTodos.length === 1 ? 'todo' : 'todos'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {filteredTodos.length === 0 ? (
              <div className="text-center py-8">
                <Circle className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">
                  {filter === 'all' && 'No todos yet. Create one to get started!'}
                  {filter === 'active' && 'No active todos. Great job!'}
                  {filter === 'completed' && 'No completed todos yet.'}
                </p>
              </div>
            ) : (
              <ScrollArea className="h-auto max-h-[600px]">
                <div className="space-y-2 pr-4">
                  {filteredTodos.map((todo) => (
                    <div
                      key={todo.id}
                      className={`p-4 border rounded-lg transition-all ${
                        todo.completed
                          ? 'bg-gray-50 border-gray-200'
                          : 'bg-white border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex gap-3">
                        <button
                          onClick={() => handleToggleTodo(todo.id)}
                          className="flex-shrink-0 mt-1 text-gray-400 hover:text-gray-600 transition-colors"
                        >
                          {todo.completed ? (
                            <CheckCircle2 className="h-5 w-5 text-green-600" />
                          ) : (
                            <Circle className="h-5 w-5" />
                          )}
                        </button>

                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <h3
                              className={`font-medium text-gray-900 ${
                                todo.completed ? 'line-through text-gray-500' : ''
                              }`}
                            >
                              {todo.title}
                            </h3>
                            <Badge className={PRIORITY_COLORS[todo.priority]}>
                              {todo.priority.charAt(0).toUpperCase() + todo.priority.slice(1)}
                            </Badge>
                            {todo.dueDate && (
                              <div
                                className={`flex items-center gap-1 text-sm ${
                                  isOverdue(todo.dueDate, todo.completed)
                                    ? 'text-red-600'
                                    : 'text-gray-500'
                                }`}
                              >
                                <Calendar className="h-3 w-3" />
                                {formatDate(todo.dueDate)}
                              </div>
                            )}
                          </div>
                          {todo.description && (
                            <p
                              className={`text-sm ${
                                todo.completed ? 'text-gray-400 line-through' : 'text-gray-600'
                              }`}
                            >
                              {todo.description}
                            </p>
                          )}
                        </div>

                        <button
                          onClick={() => handleDeleteTodo(todo.id)}
                          className="flex-shrink-0 text-gray-400 hover:text-red-600 transition-colors"
                        >
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            )}
          </CardContent>
        </Card>
      </main>

      <footer className="border-t bg-white mt-12">
        <div className="container mx-auto px-4 py-6 text-center text-gray-600 text-sm">
          Simple & Effective Todo Management
        </div>
      </footer>
    </div>
  )
}
