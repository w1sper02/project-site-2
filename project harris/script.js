// 1. let and const
const name = " harris";
let welcome = document.getElementById("welcome-message");

// 2. Template literal + typing effect
const message = `Welcome to ${name}'s Portfolio! (Enter at your own risk 😅)`;
welcome.innerHTML = `<span class="typing">${message}</span>`;

// 3. Skills
const skills = ["Edit Video 🎥", "Photography 📸" , "React ⚛️", "Fixing Stuff 🟢"];
const skillsList = document.getElementById("skills-list");
skills.forEach((skill, index) => {
  let li = document.createElement("li");
  li.textContent = skill;
  li.style.animationDelay = `${index * 0.2}s`;
  skillsList.appendChild(li);
});

// 4. Destructuring
const hobbies = ["anime ⛩️🌸🍥☯🍜", "Gaming 🎮", "Sleeping 😴.", "Photography 📸"];
const [firstHobby, secondHobby, ...otherHobbies] = hobbies;

// 5. Spread operator
const moreHobbies = [...hobbies, "Cooking 👨‍🍳", "Cycling 🚴"];

// Show hobbies
document.getElementById("show-hobbies").addEventListener("click", () => {
  const hobbiesList = document.getElementById("hobbies-list");
  hobbiesList.innerHTML = "";
  moreHobbies.forEach((hobby, index) => {
    let li = document.createElement("li");
    li.textContent = hobby;
    li.style.animationDelay = `${index * 0.2}s`;
    hobbiesList.appendChild(li);
  });
});

// 6. Random Jokes
const jokes = [
  "Why do programmers prefer dark mode? Because light attracts bugs! 🐞",
  "I told my computer I needed a break... now it won’t stop sending me Kit-Kats 🍫",
  "Debugging: being the detective in a crime movie where you are also the murderer 🔍",
  "Why was the JavaScript developer sad? Because he didn’t ‘null’ his feelings 😢"
];

document.getElementById("joke-btn").addEventListener("click", () => {
  const jokeDisplay = document.getElementById("joke-display");
  const randomJoke = jokes[Math.floor(Math.random() * jokes.length)];
  jokeDisplay.textContent = randomJoke;
});

// 7. Random Fun Facts
const funFacts = [
  "Fun Facts See more......",
  "I drink more coffee than water ☕",
  "My code works perfectly... until someone else looks at it 👀",
  "I talk to my code like it’s a person (and sometimes it talks back)."
];

document.getElementById("fact-btn").addEventListener("click", () => {
  const factDisplay = document.getElementById("fact-display");
  const randomFact = funFacts[Math.floor(Math.random() * funFacts.length)];
  factDisplay.textContent = randomFact;
});

// 8. Responsive Navbar Toggle
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");
hamburger.addEventListener("click", () => navLinks.classList.toggle("show"));
