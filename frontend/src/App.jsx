import React, { useState, useEffect, useCallback } from 'react';
import { 
  getStudents, 
  createStudent, 
  updateStudent, 
  deleteStudent 
} from './api';
import StudentList from './components/StudentList';
import StudentForm from './components/StudentForm';
import Spinner from './components/Spinner';
import AlertMessage from './components/AlertMessage';

function App() {
  const [students, setStudents] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [formLoading, setFormLoading] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [alert, setAlert] = useState(null);

  // Helper to trigger alert notification
  const triggerAlert = (message, type = 'success') => {
    setAlert({ message, type });
  };

  // Fetch student records from API
  const fetchRecords = useCallback(async (searchVal = '') => {
    setLoading(true);
    try {
      const result = await getStudents(searchVal);
      if (result.success) {
        setStudents(result.data || []);
      } else {
        triggerAlert(result.message || 'Failed to fetch students', 'danger');
      }
    } catch (error) {
      const errMsg = error.response?.data?.message || 'Error connecting to the server';
      triggerAlert(errMsg, 'danger');
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch initial records
  useEffect(() => {
    fetchRecords();
  }, [fetchRecords]);

  // Handle Search Input Change
  const handleSearchChange = (query) => {
    setSearchQuery(query);
    fetchRecords(query);
  };

  // Open Form modal in Create mode
  const handleAddClick = () => {
    setSelectedStudent(null);
    setIsFormOpen(true);
  };

  // Open Form modal in Edit mode
  const handleEditClick = (student) => {
    setSelectedStudent(student);
    setIsFormOpen(true);
  };

  // Submit Form handler (for both Add and Edit)
  const handleFormSubmit = async (formData) => {
    setFormLoading(true);
    try {
      let result;
      if (selectedStudent) {
        // Edit mode
        result = await updateStudent(selectedStudent._id, formData);
        triggerAlert(result.message || 'Student updated successfully', 'success');
      } else {
        // Create mode
        result = await createStudent(formData);
        triggerAlert(result.message || 'Student registered successfully', 'success');
      }
      setIsFormOpen(false);
      setSelectedStudent(null);
      fetchRecords(searchQuery);
    } catch (error) {
      const errMsg = error.response?.data?.message || 'Failed to save student details';
      triggerAlert(errMsg, 'danger');
    } finally {
      setFormLoading(false);
    }
  };

  // Delete Student handler
  const handleDeleteClick = async (id) => {
    setLoading(true);
    try {
      const result = await deleteStudent(id);
      triggerAlert(result.message || 'Student deleted successfully', 'success');
      fetchRecords(searchQuery);
    } catch (error) {
      const errMsg = error.response?.data?.message || 'Failed to delete student record';
      triggerAlert(errMsg, 'danger');
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      
      {/* Header Panel */}
      <div className="glass-panel p-4 mb-4 d-flex justify-content-between align-items-center flex-wrap gap-3">
        <div className="d-flex align-items-center gap-3">
          <div className="d-flex align-items-center justify-content-center bg-purple shadow rounded-3 text-white" style={{ width: '50px', height: '50px', background: 'var(--primary-glow)' }}>
            <i className="bi bi-mortarboard-fill fs-3"></i>
          </div>
          <div>
            <h2 className="brand-title mb-0">AcademyFlow</h2>
            <p className="text-secondary small mb-0 font-monospace">Student Management Hub</p>
          </div>
        </div>
        <div className="d-flex gap-2">
          <div className="text-end d-none d-sm-block">
            <div className="small text-secondary font-monospace">System Status</div>
            <div className="small text-success fw-bold d-flex align-items-center gap-1 justify-content-end">
              <span className="d-inline-block rounded-circle bg-success" style={{ width: '8px', height: '8px' }}></span>
              Connected
            </div>
          </div>
        </div>
      </div>

      {/* Floating Alert Notifications */}
      {alert && (
        <AlertMessage 
          message={alert.message} 
          type={alert.type} 
          onClose={() => setAlert(null)} 
        />
      )}

      {/* Main Content Area */}
      {loading && students.length === 0 ? (
        <div className="card glass-panel p-5">
          <Spinner message="Loading digital student registry..." />
        </div>
      ) : (
        <StudentList
          students={students}
          onEdit={handleEditClick}
          onDelete={handleDeleteClick}
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
          onAddClick={handleAddClick}
          loading={loading}
        />
      )}

      {/* Student Form Dialog */}
      <StudentForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleFormSubmit}
        student={selectedStudent}
        loading={formLoading}
      />
      
    </div>
  );
}

export default App;
