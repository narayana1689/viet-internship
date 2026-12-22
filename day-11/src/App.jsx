
import { useState, useEffect } from "react";
import Header from "./components/Header";
import StudentCard from "./components/StudentCard";
import "./App.css";

const initialStudents = [
    {
        id: 1,
        name: "Student One",
        branch: "CSE",
        year: "Final Year",
        skills: ["HTML", "CSS", "JavaScript", "React"],
        projects: 3
    },
    {
        id: 2,
        name: "Student Two",
        branch: "IT",
        year: "Third Year",
        skills: ["Python", "Java", "React"],
        projects: 2
    },
    {
        id: 3,
        name: "Student Three",
        branch: "ECE",
        year: "Final Year",
        skills: ["C", "Python", "HTML"],
        projects: 4
    }
];

function App() {
    // Load saved students from Local Storage
    const [students, setStudents] = useState(() => {
        try {
            const savedStudents = localStorage.getItem("students");
            return savedStudents
                ? JSON.parse(savedStudents)
                : initialStudents;
        } catch {
            return initialStudents;
        }
    });

    // Store form input values
    const [name, setName] = useState("");
    const [branch, setBranch] = useState("CSE");
    const [year, setYear] = useState("Final Year");

    // Save student data whenever students change
    useEffect(() => {
        localStorage.setItem("students", JSON.stringify(students));
    }, [students]);

    // Handle form submission
    function handleSubmit(event) {
        event.preventDefault();

        if (!name.trim()) {
            alert("Please enter the student name.");
            return;
        }

        const newStudent = {
            id: Date.now(),
            name: name.trim(),
            branch,
            year,
            skills: ["React", "JavaScript"],
            projects: 0
        };

        setStudents((previousStudents) => [
            ...previousStudents,
            newStudent
        ]);

        // Clear the form
        setName("");
        setBranch("CSE");
        setYear("Final Year");
    }

    // Delete a student
    function deleteStudent(id) {
        setStudents((previousStudents) =>
            previousStudents.filter((student) => student.id !== id)
        );
    }

    return (
        <div className="app">
            <Header />

            <main className="dashboard">
                <h2>Student Profiles</h2>

                <p className="student-count">
                    Total Students: {students.length}
                </p>

                <section className="form-section">
                    <h2>Add New Student</h2>

                    <form onSubmit={handleSubmit}>
                        <label htmlFor="studentName">Student Name</label>
                        <input
                            id="studentName"
                            type="text"
                            placeholder="Enter student name"
                            value={name}
                            onChange={(event) =>
                                setName(event.target.value)
                            }
                            required
                        />

                        <label htmlFor="branch">Branch</label>
                        <select
                            id="branch"
                            value={branch}
                            onChange={(event) =>
                                setBranch(event.target.value)
                            }
                        >
                            <option value="CSE">CSE</option>
                            <option value="IT">IT</option>
                            <option value="ECE">ECE</option>
                            <option value="EEE">EEE</option>
                            <option value="Mechanical">Mechanical</option>
                            <option value="Civil">Civil</option>
                        </select>

                        <label htmlFor="year">Year</label>
                        <select
                            id="year"
                            value={year}
                            onChange={(event) =>
                                setYear(event.target.value)
                            }
                        >
                            <option value="First Year">First Year</option>
                            <option value="Second Year">Second Year</option>
                            <option value="Third Year">Third Year</option>
                            <option value="Final Year">Final Year</option>
                        </select>

                        <button type="submit">Add Student</button>
                    </form>
                </section>

                <section className="student-section">
                    <h2>Student Details</h2>

                    <div className="student-container">
                        {students.map((student) => (
                            <StudentCard
                                key={student.id}
                                name={student.name}
                                branch={student.branch}
                                year={student.year}
                                skills={student.skills}
                                projects={student.projects}
                                onDelete={() => deleteStudent(student.id)}
                            />
                        ))}
                    </div>

                    {students.length === 0 && (
                        <p>No students available. Add a student above.</p>
                    )}
                </section>
            </main>
        </div>
    );
}

export default App;
