import React from "react";

// Example students data
const students = [
    { id: 1, name: "Alice", grade: "A" },
    { id: 2, name: "Bob", grade: "B" },
    { id: 3, name: "Charlie", grade: "A" },
    { id: 4, name: "David", grade: "C" },
];

// Helper function to group students by grade
const groupByGrade = (students) => {
    return students.reduce((groups, student) => {
        const { grade } = student;
        if (!groups[grade]) {
            groups[grade] = [];
        }
        groups[grade].push(student);
        return groups;
    }, {});
};

const StudentGroups = () => {
    const grouped = groupByGrade(students);

    return (
        <div>
            <h2>Students Grouped by Grade</h2>
            {Object.entries(grouped).map(([grade, students]) => (
                <div key={grade}>
                    <h3>Grade {grade}</h3>
                    <ul>
                        {students.map((student) => (
                            <li key={student.id}>{student.name}</li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    );
};

export default StudentGroups;