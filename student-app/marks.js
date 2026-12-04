function calculateTotalMarks(marks) {
    let total = 0;
    for (let i = 0; i < marks.length; i++) {
        total += marks[i];
    }
    return total;
}
function calculateAverageMarks(marks) {
    let total = calculateTotalMarks(marks);
    let average = total / marks.length;
    return average;
}
module.exports = {
    calculateTotalMarks,
    calculateAverageMarks
};