console.log("Hello, Student Study Tracker");

function sayHello(){
    console.log("Button clicked!");
}


function saveSubjects(){
 const jsonSubject = JSON.stringify(subjects);
 localStorage.setItem("studyTrackerSubjects", jsonSubject);    
}

function loadSubjects(){
    const savedData = localStorage.getItem("studyTrackerSubjects");
    if(!savedData){
        subjects =[];
        return;
    }
      try{
        const loadedSubject = JSON.parse(savedData);
        if(Array.isArray(loadedSubject)){
        subjects = loadedSubject;
    }
    else{
        subjects =[];
    }

      }
      catch(error){
        console.log("Invalid saved data", error);
        subjects = [];
      }
}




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


function resetDashboard(){
    studyTimeElement.textContent = "0/" + dailyTarget + " hours studied";
    percentageElement.textContent = "0% completed";
    progressBar.style.width = "0%";
    updateProgressMessage(0, dailyTarget);
}

const myName = "Faliqul Isbha";
let studyHours = 0;
let dailyCompleted = false;
let unassignedNotes;
let empty = null;
const dailyTarget = 5;


updateProgressMessage(studyHours, dailyTarget);



let assignmentCompleted = true;
let goalCompleted = (studyHours >= dailyTarget);
let readyForToday = (goalCompleted && assignmentCompleted);

let progress = calculateProgress(studyHours,dailyTarget);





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

// const subjects = [
//     {
//         name: "DBMS",
//         hours : 3,
//         completed : false
//     },
//     {
//         name: "DSA",
//         hours : 4,
//         completed : false
//     },
//     {
//         name: "OS",
//         hours : 2,
//         completed : false
//     },
//     {
//         name: "CN",
//         hours : 3,
//         completed : false
//     },
//     {
//         name: "Java",
//         hours : 5,
//         completed : true

//     }
// ]

// for(let i =0; i<subjects.length;i++){
//     console.log(subjects[i].name + " : " + subjects[i].hours + " hours");
//     if(subjects[i].completed){
//         console.log(subjects[i].name + " is completed");
//     }
// }

// for(let i =0;i<subjects.length;i++){
//     const progress = calculateProgress(subjects[i].hours,dailyTarget);
//     console.log(subjects[i].name + " : " + progress + "%");

//     const percentage = document.getElementById(subjects[i].name.toLowerCase() + "-percentage");
//     const bar = document.querySelector("." + subjects[i].name.toLowerCase() + "-width");
//     if(!percentage || !bar){
//         console.warn(subjects[i].name + " elements are missing");
//         continue;
//     }

//     updateSubjectProgress(progress, percentage, bar);
// }

// ARRAY FUNCTIONS

// subjects.forEach(function(element, index){
//     if(index !== 0 && index !== subjects.length-1){
//         console.log(index + " : " + element.name);

//     }
   
    
// });

// FOR EACH LOOP

// subjects.forEach(function(element, index){
//     if(index !== 0 && index !== subjects.length-1){
//         console.log(element.name + " : " + element.hours + " hours");
//     }
// });

// FILTER()

// const completedSubjects = subjects.filter(function(element){
//   return element.completed === true
    
// });



// completedSubjects.forEach(function(element){
//     console.log(element.name);
// })

// FIND()

// const dsaSubject = subjects.find(function(element){
//    return element.name === "DSA";
// })

// console.log(dsaSubject);

// day 19 implementation

// const completedTargetSubject = subjects.find(function(element){
//    return element.hours >= dailyTarget;
// })

// console.log(completedTargetSubject);

// MAP()

// const subjectHours = subjects.map(function(element){
//     return element.hours;
// });
// console.log(subjectHours);
// const subjectProgress = subjects.map(function(element){
//     return (element.hours / dailyTarget) * 100;
// });
// console.log(subjectProgress);


//filter and map

// const targetReachedSubjects = subjects.filter(function(element){
//     return element.hours>= dailyTarget;
    
// });

// const targetReachedNames = targetReachedSubjects.map(function(element){
//     return element.name;
// })


