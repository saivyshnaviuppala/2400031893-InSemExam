import React, { useState, useEffect } from 'react';
import './App.css'; // Import minimal custom styles if needed

// Sample list of students
const initialStudents = [
  { id: 1, name: 'Alice Johnson', isPresent: false },
  { id: 2, name: 'Bob Smith', isPresent: false },
  { id: 3, name: 'Charlie Brown', isPresent: false },
  { id: 4, name: 'Diana Prince', isPresent: false },
  { id: 5, name: 'Ethan Hunt', isPresent: false },
  { id: 6, name: 'Fiona Glenn', isPresent: false },
];

/**
 * The main application component implementing the Attendance Tracker.
 * It uses useState for student list and present count, and useEffect to keep the count updated.
 */
const App = () => {
  // State 1: The list of students, tracking their attendance status
  const [students, setStudents] = useState(initialStudents);

  // State 2: To track the count of students marked present
  const [presentCount, setPresentCount] = useState(0);

  /**
   * Effect hook to dynamically calculate the presentCount whenever the 'students' state changes.
   */
  useEffect(() => {
    // Calculate the count by filtering for students where isPresent is true
    const count = students.filter(student => student.isPresent).length;
    setPresentCount(count);
  }, [students]); // Dependency array: runs only when 'students' changes

  /**
   * Toggles the attendance status for a given student ID.
   * @param {number} studentId - The ID of the student to update.
   */
  const handleAttendanceToggle = (studentId) => {
    // Create a new array by mapping over the previous state (ensures immutability)
    setStudents(prevStudents => 
      prevStudents.map(student => {
        // Toggle the 'isPresent' status for the matching student
        if (student.id === studentId) {
          return { ...student, isPresent: !student.isPresent };
        }
        return student;
      })
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-start justify-center p-4 sm:p-8 font-inter">
      <div className="w-full max-w-lg bg-white shadow-2xl rounded-xl p-6 sm:p-8 mt-10 border border-indigo-100/50">
        
        {/* Header Section */}
        <h2 className="text-3xl font-extrabold text-indigo-700 text-center mb-2">
          Attendance Tracker
        </h2>
        <p className="text-sm text-gray-500 text-center mb-6">
          React State Management Example
        </p>

        {/* Dynamic Count Display */}
        <div className="bg-indigo-50 p-4 rounded-xl shadow-inner mb-6 flex justify-between items-center transition-all duration-300 ease-in-out">
          <span className="text-lg font-medium text-indigo-800">
            Students Present:
          </span>
          <span 
            className={`text-3xl font-bold ${presentCount === students.length ? 'text-green-600' : 'text-indigo-600'}`}
          >
            {presentCount} / {students.length}
          </span>
        </div>

        {/* Student List Section */}
        <div className="space-y-3">
          {students.map(student => (
            <div 
              key={student.id} 
              // Click the whole row to toggle attendance
              className={`flex items-center p-3 rounded-lg cursor-pointer transition-all duration-150 ease-in-out border ${student.isPresent ? 'bg-green-50 border-green-300 shadow-md' : 'bg-white border-gray-200 hover:bg-gray-100'}`}
              onClick={() => handleAttendanceToggle(student.id)}
            >
              
              {/* Checkbox */}
              <input
                type="checkbox"
                id={`student-${student.id}`}
                checked={student.isPresent}
                // Prevent click propagation from parent div when clicking the checkbox directly
                onChange={(e) => { e.stopPropagation(); handleAttendanceToggle(student.id); }}
                className="form-checkbox h-5 w-5 text-indigo-600 rounded-md border-gray-400 focus:ring-indigo-500 cursor-pointer"
              />

              {/* Student Name and Label */}
              <label 
                htmlFor={`student-${student.id}`} 
                className={`ml-4 flex-1 text-base font-medium transition-colors duration-200 ${student.isPresent ? 'text-gray-800 line-through opacity-75' : 'text-gray-900'}`}
              >
                {student.name}
              </label>

              {/* Status Badge */}
              {student.isPresent && (
                <span className="ml-auto px-3 py-1 text-xs font-semibold text-white bg-green-500 rounded-full shadow-sm">
                  Present
                </span>
              )}

            </div>
          ))}
        </div>
        
        <div className="mt-8 pt-4 border-t border-gray-200">
          <p className="text-xs text-gray-400 text-center">
            Click on any row or checkbox to record attendance.
          </p>
        </div>

      </div>
    </div>
  );
};

export default App;
