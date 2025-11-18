var myVariable = "Welcome to CMP-4011 Web-Based Programming";
console.log(myVariable); //prints in the console of the website

var myVariable = "Welcome to CMP-4011 Web-Based Programming Module";
console.log(myVariable);

var letVariable = "This is a let variable";
console.log(letVariable);

letVariable = "This is an updated let variable";
console.log(letVariable);

const constVariable1 = "This is a const variable";
console.log(constVariable1);

const constVarialbe2 = "This is another const variable";
console.log(constVarialbe2);

for (i = 0; i < 5; i++){ //for loop to print myVariable 5 times
    console.log(myVariable + i);
}

const todaysDate = new Date().toDateString();
  const myPara = document.querySelector('.mypara');
  if (myPara) {
    myPara.innerHTML = "Today is " + todaysDate;
    myPara.classList.add('dateColour');
  }

  // --- new paragraph in section ---
  const sectionElement = document.querySelector('section');
  if (sectionElement) {
    const newPara = document.createElement('p');
    newPara.textContent = "Hello, this is a new paragraph!";
    newPara.classList.add('newPara');
    sectionElement.parentNode.insertBefore(newPara, sectionElement);
  }

  const benefitsList = document.querySelector("article ul");
  if (benefitsList) {
    const newListItem = document.createElement("li");
    newListItem.textContent = "Helps improve blood circulation";
    benefitsList.insertBefore(newListItem, benefitsList.lastElementChild);

    const lastListItem = benefitsList.children[benefitsList.children.length - 1];
    benefitsList.removeChild(lastListItem);
  }

  // hamburger menu
  function showNav() {
    const navList = document.querySelector(".main-nav ul");
    if (navList) {
      navList.classList.toggle("shownav");
      console.log("Toggled menu:", navList.classList);
    } else {
      console.warn("nav not found");
    }
  }

  const hamburger = document.querySelector(".hamburger");
  if (hamburger) {
    hamburger.addEventListener("click", showNav);
    console.log("menu found");
  } else {
    console.warn("menu not found");
  }

let myForm = document.querySelector("form");
if(myForm){
  let myName = document.getElementById("name");
  let myEmail = document.getElementById("email");
  let myMessage = document.getElementById("message");
  let confirmMessage = document.querySelector(".confirmMessage");

  myForm.addEventListener("submit", function(event) {
      event.preventDefault();
      const name = myName.value;
      const email = myEmail.value;
      confirmMessage.textContent = `Hi ${name}, your message has been received, we will contact you at ${email}`;
      myForm.reset();
  });
}

const schedule = document.querySelector("#schedule");

const localJsonFile = "data.json";

document.addEventListener('DOMContentLoaded', () => {
  fetch(localJsonFile)
  .then(response => response.json())
  .then(responseData => {
    if (schedule) {
        for (const item of responseData) {
          const article = document.createElement('article');
          article.setAttribute('class', 'services'); 
          const imageElement = document.createElement('img');//image element
          imageElement.src = item.imageURL;
          imageElement.alt = item.alt;
          article.appendChild(imageElement);
          const heading = document.createElement('h4');//heading element
          heading.textContent = item.style;
          article.appendChild(heading);
          const timePara = document.createElement('p');
          timePara.textContent = `Time: ${item.time}`;//paragraph element for time
          article.appendChild(timePara);
          const focusPara = document.createElement('p');
          focusPara.textContent = `Focus: ${item.focus}`;
          article.appendChild(focusPara);
          const benefitsPara = document.createElement('p');
          benefitsPara.textContent = `Benefits: ${item.benefits}`;
          article.appendChild(benefitsPara);
          const levelPara = document.createElement('p');
          levelPara.textContent = `Level: ${item.level}`;
          article.appendChild(levelPara);
          schedule.appendChild(article);//append article to schedule section
        }
      } 
    })
    .catch(error => {
      console.error('error fetching scehdule data:', error);
    });
});

