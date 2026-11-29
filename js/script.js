
const categoryTitle = document.querySelector(".skills-category h3");
const categoryNumber = document.querySelector(".skills-category span");
const categorySection = document.querySelector(".skills-category");
const skillsContainer = document.querySelector(".skills-container");
const dotsContainer = document.querySelector(".skills-dots");
const nextButton = document.querySelectorAll(".nav-arrow")[1];
const prevButton = document.querySelectorAll(".nav-arrow")[0];

const skillLogos = {
    "JavaScript": "images/javascript.svg",
    "Java": "images/java.svg",
    "Python": "images/python.svg",
    "C++": "images/c-plusplus.svg",
    "HTML": "images/html-5.svg",
    "CSS": "images/css-3.svg",
    "MySQL": "images/mysql-icon.svg",
    "Git": "images/git.svg",
    "Github": "images/github-color.svg",
    "VS Code": "images/visual-studio-code.svg",
    "Linux": "images/linux-tux.svg",
    "Networking":"images/network.svg",
    "Nmap":"images/nmap.svg",
    "SQL":"images/sql.svg"
};

const categories =[
    {
        title: "Programming Languages",
        color: "#39FF14",
        skills: ["JavaScript", "Java", "Python", "C++"]
    },
    {
        title: "Frontend Development",
        color: "#20C9E8",
        skills: ["HTML", "CSS"]
    },
    {
        title: "Backend Development",
        color: "#A78BFA",
        skills: ["Java"]
    },
    {
        title: "Databases",
        color: "#FF922B",
        skills: ["MySQL", "SQL"]
    },
    {
        title: "Tools & Platforms",
        color: "#A855F7",
        skills: ["Git", "Github", "VS Code", "Linux"]
    },
    {
        title: "Cybersecurity",
        color: "#F052A0",
        skills: ["Networking", "Nmap"]
    }
];

let currentIndex = 0;
let categoryTimer;

function displaySkills(){
    skillsContainer.innerHTML = "";

    categories[currentIndex].skills.forEach(function(skill,index){
        const card = document.createElement("div");
        card.classList.add("skills-card");
        card.style.animationDelay = `${index * 0.06}s`;

        if(skillLogos[skill]){
            const logo = document.createElement("img");
            logo.src = skillLogos[skill];
            logo.alt = skill +" logo";
            if(skill ==="Github"){
                logo.classList.add("github-logo");
            }

            if(skill === "Networking"){
                logo.classList.add("networking-logo");
            }

             if(skill === "SQL"){
                logo.classList.add("sql-logo");
            }

            card.appendChild(logo);
        }

        const skillName = document.createElement("h3");
        skillName.textContent = skill;

        card.appendChild(skillName);
        skillsContainer.appendChild(card);
    });
}

function displayDots(){
    dotsContainer.innerHTML ="";

    categories.forEach(function(category, index){
        const dot =document.createElement("button");

        dot.type = "button";
        dot.classList.toggle("active",index === currentIndex);
        dot.setAttribute("aria-label",`Go to ${category.title}`);

        dot.addEventListener("click",function(){
            currentIndex = index;
            updateCategory();
        });

        dotsContainer.appendChild(dot);
    });
}

function updateCategory(){


    clearTimeout(categoryTimer);
    categorySection.classList.add("changing");

    categoryTimer = setTimeout(function(){
        const category = categories[currentIndex];

        categoryTitle.textContent = category.title;
        categoryNumber.textContent = `0${currentIndex + 1} / 06`;

        document.documentElement.style.setProperty(
            "--skill-color",
            category.color
        );

        document.querySelector("#skills").style.background =
            `radial-gradient(circle,${category.color}22,#080808 65%)`;

        displaySkills();
        displayDots();

        categorySection.classList.remove("changing");
    }, 250);
}

nextButton.addEventListener("click",function(){
    currentIndex++;

    if (currentIndex >= categories.length){
        currentIndex = 0;
    }

    updateCategory();
});

prevButton.addEventListener("click",function(){
    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = categories.length-1;
    }

    updateCategory();
});

updateCategory();