// CHAINING OF FUNCTION
// const targetReachedNames = subjects
//     .filter(function(element) {
//         return element.hours >= dailyTarget;
//     })
//     .map(function(element) {
//         return element.name;
//     });

// console.log(targetReachedNames);

// // some()

// const hasReachedTarget = subjects.some(function(element){
//     return element.hours >= dailyTarget;
// });

// console.log(hasReachedTarget);


// every()


// const allReachedTarget = subjects.every(function(element){
//     return element.hours >= dailyTarget;
// });

// console.log(allReachedTarget);

// const allCompleted = subjects.every(function(element){
//     return element.completed;
// })

// if(allCompleted){
//     console.log("All subjects completed!!");
// }

// // pending using some()

// const stillPending = subjects.some(function(element){
//     return !element.completed;
// })
// if(stillPending){
//     console.log("Some subjects are still pending");
// }

// reduce()

// const totalHours = subjects.reduce(function(sum, element){
   
//         return sum+ element.hours;


// },0);

// console.log(totalHours);


// const completedHours = subjects.reduce(function(sum, element){
//     if(element.hours>= dailyTarget){
//         return sum + element.hours;
//     }
//     else{
//         return sum;
//     }
// }, 0);

// console.log(completedHours);


// const subjectCompleted = subjects.reduce(function(completed, element){
//         if(element.completed){
//             return completed + 1;
//         }
//         else{
//             return completed;
//         }
// }, 0);

// console.log(subjectCompleted);
// // console.log(totalHours/subjects.length);

// // DAY 23

// const multi = subjects
//     .filter(function(element){
//         if(element.completed && element.hours>=3){
//             return element;
//         }
//     })
//     .map(function(subject){
//         return subject.name;
//     })
// console.log(multi);


// const multi2 = subjects.every(function(element){
//     if(!element.completed){
//         return true;
//     }
//     return element.hours >= 3;
// })
// console.log(multi2);


// const multi3 = subjects.find(function(element){
//     return element.completed === false && element.hours < 3;
// })

// console.log(multi3);


// const multi4 = subjects.reduce(function(count, element){
//     if(element.completed){
//        return  count +1;
//     }
//     return count;
//     },0);

// console.log((multi4/subjects.length)*100 + "%"+ " subjects has been completed.");

// const multi5 = subjects.reduce(function(count, element){
//     if(element.hours >= dailyTarget){
//         return count +1;
//     }
//     return count;
// }, 0);

// console.log((multi5/subjects.length)*100 + "%" + " subjects have reached the daily target.");

// // day 24 challenges


// // #1
// const pendingSubject = subjects.filter(function(element){
//     return !(element.completed);
// })
// .map(function(element){
//     return element.name;
// })
// console.log(pendingSubject);

// // #2

// const noOfCompletedSubjects = subjects.reduce(function(sum, element){
//     if(element.completed){
//         return sum+1;
//     }
//     return sum;

// },0);

// console.log(noOfCompletedSubjects);

//INPUT AND BUTTON using DOM


const input = document.getElementById("study-hours-input");
const button = document.getElementById("study-hours-button");

input.addEventListener("input", function(){
    if(input.value === ""){
        studyTimeElement.textContent ="0/" + dailyTarget + " hours studied";
        progressBar.style.width = 0 + "%";

        return;
    }
     const num = Number(input.value);
    if(num < 0 || Number.isNaN(num)){
         studyTimeElement.textContent ="0/" + dailyTarget + " hours studied";
        progressBar.style.width = 0 + "%";

        return;

    }
    studyTimeElement.textContent = num + "/" + dailyTarget + " hours studied";
   

    const progress = calculateProgress(num, dailyTarget);

    progressBar.style.width = progress + "%";
})

button.addEventListener("click", function(){
    if(input.value === ""){
         resetDashboard();

        return;
       
    }
     const num = Number(input.value);
    
    
     if(num < 0 || Number.isNaN(num)){
       resetDashboard();
        return;
     }
     studyHours = num;
      progress = calculateProgress(num, dailyTarget);
    updateProgressMessage(num, dailyTarget);
    percentageElement.textContent = progress + "% completed";
     studyTimeElement.textContent = num + "/" + dailyTarget + " hours studied";
     progressBar.style.width = progress + "%";
})

