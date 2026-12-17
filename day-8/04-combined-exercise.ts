
interface Course {
    courseName: string;
    duration: number;
    completed: boolean;
}

function displayCourse(course: Course): void {
    console.log("Course:", course.courseName);
    console.log("Duration:", course.duration, "months");
    console.log("Completed:", course.completed);
}

function calculateTotal(a: number, b: number): number {
    return a + b;
}

const myCourse: Course = {
    courseName: "TypeScript",
    duration: 1,
    completed: true
};

displayCourse(myCourse);

console.log("Total:", calculateTotal(100, 200));
