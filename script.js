console.log("Hello, Student Study Tracker");
// console.log(typeof null);
// console.log(typeof undefined);


function updateProgressMessage(studyHours, dailyTarget){
        const message = document.getElementById("progress-message");
        if(studyHours >= dailyTarget){
            message.textContent = "Goal completed!";
        }
        else if(studyHours > 0){
             message.textContent = "Keep going!";
        }
        else{
            message.textContent = "You haven't started yet!";
        }
}

function calculateProgress(studyHours, dailyTarget){
    if(dailyTarget>0){
        return Math.min((studyHours / dailyTarget) * 100, 100);
    }
    
        return 0;
    
    
}

function updateSubjectProgress(progress, percentageElement, progressBar){
    percentageElement.textContent = progress + "% completed";
    progressBar.style.width = progress + "%";
}

const myName = "Faliqul Isbha";
let studyHours = 2;
let dailyCompleted = false;
let unassignedNotes;
let empty = null;
const dailyTarget = 5;
// const dsaHours = 3;
// const javaHours = 4;

updateProgressMessage(studyHours, dailyTarget);



let assignmentCompleted = true;
// let progress = (studyHours/dailyTarget) * 100;
let goalCompleted = (studyHours >= dailyTarget);
let readyForToday = (goalCompleted && assignmentCompleted);

let progress = calculateProgress(studyHours,dailyTarget);

// const dsaProgress = calculateProgress(dsaHours, dailyTarget);

// const javaProgress = calculateProgress(javaHours, dailyTarget);



console.log("Progress: " + progress + "%");
console.log("Goal Completed: " + goalCompleted);
console.log("Ready for Today: " + readyForToday);



const studyTimeElement = document.getElementById("study-time");
const percentageElement = document.getElementById("completion-percentage");

percentageElement.textContent = progress + "% completed";
studyTimeElement.textContent = (studyHours) + "/" + dailyTarget + " hours studied";



const progressBar = document.getElementById("progress-fill");
progressBar.style.width = progress + "%";

// const dsaProgressBar = document.querySelector(".dsa-width");
// const dsaPercentageElement = document.getElementById("dsa-percentage");

// const javaPercentageElement = document.getElementById("java-percentage");
// const javaProgressBar = document.querySelector(".java-width");



// dsaPercentageElement.textContent = (dsaProgress) + "% completed";
// dsaProgressBar.style.width = dsaProgress + "%";


// updateSubjectProgress(dsaProgress, dsaPercentageElement, dsaProgressBar);

// updateSubjectProgress(javaProgress, javaPercentageElement, javaProgressBar);

// ARRAYS

// const subjectHours = [1, 4, 3, 2, 6];
// console.log(subjectHours);
// console.log(subjectHours.length);
// subjectHours[1] = 6;
// subjectHours.push(1);
// console.log(subjectHours);

// const subjectsArray = ["DBMS", "DSA", "OS", "CN", "Java"];



// // for...of loop loop
// for(const hours of subjectHours){
//     console.log(calculateProgress(hours, dailyTarget) + "%");
// }

// for(let i =0;i<subjectHours.length;i++){
//     console.log(subjects[i] + " : " + calculateProgress(subjectHours[i], dailyTarget) + "%");
// }

//updating bar and percentage

// for(let i =0;i<subjectHours.length;i++){
//     const pro = calculateProgress(subjectHours[i], dailyTarget);
//     const bar = document.querySelector("." + subjects[i].toLowerCase() + "-width");
//     const percentage = document.getElementById(subjects[i].toLowerCase() + "-percentage");

    // if(percentage && bar){
    //     console.log(subjects[i] + " : " + calculateProgress(subjectHours[i], dailyTarget) + "%");
    //     updateSubjectProgress(pro, percentage, bar);
    // }
    // else{
    //     console.warn(subjects[i] + " element is missing");
    // }

//     if(!percentage || !bar){
//         console.warn(subjects[i] + " elements is missing");
//         continue;
//     }
    
//         console.log(subjects[i] + " : " + pro + "%");
//         updateSubjectProgress(pro, percentage, bar);
// }

//OBJECTS

// const dsa = {
//     name : "DSA",
//     hours : 4,
//     completed : false
// };

// const dbms = {
//     name : "DBMS",
//     hours : 3,
//     completed : true
// };

const subjects = [
    {
        name: "DBMS",
        hours : 3,
        completed : true
    },
    {
        name: "DSA",
        hours : 4,
        completed : false
    },
    {
        name: "OS",
        hours : 2,
        completed : false
    },
    {
        name: "CN",
        hours : 3,
        completed : false
    },
    {
        name: "Java",
        hours : 5,
        completed : true
    }
]

for(let i =0; i<subjects.length;i++){
    console.log(subjects[i].name + " : " + subjects[i].hours + " hours");
    if(subjects[i].completed){
        console.log(subjects[i].name + " is completed");
    }
}

for(let i =0;i<subjects.length;i++){
    const progress = calculateProgress(subjects[i].hours,dailyTarget);
    console.log(subjects[i].name + " : " + progress + "%");

    const percentage = document.getElementById(subjects[i].name.toLowerCase() + "-percentage");
    const bar = document.querySelector("." + subjects[i].name.toLowerCase() + "-width");
    if(!percentage || !bar){
        console.warn(subjects[i].name + " elements are missing");
        continue;
    }

    updateSubjectProgress(progress, percentage, bar);
}





// if(studyHours >= dailyTarget){
//     if(assignmentCompleted === true){
//     message.textContent ="Excellent! Your day is complete!"
//     }
//     else{
//        message.textContent = "Study goal done, but assignment is pending!";
//     }
// }
// else{
//    message.textContent ="Keep studying!" ;
// }