const addHoursInput = document.getElementById("add-hours-input");
const addHoursButton = document.getElementById("add-hours-button");
const addTotalHours = document.getElementById("total-hours");

let totalHours = 0;

// addHoursInput.addEventListener("input", function(){
//     const num = addHoursInput.value;
//     const hours = Number(num);
//     if(addHoursInput.value === ""){
//         addTotalHours.textContent = "Total hours : " + totalHours;

//         return;
//     }

//     if(hours<0 && Number.isNaN(hours)){
//         addTotalHours.textContent = "Total hours : " + totalHours;
//         return;
//     }
//     totalHours += hours;
//     addTotalHours.textContent = "Total hours : " + totalHours;

// })

addHoursButton.addEventListener("click", function(){

 const num = addHoursInput.value;
 const hours = Number(num);
    if(addHoursInput.value === ""){


        return;
    }

    if(hours<0 || Number.isNaN(hours)){

        return;
    }
   
    totalHours += hours;
    addTotalHours.textContent = "Total hours: " + Math.round(totalHours * 10) / 10;
    addHoursInput.value = "";

})

const resetButton = document.getElementById("reset-button");

resetButton.addEventListener("click", function(){
    totalHours = 0;
    addTotalHours.textContent = "Total hours: " + totalHours;
    addHoursInput.value = "";
})


// const targetButton = document.getElementById("target-button");
// const startButton = document.getElementById("start-button");
// const stopButton = document.getElementById("stop-button");


// startButton.addEventListener("click", function(){
//     targetButton.addEventListener("click", sayHello);

// })

// stopButton.addEventListener("click", function(){
//      targetButton.removeEventListener("click", sayHello);
// });

//  const grandparent = document.getElementById("grandparent");
//  const parent = document.getElementById("parent");
//  const child = document.getElementById("child");

//  grandparent.addEventListener("click", function(event){
//     console.log("Grandparent");
//     console.log("Grandparent : " + event.target.id);
//     console.log("Grandparent's current : "+ event.currentTarget.id);
//  })

//  parent.addEventListener("click", function(event){
//     console.log("Parent");
//     console.log("Parent : " + event.target.id);
//     console.log("Parent's current : " + event.currentTarget.id);
//     event.stopPropagation();
//  })

//  child.addEventListener("click", function(event){
//     console.log("Child");
//     console.log("Child : " + event.target.id);
//     console.log("Child's current : " +event.currentTarget.id);
//  })



 const subjectForm = document.getElementById("subject-form");
 const subjectInput = document.getElementById("subject-input");
 const subjectMessage = document.getElementById("subject-message");
 const subjectList = document.getElementById("subject-list");
 const subjectStudyHours = document.getElementById("subject-hours"); 
 const subjectTarget = document.getElementById("subject-target");

 let subjects =[];


 subjectForm.addEventListener("submit", function(event){

        event.preventDefault();
        const enteredSubject = subjectInput.value.trim();
        const enteredHours = Number(subjectStudyHours.value);
        const enteredTargetHours = Number(subjectTarget.value);
        if(enteredSubject === ""){
            subjectMessage.textContent = "Please enter a subject!";
            subjectInput.value = "";
            return; 
        }
        if(enteredHours < 0 || subjectStudyHours.value === ""){
            subjectMessage.textContent = "Please enter valid subject hours";
            subjectStudyHours.value = "";
            return;
        }
        if(enteredTargetHours <= 0 || subjectTarget.value === ""){
            subjectMessage.textContent = "Please enter valid target hours";
            subjectTarget.value = "";
            return;
        } 
       const isDuplicate = subjects.some(
    s => s.name.toLowerCase().trim() === enteredSubject.toLowerCase().trim()
);
        if(isDuplicate){
             subjectMessage.textContent = "Subject already added";
             return;

        }
       
            
        
        
       
        subjects.push({
            id : Date.now(),
            name : enteredSubject,
            hours: enteredHours,
            targetHours : enteredTargetHours
        });
        saveSubjects();
        renderSubjects();


        // newItem.textContent = enteredSubject;
       
       

        subjectMessage.textContent = enteredSubject + " added successfully!";
        subjectInput.value = "";
        subjectStudyHours.value = "";
        subjectTarget.value = "";

       
        
        
 })

