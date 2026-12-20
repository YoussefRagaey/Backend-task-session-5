//problem 1

// bomb("There is a bomb.")// ➞ "Duck!!!"
// bomb("Hey, did you think there is a bomb?") //➞ "Duck!!!"
// bomb("This goes boom!!!")// ➞ "There is no bomb, relax."

// function bomb(str) {
//     if (str.toLowerCase().includes("bomb")) {
//         return("Duck!!!");
//     } else {
//         return("There is no bomb, relax.");
//     }
// }

//////////////////////////////////////////////

// problem 2

// isPrefix("automation", "auto-") // ➞ true
// isSuffix("arachnophobia", "-phobia") // ➞ true
// isPrefix("retrospect", "sub-") // ➞ false
// isSuffix("vocation", "-logy") // ➞ false

// function isPrefix(word, prefix) {
// 	let [start]=prefix.split("-")
//     if (word.startsWith(start)) {
//         return(true);
//     } else {
//         return(false);
//     }
// }

// function isSuffix(word, suffix) {
// 	let [,end]=suffix.split("-")
//     if (word.endsWith(end)) {
//         return(true);
//     } else {
//         return(false);
//     }
// }

//////////////////////////////////////////////////

// problem 3

// findNemo("I am finding Nemo !") //➞ "I found Nemo at 4!"
// findNemo("Nemo is me") //➞ "I found Nemo at 1!"
// findNemo("I Nemo am") //➞ "I found Nemo at 2!"

// function findNemo(sentence) {
// 	if (sentence.includes("Nemo")) {
//         let arr = sentence.split(" ")
//         let wordPosition= arr.indexOf("Nemo")
//         if (wordPosition !== -1) {
//             wordPosition++
//             console.log(`I found Nemo at ${wordPosition}!`);
//         } else {
//             console.log("I can't find Nemo :(");
//         }
//     }
// }

/////////////////////////////////

// problem 4

// capMe(["mavis", "senaida", "letty"]) //➞ ["Mavis", "Senaida", "Letty"]
// capMe(["samuel", "MABELLE", "letitia", "meridith"]) //➞ ["Samuel", "Mabelle", "Letitia", "Meridith"]
// capMe(["Slyvia", "Kristal", "Sharilyn", "Calista"]) //➞ ["Slyvia", "Kristal", "Sharilyn", "Calista"]

// function capMe(arr) {
// 	for (let i = 0; i < arr.length; i++) {
//         arr[i] = arr[i].toLowerCase()
//         arr[i] = arr[i][0].toUpperCase() + arr[i].slice(1);
//     }
//     return(arr);
// }