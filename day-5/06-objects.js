// JavaScript Objects

let student = {
    name: "Narayana Tupakula",
    college: "VIET",
    branch: "CSE",
    year: "Final Year",
    skills: ["HTML", "CSS", "JavaScript", "React"]
};

// Access object properties

console.log("Student Name:", student.name);
console.log("College:", student.college);
console.log("Branch:", student.branch);
console.log("Year:", student.year);

// Access array inside object

console.log("Skills:");

student.skills.forEach(function(skill) {
    console.log(skill);
});

// Update object property

student.year = "Graduated";

console.log("Updated Year:", student.year);

// Add new property

student.email = "student@example.com";

console.log("Email:", student.email);