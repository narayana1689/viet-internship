import Header from "./components/Header";
import StudentCard from "./components/StudentCard";
import "./App.css";

function App() {
    const students = [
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

    return (
        <div className="app">
            <Header />

            <main className="dashboard">
                <h2>Student Profiles</h2>

                <div className="student-container">
                    {students.map((student) => (
                        <StudentCard
                            key={student.id}
                            name={student.name}
                            branch={student.branch}
                            year={student.year}
                            skills={student.skills}
                            projects={student.projects}
                        />
                    ))}
                </div>
            </main>
        </div>
    );
}

export default App;