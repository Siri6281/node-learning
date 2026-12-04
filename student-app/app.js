const studentdetails =require('./student');
const marks =require('./marks');
const attendance = require('./attendance');
const student = studentdetails();
const studentMarks =[80,93,79,95,89];
const studentAttendance = attendance.calculateAttendance(85, 15);
const total= marks.calculateTotalMarks(studentMarks);
const average = marks.calculateAverageMarks(studentMarks);
console.log("STUDENT DETAILS");
console.log("Name: "+student.name);
console.log("Age: "+student.age);
console.log("Department: "+student.department);
console.log("Roll No: "+student.rollno);
console.log("Gender: "+student.gender);
console.log("RESULTS");
console.log("Total Marks: " +total);
console.log("Average Marks: " +average);
console.log("ATTENDANCE");
console.log("Days Present: " +studentAttendance.presentDays);
console.log("Days Absent: " +studentAttendance.absentDays);
console.log("Total Working Days: " +studentAttendance.totalWorkingDays);
console.log(`Attendance Percentage: ${studentAttendance.attendancePercentage.toFixed(2)}%`);
if (studentAttendance.eligible) {
    console.log("Attendance Eligibility (75% required): Eligible");
} else {
    console.log("Attendance Eligibility (75% required): Not Eligible");
}