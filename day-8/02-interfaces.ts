
interface Student {
    name: string;
    age: number;
    branch: string;
    skills: string[];
    email?: string;
}

const student1: Student = {
    name: "Narayana",
    age: 21,
    branch: "CSE",
    skills: ["HTML", "CSS", "TypeScript"],
    email: "student@example.com"
};

function displayStudent(student: Student): void {
    console.log("Name:", student.name);
    console.log("Age:", student.age);
    console.log("Branch:", student.branch);
    console.log("Skills:", student.skills.join(", "));
    console.log("Email:", student.email ?? "Not provided");
}

displayStudent(student1);
