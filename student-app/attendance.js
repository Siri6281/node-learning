const ELIGIBILITY_THRESHOLD = 75;
function calculateAttendance(presentDays, absentDays) {
    const totalWorkingDays = presentDays+absentDays;
    if (totalWorkingDays === 0) {
        throw new Error("Total working days must be greater than zero.");
    }

    const attendancePercentage=(presentDays / totalWorkingDays) * 100;
    return {
        presentDays,
        absentDays,
        totalWorkingDays,
        attendancePercentage,
        eligible: attendancePercentage >= ELIGIBILITY_THRESHOLD
    };
}
module.exports = { calculateAttendance };
