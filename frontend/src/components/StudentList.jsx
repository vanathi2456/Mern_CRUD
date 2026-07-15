import React, { useState } from 'react';

const StudentList = ({ 
  students, 
  onEdit, 
  onDelete, 
  searchQuery, 
  onSearchChange, 
  onAddClick,
  loading 
}) => {
  const [deleteTarget, setDeleteTarget] = useState(null);

  const handleDeleteConfirm = () => {
    if (deleteTarget) {
      onDelete(deleteTarget._id);
      setDeleteTarget(null);
    }
  };

  return (
    <div className="card glass-panel p-4">
      {/* Header and Controls Area */}
      <div className="row align-items-center mb-4 g-3">
        
        {/* Title & Count */}
        <div className="col-md-4">
          <div className="d-flex align-items-center gap-3">
            <h4 className="mb-0 fw-bold font-monospace text-uppercase" style={{ letterSpacing: '0.5px' }}>
              Student Records
            </h4>
            <span className="badge bg-purple-light text-purple rounded-pill px-3 py-2 fs-6 border border-purple-dim">
              {students.length} Total
            </span>
          </div>
        </div>

        {/* Search & Actions */}
        <div className="col-md-8">
          <div className="d-flex flex-sm-row flex-column gap-3 justify-content-md-end">
            
            {/* Search Input */}
            <div className="position-relative flex-grow-1" style={{ maxWidth: '400px' }}>
              <i className="bi bi-search text-muted position-absolute top-50 start-0 translate-middle-y ms-3"></i>
              <input
                type="text"
                className="form-control glass-input ps-5"
                placeholder="Search students by name..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
              />
              {searchQuery && (
                <button 
                  className="btn btn-link text-muted position-absolute top-50 end-0 translate-middle-y me-2 p-1"
                  onClick={() => onSearchChange('')}
                  style={{ textDecoration: 'none' }}
                >
                  <i className="bi bi-x-circle-fill"></i>
                </button>
              )}
            </div>

            {/* Add New Button */}
            <button 
              className="btn btn-glow-primary d-flex align-items-center justify-content-center gap-2"
              onClick={onAddClick}
            >
              <i className="bi bi-person-plus-fill"></i>
              Add Student
            </button>

          </div>
        </div>

      </div>

      {/* Responsive Table Container */}
      <div className="table-responsive">
        {students.length === 0 ? (
          <div className="text-center py-5">
            <i className="bi bi-people text-muted display-4 mb-3 d-block"></i>
            <h5 className="text-secondary">No Student Records Found</h5>
            <p className="text-muted small">Try adjusting your search criteria or register a new student.</p>
          </div>
        ) : (
          <table className="table custom-table">
            <thead>
              <tr>
                <th>Student Info</th>
                <th>Roll Number</th>
                <th>Academic details</th>
                <th>Contact Details</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student._id} className="pulse-hover">
                  
                  {/* Name */}
                  <td>
                    <div className="d-flex align-items-center gap-3">
                      <div className="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold shadow-sm" style={{ width: '40px', height: '40px', background: 'var(--primary-glow)' }}>
                        {student.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div className="fw-semibold text-white">{student.name}</div>
                        <div className="text-muted small">Registered: {new Date(student.createdAt).toLocaleDateString()}</div>
                      </div>
                    </div>
                  </td>

                  {/* Roll Number */}
                  <td className="font-monospace text-secondary fw-semibold">
                    {student.rollNumber}
                  </td>

                  {/* Department & Year */}
                  <td>
                    <div className="d-flex flex-column gap-1">
                      <div>
                        <span className="badge-glass-dept">{student.department}</span>
                      </div>
                      <div>
                        <span className="badge-glass-year">{student.year}</span>
                      </div>
                    </div>
                  </td>

                  {/* Email & Phone */}
                  <td>
                    <div className="d-flex flex-column gap-1">
                      <span className="small text-white">
                        <i className="bi bi-envelope text-muted me-2"></i>
                        {student.email}
                      </span>
                      <span className="small text-secondary">
                        <i className="bi bi-telephone text-muted me-2"></i>
                        {student.phone}
                      </span>
                    </div>
                  </td>

                  {/* Actions */}
                  <td className="text-end">
                    <div className="d-inline-flex gap-2">
                      <button
                        className="action-btn edit"
                        title="Edit Student"
                        onClick={() => onEdit(student)}
                        disabled={loading}
                      >
                        <i className="bi bi-pencil-square"></i>
                      </button>
                      <button
                        className="action-btn delete"
                        title="Delete Student"
                        onClick={() => setDeleteTarget(student)}
                        disabled={loading}
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </div>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Delete Confirmation Modal Overlay */}
      {deleteTarget && (
        <div 
          className="modal fade show" 
          style={{ display: 'block', backgroundColor: 'rgba(5, 5, 12, 0.8)', backdropFilter: 'blur(8px)' }}
          tabIndex="-1"
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content modal-glass-content border-danger">
              
              <div className="modal-header border-bottom-0">
                <h5 className="modal-title text-danger fw-bold font-monospace">
                  ⚠️ CONFIRM DELETION
                </h5>
                <button 
                  type="button" 
                  className="btn-close btn-close-white-custom" 
                  onClick={() => setDeleteTarget(null)}
                ></button>
              </div>

              <div className="modal-body text-center py-4">
                <i className="bi bi-exclamation-octagon text-danger display-4 mb-3 d-block"></i>
                <h5 className="text-white mb-2">Delete Student Record?</h5>
                <p className="text-secondary mb-0">
                  Are you sure you want to permanently delete the profile of <strong className="text-white">{deleteTarget.name}</strong> (Roll: {deleteTarget.rollNumber})?
                </p>
                <p className="text-danger small mt-2">This action is irreversible.</p>
              </div>

              <div className="modal-footer border-top-0 d-flex justify-content-center gap-3">
                <button 
                  type="button" 
                  className="btn btn-glass-secondary px-4" 
                  onClick={() => setDeleteTarget(null)}
                >
                  Cancel
                </button>
                <button 
                  type="button" 
                  className="btn btn-danger px-4" 
                  onClick={handleDeleteConfirm}
                >
                  Delete Record
                </button>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentList;
