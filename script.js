// day date time
const date = document.querySelector(".date");
const day = document.querySelector(".day");
function time () {
const now = new Date();
day.textContent = now.toLocaleTimeString();
date.textContent  = now.toDateString();
}
time()
setInterval(() => {
    time()
}, 1000);

//to do list

const dashboard = document.querySelector(".dashboard")
const todoCard = document.querySelector(".card.todo")
const popUpContainer = document.querySelector(".popUpContainer")
const popUpPage = document.querySelector(".popUpPage")
const back = document.querySelector(".back")

todoCard.addEventListener('click',() => {
    popUpContainer.style.display = "block";
    dashboard.style.display = "none";

    popUpPage.innerHTML = ` <div class="box">
        <h1 class="heading">To Do List 📔</h1>
        <div class="add_task">
            <input class="taskInput" type="text" placeholder="add your task here">
            <button class="add_task_button">Add</button>
        </div>
        <div class="tasks">
          </div>
      </div>`


      const input = document.querySelector(".taskInput")
      const addTask= document.querySelector(".add_task_button")
      const tasks = document.querySelector(".tasks")
      
     
      

      addTask.addEventListener('click',() => {
        const inpValue = input.value;
        const task = document.createElement("li")
        task.textContent = inpValue;
        tasks.appendChild(task);
        const delbtn = document.createElement("button")
      delbtn.innerHTML = "&times"
        task.appendChild(delbtn);
        input.value = "";


        delbtn.addEventListener('click',() => {
            task.remove();
        })
      })

      
})

back.addEventListener('click',() => {
    popUpContainer.style.display = "none";
    dashboard.style.display = "block";
})

//planner

const planner = document.querySelector(".card.planner")

planner.addEventListener('click',() => {
    dashboard.style.display = "none";
    popUpContainer.style.display = "block";


    popUpPage.innerHTML = `<h1>Daily Planner</h1>`
    for(let i = 9; i <= 21; i++){
    const slot = document.createElement("div");
    slot.className = "slot";
    let time;
    if(i < 12){
        time = `${i}:00 AM`
    }else{
        time = `${i}:00 PM`
    }
    slot.innerHTML = 
        `<div class="taskText">
        <p> ${time}</p>
        </div>
        <input type="text" placeholder="Enter task"/>
        <button class="saveBtn">Save</button>
    ;
   `
   popUpPage.appendChild(slot)
}
    }
)
    
const pomodoro = document.querySelector(".card.pomodoro")

pomodoro.addEventListener('click',() => {
    dashboard.style.display = "none";
    popUpContainer.style.display = "block";


    popUpPage.innerHTML = `<h1>POMODORO</h1>
    <div class="timerDisplay"></div>
    <button class="start">Start</button>
    <button class="pause">Pause</button>
    <button class="reset">Reset</button>
    `
    const timerDisplay = document.querySelector(".timerDisplay")
    const startBtn = document.querySelector(".start")
    const pauseBtn = document.querySelector(".pause")
    const resetBtn = document.querySelector(".reset")


    let totalSeconds = 1500;
    let intervalId;
    const minutes = Math.floor(totalSeconds/60) ;
    const seconds = totalSeconds - (minutes*60);
    timerDisplay.textContent = `${String(minutes).padStart(2,"0")} : ${String(seconds).padStart(2,"0")}`;



    startBtn.addEventListener('click', () =>{
    intervalId = setInterval(() => {
        totalSeconds =    totalSeconds-1;
        
    const minutes = Math.floor(totalSeconds/60) ;
    const seconds = totalSeconds - (minutes*60);

    timerDisplay.textContent =timerDisplay.textContent = `${String(minutes).padStart(2,"0")} : ${String(seconds).padStart(2,"0")}`;;
        }, 1000);
    })


    pauseBtn.addEventListener('click', () => {
        clearInterval(intervalId);
    })

    resetBtn.addEventListener('click', () => {
        totalSeconds = 1500;
        const minutes = Math.floor(totalSeconds/60) ;
    const seconds = totalSeconds - (minutes*60);
    timerDisplay.textContent = `${String(minutes).padStart(2,"0")} : ${String(seconds).padStart(2,"0")}`;
    })


})


