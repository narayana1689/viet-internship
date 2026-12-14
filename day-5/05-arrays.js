// JavaScript Arrays

let skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Python"
];

console.log("All Skills:", skills);

// Access array elements

console.log("First Skill:", skills[0]);
console.log("Second Skill:", skills[1]);

// Add an element

skills.push("TypeScript");

console.log("After Adding:", skills);

// Remove last element

skills.pop();

console.log("After Removing:", skills);

// Loop through array

console.log("My Skills:");

for (let i = 0; i < skills.length; i++) {
    console.log(skills[i]);
}