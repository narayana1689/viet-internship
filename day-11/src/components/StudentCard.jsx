
function StudentCard(props) {
    return (
        <div className="student-card">
            <h2>{props.name}</h2>

            <p><strong>Branch:</strong> {props.branch}</p>
            <p><strong>Year:</strong> {props.year}</p>

            <p><strong>Skills:</strong></p>

            <div className="skills">
                {props.skills.map((skill, index) => (
                    <span key={index} className="skill">
                        {skill}
                    </span>
                ))}
            </div>

            <p><strong>Projects:</strong> {props.projects}</p>

            <button
                className="delete-button"
                onClick={props.onDelete}
            >
                Delete Student
            </button>
        </div>
    );
}

export default StudentCard;
