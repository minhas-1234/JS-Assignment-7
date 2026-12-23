// Step 2: for Loop - Print numbers 1 to 5
console.log("Step 2: Roll Numbers");
for (let i = 1; i <= 5; i++) {
  console.log(i);
}

// Step 3: while Loop - Print item 1 to 3
console.log("Step 3: Item Numbers");
let item = 1;
while (item <= 3) {
  console.log("Item " + item);
  item++;
}

// Step 5: Print Hello many times
let times = Number(prompt("How many times do you want to print Hello?"));
console.log("Step 5: Hello");
for (let i = 1; i <= times; i++) {
  console.log("Hello");
}

// Bonus: Print numbers 10 to 1
console.log("Bonus: 10 to 1");
for (let i = 10; i >= 1; i--) {
  console.log(i);
}

// Bonus: Print even numbers 1 to 10
console.log("Bonus: Even Numbers");
for (let i = 2; i <= 10; i += 2) {
  console.log(i);
}

// Step 4: do-while Loop - PIN
// Ye sab se last me rakha hai taake pehle console ka output aa jaye
let pin;
do {
  pin = prompt("Enter correct PIN: 1234");
} while (pin !== "1234");

alert("PIN Correct! Welcome");
console.log("Step 4: PIN Correct");