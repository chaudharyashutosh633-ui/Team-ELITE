/* 3 Dot Menu */

const menuIcon = document.getElementById("menuIcon");

const popupMenu = document.getElementById("popupMenu");

menuIcon.addEventListener("click", () => {

  if (popupMenu.style.display === "flex") {

    popupMenu.style.display = "none";

  }

  else {

    popupMenu.style.display = "flex";

  }

});

/* Close Menu */

window.addEventListener("click", (e) => {

  if (
    !menuIcon.contains(e.target) &&
    !popupMenu.contains(e.target)
  ) {

    popupMenu.style.display = "none";

  }

});

/* Dark Mode */

const darkModeToggle = document.getElementById("darkModeToggle");

darkModeToggle.addEventListener("click", () => {

  document.body.classList.toggle("light-mode");

});

/* Subjects */

const branchSelect = document.getElementById("branchSelect");

const subjectsContainer = document.getElementById("subjectsContainer");

const subjectsData = {

  CSE: [
    "Mathematics",
    "Programming for Problem Solving",
    "Data Structures",
    "DBMS",
    "Operating Systems"
  ],

  IT: [
    "Web Development",
    "Computer Networks",
    "Java Programming",
    "Python",
    "Cloud Computing"
  ],

  ECE: [
    "Digital Electronics",
    "Signals & Systems",
    "Microprocessors",
    "Communication Systems"
  ],

  Electrical: [
    "Electrical Machines",
    "Power Systems",
    "Circuit Theory",
    "Control Systems"
  ],

  Mechanical: [
    "Engineering Mechanics",
    "Thermodynamics",
    "Manufacturing Process",
    "Fluid Mechanics"
  ],

  Civil: [
    "Surveying",
    "Structural Analysis",
    "Concrete Technology"
  ]

};

branchSelect.addEventListener("change", () => {

  const selectedBranch = branchSelect.value;

  subjectsContainer.innerHTML = "";

  if (subjectsData[selectedBranch]) {

    subjectsData[selectedBranch].forEach((subject) => {

      const subjectCard = document.createElement("div");

      subjectCard.classList.add("subject-card");

      subjectCard.innerText = subject;

      subjectsContainer.appendChild(subjectCard);

    });

  }

});