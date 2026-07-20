import React, { useState, useEffect } from 'react';

const StudentForm = ({ isOpen, onClose, onSubmit, student = null, loading = false }) => {
  const [formData, setFormData] = useState({
    name: '',
    rollNumber: '',
    department: '',
    year: '',
    email: '',
    phone: '',
  });

  const [errors, setErrors] = useState({});

  // Reset form or load student data when student/isOpen changes
  useEffect(() => {
    if (student) {
      setFormData({
        name: student.name || '',
        rollNumber: student.rollNumber || '',
        department: student.department || '',
        year: student.year || '',
        email: student.email || '',
        phone: student.phone || '',
      });
    } else {
      setFormData({
        name: '',
        rollNumber: '',
        department: '',
        year: '',
        email: '',
        phone: '',
      });
    }
    setErrors({});
  }, [student, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear validation error when user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    
    // Presence validations
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.rollNumber.trim()) newErrors.rollNumber = 'Roll number is required';
    if (!formData.department.trim()) newErrors.department = 'Department is required';
    if (!formData.year.trim()) newErrors.year = 'Academic year is required';
    
    // Email validations
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else {
      const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
      if (!emailRegex.test(formData.email)) {
        newErrors.email = 'Please enter a valid email address';
      }
    }

    // Phone validations
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else {
      const phoneRegex = /^\+?[0-9\s\-]{7,15}$/;
      if (!phoneRegex.test(formData.phone)) {
        newErrors.phone = 'Please enter a valid phone number (7-15 digits)';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  const isEditMode = !!student;

  return (
    <div 
      className="modal fade show" 
      style={{ display: 'block', backgroundColor: 'rgba(5, 5, 12, 0.75)', backdropFilter: 'blur(8px)' }}
      tabIndex="-1"
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content modal-glass-content">
          
          {/* Modal Header */}
          <div className="modal-header">
            <h5 className="modal-title font-monospace text-purple fw-bold">
              {isEditMode ? '📂 EDIT STUDENT DETAILS' : '➕ REGISTER NEW STUDENT'}
            </h5>
            <button 
              type="button" 
              className="btn-close btn-close-white-custom" 
              onClick={onClose} 
              aria-label="Close"
              disabled={loading}
            ></button>
          </div>

          <form onSubmit={handleSubmit}>
            {/* Modal Body */}
            <div className="modal-body">
              <div className="row g-3">
                
                {/* Full Name */}
                <div className="col-12">
                  <label className="form-label text-secondary small fw-bold">FULL NAME</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`form-control glass-input ${errors.name ? 'is-invalid' : ''}`}
                    placeholder="John Doe"
                    disabled={loading}
                  />
                  {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                </div>

                {/* Roll Number */}
                <div className="col-md-6">
                  <label className="form-label text-secondary small fw-bold">ROLL NUMBER</label>
                  <input
                    type="text"
                    name="rollNumber"
                    value={formData.rollNumber}
                    onChange={handleChange}
                    className={`form-control glass-input ${errors.rollNumber ? 'is-invalid' : ''}`}
                    placeholder="CS202604"
                    disabled={loading}
                  />
                  {errors.rollNumber && <div className="invalid-feedback">{errors.rollNumber}</div>}
                </div>

                {/* Department */}
                <div className="col-md-6">
                  <label className="form-label text-secondary small fw-bold">DEPARTMENT</label>
                  <input
                    type="text"
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    className={`form-control glass-input ${errors.department ? 'is-invalid' : ''}`}
                    placeholder="Computer Science"
                    disabled={loading}
                  />
                  {errors.department && <div className="invalid-feedback">{errors.department}</div>}
                </div>

                {/* Year */}
                <div className="col-md-6">
                  <label className="form-label text-secondary small fw-bold">ACADEMIC YEAR</label>
                  <select
                    name="year"
                    value={formData.year}
                    onChange={handleChange}
                    className={`form-select glass-input glass-select ${errors.year ? 'is-invalid' : ''}`}
                    disabled={loading}
                  >
                    <option value="" disabled>Select Year</option>
                    <option value="1st Year">1st Year</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year">3rd Year</option>
                    <option value="4th Year">4th Year</option>
                  </select>
                  {errors.year && <div className="invalid-feedback">{errors.year}</div>}
                </div>

                {/* Phone Number */}
                <div className="col-md-6">
                  <label className="form-label text-secondary small fw-bold">PHONE NUMBER</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`form-control glass-input ${errors.phone ? 'is-invalid' : ''}`}
                    placeholder="+1 555-0199"
                    disabled={loading}
                  />
                  {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
                </div>

                {/* Email Address */}
                <div className="col-12">
                  <label className="form-label text-secondary small fw-bold">EMAIL ADDRESS</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`form-control glass-input ${errors.email ? 'is-invalid' : ''}`}
                    placeholder="johndoe@university.edu"
                    disabled={loading}
                  />
                  {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                </div>

              </div>
            </div>

            {/* Modal Footer */}
            <div className="modal-footer d-flex gap-2">
              <button 
                type="button" 
                className="btn btn-glass-secondary px-4" 
                onClick={onClose}
                disabled={loading}
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="btn btn-glow-primary px-4 d-flex align-items-center gap-2"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                    Saving...
                  </>
                ) : (
                  <>
                    <i className="bi bi-save2"></i>
                    {isEditMode ? 'Update' : 'Register'}
                  </>
                )}
              </button>
            </div>
          </form>

        </div>
      </div>
    </div>
  );
};

export default StudentForm;