const motivation = document.querySelector(".card.motivation")

motivation.addEventListener('click', () => {
    dashboard.style.display = 'none';
    popUpContainer.style.display = 'block';


    popUpPage.innerHTML = `<h1>Daily Motivation</h1>
    
    <p class='quote'></p>
    <p class='author'></p>
    <button class='newQuote' >New quote</button>
    `

    const quote = document.querySelector(".quote")
    const author = document.querySelector(".author")
    const quoteBtn = document.querySelector(".newQuote")

    async function getQuote() {
        const response = await fetch("https://dummyjson.com/quotes/random")
       const data = await response.json()
      quote.textContent = (data.quote)
       author.textContent =`-${data.author}`


    }

    
       quoteBtn.addEventListener('click', () => {
        getQuote();
       })
getQuote();
})


const weather = document.querySelector('.card.weather')

const city = document.querySelector(".city")
const temperature = document.querySelector(".temperature")
const condition = document.querySelector(".condition")

async function getWeather() {
    const response = await fetch("https://api.open-meteo.com/v1/forecast?latitude=28.6139&longitude=77.2090&current=temperature_2m,weather_code")

    const data = await response.json();
    console.log(data)
    temperature.textContent = `${data.current.temperature_2m} C`
    let weatherText = "";
   if (data.current.weather_code === 0) {
    weatherText = "☀️ Clear Sky";
}
else if (data.current.weather_code === 1) {
    weatherText = "🌤️ Mainly Clear";
}
else if (data.current.weather_code === 2) {
    weatherText = "⛅ Partly Cloudy";
}
else if (data.current.weather_code === 3) {
    weatherText = "☁️ Cloudy";
}
else if (data.current.weather_code === 61) {
    weatherText = "🌦️ Light Rain";
}
else if (data.current.weather_code === 63) {
    weatherText = "🌧️ Rain";
}
else if (data.current.weather_code === 80) {
    weatherText = "🌦️ Rain Showers";
}
else if (data.current.weather_code === 95) {
    weatherText = "⛈️ Thunderstorm";
}
else if (data.current.weather_code === 96) {
    weatherText = "⛈️ Thunderstorm with Hail";
}
else if (data.current.weather_code === 99) {
    weatherText = "🌩️ Heavy Thunderstorm";
}
else {
    weatherText = "Weather unavailable";
}
    condition.textContent = weatherText;
}

getWeather()


city.textContent = "Delhi"




const goals = document.querySelector('.card.goals')
goals.addEventListener('click',() => {
    popUpContainer.style.display = "block";
    dashboard.style.display = "none";

    popUpPage.innerHTML = ` <div class="box">
        <h1 class="heading">Goals</h1>
        <div class="add_task">
            <input class="taskInput" type="text" placeholder="add your task here">
            <button class="add_task_button">Add</button>
        </div>
        <div class="tasks">
          </div>
      </div>`


      const input = document.querySelector(".taskInput")
      const addTask= document.querySelector(".add_task_button")
      const tasks = document.querySelector(".tasks")
      
     
      

      addTask.addEventListener('click',() => {
        const inpValue = input.value;
        const task = document.createElement("li")
        task.textContent = inpValue;
        tasks.appendChild(task);
        const delbtn = document.createElement("button")
      delbtn.innerHTML = "&times"
        task.appendChild(delbtn);
        input.value = "";


        delbtn.addEventListener('click',() => {
            task.remove();
        })
      })



})


const themeToggle = document.querySelector(".theme-toggle");
const themeIcon = themeToggle.querySelector(".icon");
const themeLabel = themeToggle.querySelector(".label");

themeToggle.addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    document.documentElement.setAttribute("data-theme", isDark ? "light" : "dark");
    themeIcon.textContent = isDark ? "🌙" : "☀️";
    themeLabel.textContent = isDark ? "Dark mode" : "Light mode";
});
      