// Diferencias entre var, let y const

// 1. SCOPE
console.log("=== SCOPE ===\n");

function demoScope() {
  if (true) {
    var dentroVar = "var disponible fuera del bloque";
    let dentroLet = "let solo en el bloque";
    const dentroConst = "const solo en el bloque";
  }
  
  console.log(dentroVar); // Funciona
  // console.log(dentroLet); // ReferenceError
  // console.log(dentroConst); // ReferenceError
}

demoScope();

// 2. HOISTING
console.log("\n=== HOISTING ===\n");

function demoHoisting() {
  console.log(miVar); // undefined
  // console.log(miLet); // ReferenceError - TDZ
  // console.log(miConst); // ReferenceError - TDZ
  
  var miVar = "var";
  let miLet = "let";
  const miConst = "const";
}

demoHoisting();

// 3. REASIGNACIÓN
console.log("\n=== REASIGNACIÓN ===\n");

var a = 1;
let b = 2;
const c = 3;

a = 10; // Funciona
b = 20; // Funciona
// c = 30; // TypeError

console.log(a, b, c);

// 4. REDECLARACIÓN
console.log("\n=== REDECLARACIÓN ===\n");

var x = 1;
var x = 2; // Funciona

// let y = 1;
// let y = 2; // SyntaxError

// const z = 1;
// const z = 2; // SyntaxError

console.log(x);

// 5. TEMPORAL DEAD ZONE
console.log("\n=== TDZ ===\n");

function demoTDZ() {
  // Inicio de TDZ para 'temporal'
  console.log(varNormal); // undefined
  // console.log(temporal); // ReferenceError
  
  var varNormal = "var";
  let temporal = "let"; // Fin de TDZ
  
  console.log(temporal);
}

demoTDZ();

// 6. SCOPE EN LOOPS
console.log("\n=== LOOPS ===\n");

for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log("var:", i), 10);
} // Imprime: 3, 3, 3

for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log("let:", j), 20);
} // Imprime: 0, 1, 2