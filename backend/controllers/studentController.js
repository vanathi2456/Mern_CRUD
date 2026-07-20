import Student from '../models/studentModel.js';

// Helper to catch async errors and pass to the global error handler
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

// @desc    Get all students (with optional search by name)
// @route   GET /api/students
// @access  Public
export const getStudents = asyncHandler(async (req, res) => {
  const { search } = req.query;
  let query = {};

  if (search) {
    query = {
      name: { $regex: search, $options: 'i' }, // case-insensitive regex search
    };
  }

  const students = await Student.find(query).sort({ createdAt: -1 });
  res.status(200).json({
    success: true,
    count: students.length,
    data: students,
  });
});

// @desc    Get single student details
// @route   GET /api/students/:id
// @access  Public
export const getStudentById = asyncHandler(async (req, res) => {
  const student = await Student.findById(req.params.id);

  if (!student) {
    res.status(404);
    throw new Error('Student not found');
  }

  res.status(200).json({
    success: true,
    data: student,
  });
});

// @desc    Add a new student
// @route   POST /api/students
// @access  Public
export const createStudent = asyncHandler(async (req, res) => {
  const { name, rollNumber, department, year, email, phone } = req.body;

  // Basic manual presence validation
  if (!name || !rollNumber || !department || !year || !email || !phone) {
    res.status(400);
    throw new Error('Please fill in all required fields');
  }

  // Check if roll number already exists
  const existingRoll = await Student.findOne({ rollNumber });
  if (existingRoll) {
    res.status(400);
    throw new Error(`Roll number "${rollNumber}" is already assigned to another student`);
  }

  // Check if email already exists
  const existingEmail = await Student.findOne({ email });
  if (existingEmail) {
    res.status(400);
    throw new Error(`Email "${email}" is already registered`);
  }

  const student = await Student.create({
    name,
    rollNumber,
    department,
    year,
    email,
    phone,
  });

  res.status(201).json({
    success: true,
    message: 'Student added successfully',
    data: student,
  });
});

// @desc    Update student details
// @route   PUT /api/students/:id
// @access  Public
export const updateStudent = asyncHandler(async (req, res) => {
  const { name, rollNumber, department, year, email, phone } = req.body;

  const student = await Student.findById(req.params.id);

  if (!student) {
    res.status(404);
    throw new Error('Student not found');
  }

  // Validate duplicate roll number if changing
  if (rollNumber && rollNumber !== student.rollNumber) {
    const existingRoll = await Student.findOne({ rollNumber });
    if (existingRoll) {
      res.status(400);
      throw new Error(`Roll number "${rollNumber}" is already assigned to another student`);
    }
  }

  // Validate duplicate email if changing
  if (email && email !== student.email) {
    const existingEmail = await Student.findOne({ email });
    if (existingEmail) {
      res.status(400);
      throw new Error(`Email "${email}" is already registered`);
    }
  }

  // Apply updates
  student.name = name || student.name;
  student.rollNumber = rollNumber || student.rollNumber;
  student.department = department || student.department;
  student.year = year || student.year;
  student.email = email || student.email;
  student.phone = phone || student.phone;

  const updatedStudent = await student.save();

  res.status(200).json({
    success: true,
    message: 'Student details updated successfully',
    data: updatedStudent,
  });
});

// @desc    Delete a student
// @route   DELETE /api/students/:id
// @access  Public
export const deleteStudent = asyncHandler(async (req, res) => {
  const student = await Student.findById(req.params.id);

  if (!student) {
    res.status(404);
    throw new Error('Student not found');
  }

  await Student.findByIdAndDelete(req.params.id);

  res.status(200).json({
    success: true,
    message: 'Student record deleted successfully',
  });
});
