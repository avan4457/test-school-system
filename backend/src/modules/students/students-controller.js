const asyncHandler = require("express-async-handler");
const { getAllStudents, addNewStudent, getStudentDetail, setStudentStatus, updateStudent } = require("./students-service");

const sanitize = (val) => {
    if (val === undefined || val === null) return undefined;
    if (Array.isArray(val)) val = val[0];
    if (typeof val !== "string") return val;
    if (val.includes(",")) val = val.split(",")[0];
    if (val.includes("=")) val = val.split("=")[1];
    return val.trim();
};

const handleGetAllStudents = asyncHandler(async (req, res) => {
    const q = req.query || {};
    const className = sanitize(q.class ?? q.className);
    const section = sanitize(q.section);
    const name = sanitize(q.name);
    const rawRoll = sanitize(q.roll);
    const roll = rawRoll !== undefined && rawRoll !== "" ? Number(rawRoll) : undefined;
    const students = await getAllStudents({ className, section, name, roll });
    res.json({ students });
});

const handleAddStudent = asyncHandler(async (req, res) => {
    const payload = req.body;
    const message = await addNewStudent(payload);
    res.json(message);
});

const handleUpdateStudent = asyncHandler(async (req, res) => {
    const { id: userId } = req.params;
    const payload = req.body;
    const message = await updateStudent({ ...payload, userId });
    res.json(message);
});

const handleGetStudentDetail = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const student = await getStudentDetail(id);
    res.json(student);
});

const handleStudentStatus = asyncHandler(async (req, res) => {
    const { id: userId, status, reviewerId } = req.params;
    const message = await setStudentStatus({ userId, status, reviewerId });
    res.json(message);
});

const handleDeleteStudent = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const message = await deleteStudent(id);
    res.json(message);
});

module.exports = {
    handleGetAllStudents,
    handleGetStudentDetail,
    handleAddStudent,
    handleStudentStatus,
    handleUpdateStudent,
    handleDeleteStudent
};
