/**
 * OBJECTIF : Fonctions de manipulation de chaînes, tableaux et mathématiques.
 */

// ==========================================
// 1. FONCTIONS DE MANIPULATION DE CHAÎNES
// ==========================================

/**
 * Inverse une chaîne de caractères
 * Méthode : Transforme en tableau -> inverse -> rejoint en chaîne
 */
function reverseString(str) {
  return str.split("").reverse().join("");
}

/**
 * Compte le nombre de caractères
 */
function countCharacters(str) {
  return str.length;
}

/**
 * Met en majuscule la première lettre de chaque mot d'une phrase
 */
function capitalizeWords(sentence) {
  return sentence
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

// TESTS - Manipulation de chaînes
console.log("--- STRINGS ---");
console.log("Inverse 'JavaScript':", reverseString("JavaScript")); // "tpircSavaJ"
console.log("Nombre de caractères dans 'Hello':", countCharacters("Hello")); // 5
console.log("Capitalize:", capitalizeWords("bonjour tout le monde")); // "Bonjour Tout Le Monde"

// ==========================================
// 2. FONCTIONS SUR LES TABLEAUX
// ==========================================

/**
 * Trouve le maximum et le minimum dans un tableau
 */
function findMaximum(arr) {
  return Math.max(...arr);
}

function findMinimum(arr) {
  return Math.min(...arr);
}

/**
 * Calcule la somme de tous les éléments du tableau
 */
function sumArray(arr) {
  return arr.reduce((acc, curr) => acc + curr, 0);
}

/**
 * Filtre un tableau selon une condition (ex: garder les nombres pairs)
 */
function filterArray(arr, condition) {
  return arr.filter(condition);
}

// TESTS - Tableaux
const myNumbers = [10, 5, 8, 20, 2];
console.log("\n--- ARRAYS ---");
console.log("Tableau source:", myNumbers);
console.log("Maximum:", findMaximum(myNumbers)); // 20
console.log("Minimum:", findMinimum(myNumbers)); // 2
console.log("Somme totale:", sumArray(myNumbers)); // 45
console.log(
  "Filtre (plus grand que 7):",
  filterArray(myNumbers, (x) => x > 7)
); // [10, 8, 20]

// ==========================================
// 3. FONCTIONS MATHÉMATIQUES
// ==========================================

/**
 * Calcule la factorielle d'un nombre (n!)
 * n! = n * (n-1) * ... * 1
 */
function factorial(n) {
  if (n < 0) return "Erreur : Nombre négatif";
  if (n === 0 || n === 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

/**
 * Vérifie si un nombre est premier
 */
function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

/**
 * Génère la suite de Fibonacci jusqu'à n termes
 * Chaque terme est la somme des deux précédents.
 */
function generateFibonacci(n) {
  let fib = [0, 1];
  if (n <= 0) return [];
  if (n === 1) return [0];

  for (let i = 2; i < n; i++) {
    fib.push(fib[i - 1] + fib[i - 2]);
  }
  return fib;
}

//

// TESTS - Mathématiques
console.log("\n--- MATHEMATICS ---");
console.log("Factorielle de 5 (1*2*3*4*5):", factorial(5)); // 120
console.log("Est-ce que 7 est premier ?", isPrime(7)); // true
console.log("Est-ce que 10 est premier ?", isPrime(10)); // false
console.log("Suite de Fibonacci (8 termes):", generateFibonacci(8)); // [0, 1, 1, 2, 3, 5, 8, 13]
