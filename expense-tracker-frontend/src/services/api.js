import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  headers: { 'Content-Type': 'application/json' },
})

// User APIs
export const getUsers = () => api.get('/users')
export const createUser = (data) => api.post('/users', data)

// Expense APIs
export const addExpense = (userId, data) => api.post(`/expenses/${userId}`, data)
export const getExpenses = (userId) => api.get(`/expenses/${userId}`)
export const deleteExpense = (userId, expenseId) => api.delete(`/expenses/${userId}/${expenseId}`)
export const getTotalExpenses = (userId) => api.get(`/expenses/total/${userId}`)
export const getDailyExpenses = (userId) => api.get(`/expenses/daily/${userId}`)
export const getWeeklyExpenses = (userId) => api.get(`/expenses/weekly/${userId}`)
export const getMonthlyExpenses = (userId) => api.get(`/expenses/monthly/${userId}`)

export default api
