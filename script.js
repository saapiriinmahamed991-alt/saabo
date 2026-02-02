// ================= ROOT =================
const app = document.getElementById("app");
app.style.fontFamily = "Arial, sans-serif";
app.style.backgroundColor = "#F0F6FF";
app.style.margin = "0";
app.style.padding = "0";

// ================= HEADER =================
const header = document.createElement("div");
header.innerText = " Fitness Tracker App";
header.style.backgroundColor = "#0B3C5D"; // dark blue
header.style.color = "white";
header.style.textAlign = "center";
header.style.padding = "20px";
header.style.fontSize = "28px";
header.style.fontWeight = "bold";
app.appendChild(header);

// ================= NAV =================
const nav = document.createElement("div");
nav.style.textAlign = "center";
nav.style.margin = "15px 0";

const sections = {};
const navItems = ["Home", "Services", "About"];

navItems.forEach(name => {
  const btn = document.createElement("button");
  btn.innerText = name;
  btn.style.backgroundColor = "#FFFFFF";
  btn.style.color = "#0B3C5D";
  btn.style.border = "2px solid #0B3C5D";
  btn.style.margin = "5px";
  btn.style.padding = "8px 15px";
  btn.style.cursor = "pointer";
  btn.style.fontWeight = "bold";
  btn.style.borderRadius = "5px";
  btn.onclick = () => showSection(name);
  nav.appendChild(btn);
});

app.appendChild(nav);
app.appendChild(document.createElement("hr"));

// ================= HOME =================
sections.Home = document.createElement("div");
sections.Home.innerHTML = `
  <h2>Home</h2>
  <p>Ku soo dhawoow Fitness Tracker App </p>
`;
app.appendChild(sections.Home);

// ================= SERVICES (FITNESS TRACKER) =================
sections.Services = document.createElement("div");
sections.Services.style.display = "none";
app.appendChild(sections.Services);

const serviceTitle = document.createElement("h2");
serviceTitle.innerText = "Fitness Tracker";
sections.Services.appendChild(serviceTitle);

// INPUTS
const activityInput = document.createElement("input");
activityInput.placeholder = "Exercise name";
activityInput.style.padding = "6px";

const caloriesInput = document.createElement("input");
caloriesInput.type = "number";
caloriesInput.placeholder = "Calories burned";
caloriesInput.style.padding = "6px";
caloriesInput.style.marginLeft = "5px";

const addBtn = document.createElement("button");
addBtn.innerText = "Add Activity";
addBtn.style.backgroundColor = "#1E4FA1";
addBtn.style.color = "white";
addBtn.style.border = "none";
addBtn.style.padding = "6px 12px";
addBtn.style.marginLeft = "5px";
addBtn.style.cursor = "pointer";

sections.Services.append(activityInput, caloriesInput, addBtn);

// LIST
const listTitle = document.createElement("h3");
listTitle.innerText = "Daily Log";
sections.Services.appendChild(listTitle);

const list = document.createElement("ul");
sections.Services.appendChild(list);

// TOTAL
const totalText = document.createElement("p");
totalText.innerHTML = `Total Calories: <span id="total">0</span>`;
sections.Services.appendChild(totalText);

// PROGRESS BAR
const barBox = document.createElement("div");
barBox.style.width = "300px";
barBox.style.background = "#ddd";
barBox.style.height = "20px";
barBox.style.borderRadius = "10px";

const bar = document.createElement("div");
bar.style.height = "20px";
bar.style.width = "0%";
bar.style.borderRadius = "10px";

barBox.appendChild(bar);
sections.Services.appendChild(barBox);

// RESET
const resetBtn = document.createElement("button");
resetBtn.innerText = "Reset Week";
resetBtn.style.backgroundColor = "#FFFFFF";
resetBtn.style.color = "#0B3C5D";
resetBtn.style.border = "2px solid #0B3C5D";
resetBtn.style.padding = "6px 12px";
resetBtn.style.marginTop = "10px";
resetBtn.style.cursor = "pointer";
sections.Services.appendChild(document.createElement("br"));
sections.Services.appendChild(resetBtn);

// ================= ABOUT =================
sections.About = document.createElement("div");
sections.About.style.display = "none";
sections.About.style.backgroundColor = "#E6F0FF";
sections.About.style.padding = "20px";
sections.About.style.borderRadius = "10px";

const aboutTitle = document.createElement("h2");
aboutTitle.innerText = "About Me";
aboutTitle.style.color = "#0B3C5D";
aboutTitle.style.textAlign = "center";

const infoList = document.createElement("ul");
infoList.style.listStyle = "none";
infoList.style.padding = "0";
infoList.style.fontSize = "18px";
infoList.style.color = "#1E4FA1";

const infoData = [
  "Name: Sabriin Mahamed Hersi",
  "ID: C6240145",
  "Class: CNS242",
  "University: JUST",
  "Faculty: IT",
  "Department: Network & Security"
];

infoData.forEach(text => {
  const li = document.createElement("li");
  li.innerText = text;
  li.style.backgroundColor = "#FFFFFF";
  li.style.margin = "8px 0";
  li.style.padding = "10px";
  li.style.borderLeft = "5px solid #0B3C5D";
  li.style.borderRadius = "5px";
  infoList.appendChild(li);
});

sections.About.appendChild(aboutTitle);
sections.About.appendChild(infoList);
app.appendChild(sections.About);

// ================= FOOTER =================
const footer = document.createElement("div");
footer.innerText = "© 2026 Fitness Tracker | Sabriin";
footer.style.backgroundColor = "#0B3C5D";
footer.style.color = "white";
footer.style.textAlign = "center";
footer.style.padding = "15px";
footer.style.marginTop = "20px";
app.appendChild(footer);

// ================= FUNCTIONS =================
function showSection(name) {
  Object.values(sections).forEach(sec => sec.style.display = "none");
  sections[name].style.display = "block";
}

// ================= FITNESS LOGIC =================
let fitnessData = JSON.parse(localStorage.getItem("fitness")) || [];
const goal = 2000;

function renderFitness() {
  list.innerHTML = "";
  let total = 0;

  fitnessData.forEach(item => {
    const li = document.createElement("li");
    li.innerText = `${item.activity} - ${item.calories} cal`;
    list.appendChild(li);
    total += item.calories;
  });

  document.getElementById("total").innerText = total;

  let percent = Math.min((total / goal) * 100, 100);
  bar.style.width = percent + "%";

  // Usage coloring
  if (percent < 40) bar.style.background = "red";
  else if (percent < 70) bar.style.background = "orange";
  else bar.style.background = "green";
}

addBtn.onclick = () => {
  const activity = activityInput.value;
  const calories = Number(caloriesInput.value);
  if (!activity || calories <= 0) return;

  fitnessData.push({ activity, calories });
  localStorage.setItem("fitness", JSON.stringify(fitnessData));
  activityInput.value = "";
  caloriesInput.value = "";
  renderFitness();
};

resetBtn.onclick = () => {
  localStorage.removeItem("fitness");
  fitnessData = [];
  renderFitness();
};

// START
showSection("Home");
renderFitness();