const renderSubjects = () => {
    subjectList.innerHTML = "";
    for(const sub of subjects){
        const outerCard = document.createElement("div");

        
        outerCard.className = "subject-card";

        const subjectProgression = document.createElement("div");
        subjectProgression.className = "subject-progression";
        outerCard.appendChild(subjectProgression);
        const subjectName = document.createElement("p");
        subjectName.textContent = sub.name.toUpperCase();
        const percentage = document.createElement("p");
        // percentage.className = sub.name.toLowerCase() + "-percentage";
        subjectProgression.appendChild(subjectName);
        subjectProgression.appendChild(percentage);

        const progressValue = calculateProgress(sub.hours, sub.targetHours);
        percentage.textContent = progressValue.toFixed(1) + "% completed";

        const outerProgressBar = document.createElement("div");
        outerProgressBar.className = "progress-bar";

        const innerProgressBar = document.createElement("div");
        innerProgressBar.className = "progress";

        innerProgressBar.style.width = progressValue + "%";

        outerProgressBar.appendChild(innerProgressBar);
        outerCard.appendChild(outerProgressBar);
        subjectList.appendChild(outerCard);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Remove";
        deleteButton.dataset.id = sub.id;

        deleteButton.className = "remove-button";
        

        outerCard.appendChild(deleteButton);


        const inputHours = document.createElement("input");
        inputHours.type = "number";
        inputHours.placeholder = "Enter Hours studied";
        inputHours.className = "input";
        const updateButton = document.createElement("button");
        updateButton.textContent = "Update Hours";

        updateButton.dataset.id = sub.id;

        outerCard.appendChild(inputHours);
        outerCard.appendChild(updateButton);

        updateButton.className = "update-hours";


        // deleteButton.addEventListener("click", function(){
        //     subjects = subjects.filter(subject => subject.id !== sub.id );
        //     subjectMessage.textContent = sub.name + " removed successfully";
        //     renderSubjects();
        // })

       
        





        
    //     const newItem = document.createElement("li");
    // newItem.textContent = `${sub.name} - ${sub.hours} hours`;
    // subjectList.appendChild(newItem);
        // console.log(sub);
    }
 }
 subjectList.addEventListener("click", function(event){
            console.log(event.target);
            const clickedButton = event.target.closest("button");
            if(!clickedButton){
            return;
        }
        if (!clickedButton.classList.contains("remove-button")){
            return;
        } 

            const id = Number(clickedButton.dataset.id);
            const subjectToDelete = subjects.find(subject => subject.id === id);
            subjectMessage.textContent = subjectToDelete.name.toUpperCase() + " removed successfully";
            subjects = subjects.filter(subject => id !== subject.id);
            
            saveSubjects();
            renderSubjects();
        console.log(id);
        
        }) 


        subjectList.addEventListener("click", function(event){
            const clickedButton = event.target.closest("button");
            if(!clickedButton){
            return;
        }
            if(!clickedButton.classList.contains("update-hours")){
                return;
            }
             const id = Number(clickedButton.dataset.id);
            const subject = subjects.find(s => s.id === id);
            if(!subject){
                return;
            }

            const card = clickedButton.closest(".subject-card");
            const input = card.querySelector("input");
            if(input.value.trim()=== ""){
                subjectMessage.textContent = "Please enter valid study Hours";
                return;
            }
            const newHours = Number(input.value);
            if(newHours<0 || Number.isNaN(newHours)){
                subjectMessage.textContent = "You can't study negative hours";
                return;
            }
            subject.hours = newHours;
            subjectMessage.textContent = subject.name.toUpperCase() + " Hours updated successfully";
            saveSubjects();
            renderSubjects();
        })
 


 // DAY 37-38

 





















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





loadSubjects();
renderSubjects();