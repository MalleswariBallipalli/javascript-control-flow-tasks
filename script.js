

let age = Number(prompt("Enter Age:"));

if (age >= 0 && age <= 12) {
    console.log("Child");
} else if (age >= 13 && age <= 19) {
    console.log("Teenager");
} else if (age >= 20 && age <= 59) {
    console.log("Adult");
} else {
    console.log("Senior Citizen");
}



let salary = Number(prompt("Enter Salary:"));
let newSalary;

if (salary < 20000) {
    newSalary = salary + salary * 0.20;
} else if (salary <= 50000) {
    newSalary = salary + salary * 0.10;
} else {
    newSalary = salary + salary * 0.05;
}

console.log("Old Salary:", salary);
console.log("New Salary:", newSalary);




let units = Number(prompt("Enter Units Consumed:"));
let bill;

if (units <= 100) {
    bill = units * 5;
} else if (units <= 200) {
    bill = units * 7;
} else {
    bill = units * 10;
}
console.log("Total Bill:", bill);



let balance = 10000;
let withdraw = Number(prompt("Enter Withdrawal Amount:"));

if (withdraw <= balance) {
    balance = balance - withdraw;
    console.log("Withdrawal Successful");
    console.log("Remaining Balance:", balance);
} else {
    console.log("Insufficient Funds");
}




let username = prompt("Enter Username:");
let password = prompt("Enter Password:");

if (username === "admin" && password === "12345") {
    console.log("Login Successful");
} else {
    console.log("Invalid Credentials");
}




let recharge = Number(prompt("Enter Recharge Amount:"));

if (recharge >= 499) {
    console.log("Netflix Offer");
} else if (recharge >= 299) {
    console.log("2GB Extra Data");
} else {
    console.log("No Offer");
}




let color = prompt("Enter Signal Color:");

switch (color.toLowerCase()) {
    case "red":
        console.log("Stop");
        break;
    case "yellow":
        console.log("Ready");
        break;
    case "green":
        console.log("Go");
        break;
    default:
        console.log("Invalid Color");
}




let workingDays = Number(prompt("Enter Working Days:"));
let presentDays = Number(prompt("Enter Present Days:"));

let attendance = (presentDays / workingDays) * 100;

console.log("Attendance:", attendance + "%");

if (presentDays > workingDays) {
    console.log("Invalid Input");
} else {
    let attendance = (presentDays / workingDays) * 100;
    console.log("Attendance:", attendance + "%");
}



let ticketPrice = 500;
let tickets = Number(prompt("Enter Number of Tickets:"));


let total = ticketPrice * tickets;
let gst = total * 0.05;
let finalAmount = total + gst;

console.log("Total Amount:", total);
console.log("GST:", gst);
console.log("Final Amount:", finalAmount);




let foodCost = Number(prompt("Enter Food Cost:"));
let finalBill;

if (foodCost > 2000) {
    finalBill = foodCost - foodCost * 0.10;
} else {
    finalBill = foodCost;
}

console.log("Final Bill:", finalBill);



let pAge = Number(prompt("Enter Age:"));
let height = Number(prompt("Enter Height:"));
let weight = Number(prompt("Enter Weight:"));

if (pAge >= 18) {
    if (height >= 160) {
        if (weight >= 55) {
            console.log("Selected");
        } else {
            console.log("Rejected: Weight less than 55");
        }
    } else {
        console.log("Rejected: Height less than 160");
    }
} else {
    console.log("Rejected: Age less than 18");
}




let m1 = Number(prompt("Enter Subject 1 Marks:"));
let m2 = Number(prompt("Enter Subject 2 Marks:"));
let m3 = Number(prompt("Enter Subject 3 Marks:"));
let m4 = Number(prompt("Enter Subject 4 Marks:"));
let m5 = Number(prompt("Enter Subject 5 Marks:"));

let totalMarks = m1 + m2 + m3 + m4 + m5;
let percentage = totalMarks / 5;

console.log("Total:", totalMarks);
console.log("Percentage:", percentage);

if (percentage >= 90) {
    console.log("Grade A+");
} else if (percentage >= 80) {
    console.log("Grade A");
} else if (percentage >= 70) {
    console.log("Grade B");
} else if (percentage >= 60) {
    console.log("Grade C");
} else {
    console.log("Fail");
}




let time = Number(prompt("Enter Time (0-23):"));

if (time < 0 || time > 23) {
    console.log("Invalid Time");
}


let loanAge = Number(prompt("Enter Age:"));
let loanSalary = Number(prompt("Enter Salary:"));
let experience = Number(prompt("Enter Experience:"));

if (
    loanAge >= 21 &&
    loanSalary >= 25000 &&
    experience >= 2
) {
    console.log("Eligible");
} else {
    console.log("Not Eligible");
}




let distance = Number(prompt("Enter Distance:"));
let fare;

if (distance <= 5) {
    fare = distance * 20;
} else {
    fare = (5 * 20) + ((distance - 5) * 15);
}

console.log("Fare:", fare);




let number = Number(prompt("Enter Number:"));

for (let i = 1; i <= 10; i++) {
    console.log(number + " x " + i + " = " + (number * i));
}




let length = Number(prompt("Enter Password Length:"));

if (length < 6) {
    console.log("Weak");
} else if (length <= 10) {
    console.log("Medium");
} else {
    console.log("Strong");
}




let empSalary = Number(prompt("Enter Salary:"));
let exp = Number(prompt("Enter Experience:"));
let bonus;

if (exp >= 0 && exp <= 2)

console.log("Bonus:", bonus);




let count = 10;

while (count >= 1) {
    console.log(count);
    count--;
}

console.log("Happy New Year");



let degree = prompt("Degree Completed? (yes/no)");
let communication = prompt("Communication Skill (good/bad)");
let technical = Number(prompt("Technical Score"));

if (degree.toLowerCase() === "yes") {
    if (communication.toLowerCase() === "good") {
        if (technical >= 70) {
            console.log("Selected");
        } else {
            console.log("Rejected: Technical Score below 70");
        }
    } else {
        console.log("Rejected: Communication not good");
    }
} else {
    console.log("Rejected: Degree not completed");
}