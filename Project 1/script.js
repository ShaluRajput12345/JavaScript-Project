
let isDOBOpen = false;
let dateOfBirth;
let setttingIcon = document.getElementById("settingIcon");
let settingContentElement = document.getElementById("settingcontent");;
let initialTextElement = document.getElementById("initialText");
let afterDOBBtnTxtElement = document.getElementById("afterDOBBtnTxt");
let dobButtonElement = document.getElementById("dobButton");
let dobInputElement = document.getElementById("dobInput");
let yearEl = document.getElementById("year");
let monthEl = document.getElementById("month");
let dayEl = document.getElementById("day");
let hourEl = document.getElementById("hour");
let minutesEl = document.getElementById("minutes");
let secondEl = document.getElementById("second");

let makeTwoDigitNumber = (number) =>{
    return number > 9 ? number : `0${number}`;
};

let toggleDOB = () =>{

    if(isDOBOpen){
        settingContentElement.classList.add("hide");
    }else{
        settingContentElement.classList.remove("hide");
    }
    isDOBOpen = !isDOBOpen;
    console.log("toggle", isDOBOpen);
};

let localStorageGetter = () =>{
    let year = localStorage.getItem("year");
    let month = localStorage.getItem("month");
    let date = localStorage.getItem("date");
    if(year && month && date){
        dateOfBirth = new Date(year, month, date);
    }
    updateAge();
};

let setDOB = () =>{
    let dateString = dobInputElement.value;
    dateOfBirth = dateString ? new Date(dateString) : null;

    if(dateOfBirth){
        localStorage.setItem("year", dateOfBirth.getFullYear());
        localStorage.setItem("month", dateOfBirth.getFullMonth());
        localStorage.setItem("date", dateOfBirth.getDate());
        
        initialTextElement.classList.add("hide");
        afterDOBBtnTxtElement.classList.remove("hide");
        setInterval( () => {updateAge();},1000);
    }else{
        afterDOBBtnTxtElement.classList.add("hide");
        initialTextElement.classList.remove("hide");
    }
}

let updateAge = () =>{
    let currentDate = new Date();
    let dateDiff = currentDate-dateOfBirth;
    let year = Math.floor(dateDiff/(1000*60*60*24*365));
    let month = Math.floor((dateDiff/(1000*60*60*24*365))%12);
    let day = Math.floor(dateDiff/(1000*60*60*24))%30;
    let hour = Math.floor(dateDiff/(1000*60*60))%24;
    let minute = Math.floor(dateDiff/(1000*60))%60;
    let second = Math.floor(dateDiff/1000)%60;

    yearEl.innerHTML = makeTwoDigitNumber(year);
    monthEl.innerHTML = makeTwoDigitNumber(month);
    dayEl.innerHTML = makeTwoDigitNumber(day);
    hourEl.innerHTML = makeTwoDigitNumber(hour);
    minutesEl.innerHTML = makeTwoDigitNumber(minute);
    secondEl.innerHTML = makeTwoDigitNumber(second);
}
localStorageGetter();

setttingIcon.addEventListener("click",toggleDOB);
dobButtonElement.addEventListener("click",setDOB);
