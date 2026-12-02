
const button = document.querySelector('.btn');

const header = document.querySelector('h1');

const resetbtn = document.querySelector('.reset');

const minus = document.querySelector('.minusbtn');

const previousMessage = document.querySelector('.previous-message');

let clicks = 0;

const nextMessage = document.querySelector('.next-message');

let messageIndex = 0;

const messageText = document.querySelector(`.message`);

const messagePosition = document.querySelector(`.message-position`);

const randomMessage = document.querySelector(`.random-message`);

const resetCount = document.querySelector(`.resetCount`);

const totalViewDisplay = document.querySelector(`.total-views`);

let tracker = [0,0,0,0];

const downloadCounts = document.querySelector(`.download-counts`);

const loadCounts = document.querySelector(`#load-counts`);

const counter = document.querySelector('.count');


const messages = [
    
    { text: 'Keep going!', author: 'Daniel' },
    { text: "You're making progress!", author: 'Coach' },
    { text: 'One step at a time!', author: 'Reminder' },
    { text: 'poopy butt', author: 'Daniel'}

];

loadCounts.addEventListener(`change`,  async () => {

    const file = loadCounts.files[0];

    if(!file) return;

    const text = await file.text();
    let savedCounts;
    try {

        savedCounts = JSON.parse(text);

        
    }catch {
        alert("This file contains invalid JSON");
        return;
    }
    if(areCountsValid(savedCounts) === false){
        alert("Choose a file with one nonnegative whole-number count per message.")
        return;
    }
    tracker = savedCounts;
    saveCounts();
    displayCount();
})

resetCount.addEventListener(`click`, () => {

    for(let i = 0; i < tracker.length; i++){

        tracker[i] = 0;
    }
    saveCounts();
    displayCount();

})

previousMessage.addEventListener('click', () => {

      messageIndex -= 1;

    if(messageIndex < 0 ){

        messageIndex = messages.length - 1;
    }

    updateMessage();

})

nextMessage.addEventListener('click', () => {

    messageIndex += 1;

    if(messageIndex >= messages.length){

        messageIndex = 0;
    }

    updateMessage();
})

randomMessage.addEventListener('click', () => {

    
    const previousIndex = messageIndex;

    if(messages.length > 1) {

    do{
        
        messageIndex = Math.floor(Math.random() * messages.length);

    } while(previousIndex === messageIndex);

        updateMessage();

    }

})


button.addEventListener('click', () => {

    clicks += 1;

    updateHeading();

})

resetbtn.addEventListener('click', () => {

    clicks = 0;

    updateHeading();

    header.textContent = `Start Clicking!`;


})

minus.addEventListener('click', () => {

    if (clicks > 0) {

        clicks -= 1;

    }

    updateHeading();

})

downloadCounts.addEventListener(`click`, () => {

    const json = JSON.stringify(tracker);

    const file = new Blob([json], {type: "application/json"});
    const url = URL.createObjectURL(file);

    const link = document.createElement("a");
    link.href = url;
    link.download = "view-counts.json";
    link.click();

    URL.revokeObjectURL(url);


})

function updateHeading () {


    if (clicks === 0) {

        header.style.color = 'gray';
        minus.disabled = true;
    }else {

        header.style.color = 'green';
        minus.disabled = false;


    }

    if (clicks === 1){

        header.textContent = `You clicked ${clicks} time`;

    }else {


        header.textContent = `You clicked ${clicks} times`;
    }
}

function updateMessage () {

    messageText.textContent = `${messages[messageIndex].text} — ${messages[messageIndex].author}`;

    messagePosition.textContent = `${messageIndex + 1} of ${messages.length}`;

    tracker[messageIndex] += 1;
    saveCounts();
    displayCount();



}

function displayCount() {

    let totalViews = 0;


    if (tracker[messageIndex] === 1) { 
    
        counter.textContent = `Shown ${tracker[messageIndex]} time`;

    }else {
        
        counter.textContent = `Shown ${tracker[messageIndex]} times`;

    }

    for (let i =0; i < tracker.length; i++){

        totalViews += tracker[i];
    }

    totalViewDisplay.textContent = `Total views: ${totalViews}`;


}

function saveCounts(){

    const json = JSON.stringify(tracker);

    localStorage.setItem("viewCounts", json);


}

const savedText = localStorage.getItem("viewCounts");

if (savedText !== null) {

    tracker = JSON.parse(savedText);
}

function areCountsValid(counts) {

    if(!Array.isArray(counts) || counts.length !== messages.length){

        return false;

    }else {
        for(let i = 0; i < counts.length; i++){

            if(!Number.isInteger(counts[i])){
                return false;
            }else if (counts[i] < 0) {
                    return false;
                    }
        }
        return true;

    }  

}

updateMessage();

updateHeading();