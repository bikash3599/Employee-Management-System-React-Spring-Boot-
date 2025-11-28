import React, { useEffect, useState } from 'react'
import { deleteEmployee, listEmployees } from '../../service/EmployeeService'
import { useNavigate } from 'react-router-dom'
//import './ListEmployee.css' // optional: create this file or add rules in App.css

const ListEmployeeComponent = () => {
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // pagination state
  const [pageSize, setPageSize] = useState(7) // change to 5 if you prefer
  const [currentPage, setCurrentPage] = useState(1)

  const navigate = useNavigate()

  useEffect(() => {
    getAllEmployees()
  }, [])

  function getAllEmployees() {
    setLoading(true)
    listEmployees()
      .then((response) => {
        setEmployees(response.data || [])
        setError(null)
      })
      .catch((err) => {
        console.error(err)
        setError('Failed to load employees')
      })
      .finally(() => setLoading(false))
  }

  function addNewEmployee() {
    navigate('/add-employee')
  }
  function updateEmployee(id) {
    navigate(`/edit-employee/${id}`)
  }

  function removeEmployee(id) {
    if (!window.confirm('Are you sure you want to delete this employee?')) return
    deleteEmployee(id)
      .then(() => {
        // after delete, refresh list and ensure current page is valid
        const newTotal = employees.length - 1
        const newTotalPages = Math.max(1, Math.ceil(newTotal / pageSize))
        if (currentPage > newTotalPages) {
          setCurrentPage(newTotalPages)
        }
        getAllEmployees()
      })
      .catch((error) => {
        console.error(error)
        alert('Failed to delete. See console.')
      })
  }

  // pagination calculations
  const totalItems = employees.length
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize))
  const startIndex = (currentPage - 1) * pageSize
  const currentItems = employees.slice(startIndex, startIndex + pageSize)

  function goToPage(page) {
    if (page < 1 || page > totalPages) return
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (loading) {
    return <div className="container py-4 text-center">Loading employees...</div>
  }

  return (
    <div className="container content-wrapper" style={{ paddingBottom: '120px' }}>
      <h2 className="text-center">List of Employees</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="mb-3 d-flex justify-content-between align-items-center">
        <button className="btn btn-success" onClick={addNewEmployee}>Add Employee</button>

        <div className="d-flex align-items-center">
          <label className="me-2 mb-0">Rows per page:</label>
          <select
            value={pageSize}
            onChange={(e) => { setPageSize(Number(e.target.value)); setCurrentPage(1) }}
            className="form-select"
            style={{ width: '80px' }}
          >
            <option value={5}>5</option>
            <option value={7}>7</option>
            <option value={10}>10</option>
          </select>
        </div>
      </div>

      <div className="table-responsive">
        <table className="table table-striped table-bordered">
          <thead>
            <tr>
              <th>Employee Id</th>
              <th>Employee First Name</th>
              <th>Employee Last Name</th>
              <th>Employee Email Id</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentItems.length === 0 ? (
              <tr><td colSpan="5" className="text-center">No employees found</td></tr>
            ) : (
              currentItems.map((employee, index) => (
                <tr key={employee.id ?? startIndex + index}>
                  <td>{startIndex + index + 1}</td>
                  <td>{employee.firstName}</td>
                  <td>{employee.lastName}</td>
                  <td>{employee.email}</td>
                  <td>
                    <button
                      className="btn btn-primary me-2"
                      onClick={() => updateEmployee(employee.id)}
                      type="button"
                    >
                      Update
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={() => removeEmployee(employee.id)}
                      type="button"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination controls */}
      <div className="d-flex justify-content-between align-items-center mt-3">
        <div>
          Showing {totalItems === 0 ? 0 : startIndex + 1} - {Math.min(totalItems, startIndex + currentItems.length)} of {totalItems}
        </div>

        <nav>
          <ul className="pagination mb-0">
            <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
              <button className="page-link" onClick={() => goToPage(currentPage - 1)}>Prev</button>
            </li>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <li key={page} className={`page-item ${page === currentPage ? 'active' : ''}`}>
                <button className="page-link" onClick={() => goToPage(page)}>{page}</button>
              </li>
            ))}

            <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
              <button className="page-link" onClick={() => goToPage(currentPage + 1)}>Next</button>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  )
}

export default ListEmployeeComponent
