import { Edit, Plus, Trash2, Github } from 'lucide-react'
import React, { useState } from 'react'
import moment from 'moment'
import { Button, DatePicker, Form, Input, InputNumber, Modal } from 'antd'
import { useExpense } from './zustand/useExpense'
import { nanoid } from 'nanoid'

// Component for description with Read More / Read Less
const ExpenseDescription = ({ text, limit = 100 }) => {
  const [expanded, setExpanded] = useState(false)

  if (!text) return null

  const isLong = text.length > limit
  const displayText = !expanded && isLong ? text.slice(0, limit) + '...' : text

  return (
    <p className='text-gray-700'>
      {displayText}{' '}
      {isLong && (
        <span
          onClick={() => setExpanded(!expanded)}
          className='text-indigo-600 cursor-pointer hover:underline'
        >
          {expanded ? ' Read Less' : ' Read More'}
        </span>
      )}
    </p>
  )
}

const App = () => {
  const [form] = Form.useForm()
  const [open, setOpen] = useState(false)
  const [editId, setEditId] = useState(null)
  const [search, setSearch] = useState('')

  const { expenses, setExpense, deleteExpense, updateExpense } = useExpense()

  // Create new expense
  const createExpense = (values) => {
    values.id = nanoid()
    values.date = moment(values.date).toDate()
    setExpense(values)
    handleClose()
  }

  // Save edited expense
  const saveExpense = (values) => {
    values.date = moment(values.date).toDate()
    updateExpense(editId, values)
    handleClose()
  }

  // Close modal
  const handleClose = () => {
    setEditId(null)
    setOpen(false)
    form.resetFields()
  }

  // Edit expense
  const edit = (item) => {
    setEditId(item.id)
    item.date = moment(item.date)
    setOpen(true)
    form.setFieldsValue(item)
  }

  // Filter expenses based on search query
  const filteredExpenses = expenses.filter(
    (item) =>
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className='bg-slate-900 min-h-screen py-6 px-4 sm:px-6 lg:px-8'>
      {/* Top Navbar */}
      <div className='flex justify-end mb-6'>
        <a
          href='https://github.com/sharmasatyam121104-devloper'
          target='_blank'
          rel='noopener noreferrer'
          className='flex items-center gap-1 text-white hover:text-indigo-400 transition-colors'
        >
          <Github className='w-5 h-5' /> GitHub
        </a>
      </div>

      {/* Main Container */}
      <div className='max-w-7xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden'>
        <div className='p-6 sm:p-8 flex flex-col gap-6'>
          {/* Header */}
          <div className='flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4'>
            <h1 className='text-3xl font-bold text-gray-900'>Expense Tracker</h1>
            <button
              onClick={() => setOpen(true)}
              className='flex items-center bg-indigo-600 text-white rounded px-6 py-2.5 font-medium hover:scale-105 transition-transform duration-300'
            >
              <Plus className='w-4 h-4 mr-1' />
              Add New
            </button>
          </div>

          {/* Search */}
          <input
            type='text'
            placeholder='Search expenses...'
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className='p-3 rounded border border-gray-300 w-full focus:outline-none focus:ring-2 focus:ring-indigo-500'
          />

          {/* Expense List */}
          <div className='mt-4'>
            {/* Desktop Table */}
            <div className='hidden md:block overflow-x-auto'>
              <table className='w-full min-w-[700px]'>
                <thead className='bg-indigo-600 text-white text-left'>
                  <tr>
                    <th className='py-3 pl-4'>Title</th>
                    <th>Description</th>
                    <th>Amount</th>
                    <th>Date</th>
                    <th className='text-center'>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredExpenses.map((item, index) => (
                    <tr
                      key={index}
                      className='border-b border-gray-200 hover:bg-gray-50 transition-colors'
                    >
                      <td className='pl-4 py-3 font-medium'>{item.title}</td>
                      <td className='max-w-[250px] truncate'>{item.description}</td>
                      <td>₹{item.amount.toLocaleString()}</td>
                      <td>{moment(item.date).format('DD MMM YYYY, hh:mm A')}</td>
                      <td className='flex justify-center gap-2 py-2'>
                        <button
                          onClick={() => edit(item)}
                          className='w-8 h-8 bg-green-400 text-white flex items-center justify-center rounded hover:bg-green-500 transition-colors'
                        >
                          <Edit className='w-4 h-4' />
                        </button>
                        <button
                          onClick={() => deleteExpense(item.id)}
                          className='w-8 h-8 bg-rose-500 text-white flex items-center justify-center rounded hover:bg-rose-600 transition-colors'
                        >
                          <Trash2 className='w-4 h-4' />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filteredExpenses.length === 0 && (
                    <tr>
                      <td colSpan={5} className='text-center py-4 text-gray-500'>
                        No expenses found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className='md:hidden flex flex-col gap-4'>
              {filteredExpenses.map((item, index) => (
                <div
                  key={index}
                  className='bg-gray-50 p-4 rounded-lg shadow-md flex flex-col gap-2'
                >
                  <div className='flex justify-between items-start'>
                    <h2 className='font-bold text-lg'>{item.title}</h2>
                    <div className='flex gap-2'>
                      <button
                        onClick={() => edit(item)}
                        className='w-8 h-8 bg-green-400 text-white flex items-center justify-center rounded hover:bg-green-500 transition-colors'
                      >
                        <Edit className='w-4 h-4' />
                      </button>
                      <button
                        onClick={() => deleteExpense(item.id)}
                        className='w-8 h-8 bg-rose-500 text-white flex items-center justify-center rounded hover:bg-rose-600 transition-colors'
                      >
                        <Trash2 className='w-4 h-4' />
                      </button>
                    </div>
                  </div>

                  {/* Description with Read More */}
                  <ExpenseDescription text={item.description} limit={100} />

                  <div className='flex justify-between text-gray-800 font-medium'>
                    <span>₹{item.amount.toLocaleString()}</span>
                    <span>{moment(item.date).format('DD MMM YYYY')}</span>
                  </div>
                </div>
              ))}
              {filteredExpenses.length === 0 && (
                <p className='text-center text-gray-500 py-4'>No expenses found.</p>
              )}
            </div>
          </div>

          {/* Total Expenses */}
          <div className='flex justify-end mt-4'>
            <h2 className='text-2xl font-bold text-gray-900'>
              Total Expenses: ₹
              {filteredExpenses
                .reduce((sum, item) => sum + item.amount, 0)
                .toLocaleString()}
            </h2>
          </div>
        </div>
      </div>

      {/* Modal */}
      <Modal open={open} footer={null} onCancel={handleClose} centered>
        <Form
          layout='vertical'
          onFinish={editId ? saveExpense : createExpense}
          form={form}
        >
          <Form.Item
            label='Expense Title'
            name='title'
            rules={[{ required: true, message: 'Please enter expense title!' }]}
          >
            <Input size='large' placeholder='Expense name here' />
          </Form.Item>

          <Form.Item
            label='Description'
            name='description'
            rules={[{ required: true, message: 'Please enter description!' }]}
          >
            <Input.TextArea
              size='large'
              placeholder='Description goes here...'
              rows={4}
            />
          </Form.Item>

          <Form.Item
            label='Amount'
            name='amount'
            rules={[{ required: true, message: 'Please enter amount!' }]}
          >
            <InputNumber size='large' placeholder='Amount' className='w-full' />
          </Form.Item>

          <Form.Item
            label='Date'
            name='date'
            rules={[{ required: true, message: 'Please select a date!' }]}
          >
            <DatePicker size='large' className='w-full' />
          </Form.Item>

          <Form.Item className='text-right'>
            <Button size='large' type='primary' htmlType='submit' danger={!!editId}>
              {editId ? 'Save' : 'Submit'}
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}

export default App
