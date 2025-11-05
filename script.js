let userChoice = prompt("سنگ کاغذ یا قیچی؟");
const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1) + min);

let computerChoice = randomInt(1, 3);


// console.log(randomInt(1,3));

if (computerChoice == 1) {
    computerChoice = "سنگ";
} else if (computerChoice == 2) {
    computerChoice = "کاغذ";
} else {
    computerChoice = "قیچی";
}
// console.log(computerChoice);

const compare = (choice1, choice2) => {
    if (choice1 == choice2) {
        return "مساوی - دوباره بیار"
    }
    if (choice1 == "سنگ") {
        if (choice2 == "کاغذ") {
            return "باختی"
        } else {
            "برنده شدی"
        }
    }
    if (choice1 == "کاغذ") {
        if (choice2 == "سنگ") {
            return "برنده شدی"
        } else {
            return "باختی"
        }
    }
    if (choice1 == "قیچی") {
        if (choice2 == "سنگ") {
            return "باختی"
        } else {
            return "برنده شدی"
        }
    }
}
console.log(`انتخاب شما : ${userChoice}`);
console.log(`انتخاب کامپیوتر : ${computerChoice}`);
console.log(compare(userChoice, computerChoice));