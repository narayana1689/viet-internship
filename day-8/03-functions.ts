
function add(a: number, b: number): number {
    return a + b;
}

function multiply(a: number, b: number): number {
    return a * b;
}

function greet(name: string): string {
    return "Hello, " + name + "!";
}

function isEven(number: number): boolean {
    return number % 2 === 0;
}

console.log("Addition:", add(10, 20));
console.log("Multiplication:", multiply(5, 4));
console.log(greet("Narayana"));
console.log("Is 10 even?", isEven(10));
