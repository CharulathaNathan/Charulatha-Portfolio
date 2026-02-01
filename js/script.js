// ===== Typed.js Animation (only if element exists) =====
const typingEl = document.querySelector(".typing");
if (typingEl) {
    new Typed(".typing", {
        strings: ["MCA Student","Python Developer", "Manual Tester", "Web Developer"],
        typeSpeed: 100,
        backSpeed: 60,
        loop: true
    });
}

// ===== Navigation Active Link Highlight =====
const currentPage = window.location.pathname.split("/").pop(); // e.g., "about.html"
document.querySelectorAll(".aside .nav li a").forEach(link => {
    const linkPage = link.getAttribute("href").split("/").pop();
    if (linkPage === currentPage) {
        link.classList.add("active");
    } else {
        link.classList.remove("active");
    }
});

// ===== Burger Menu / Aside Toggle =====
const navTogglerBtn = document.querySelector(".nav-toggler");
const aside = document.querySelector(".aside");

function toggleAside(forceOpen = null) {
    if (!aside || !navTogglerBtn) return;

    const isOpen = aside.classList.contains("open");
    const newState = forceOpen === null ? !isOpen : forceOpen;

    aside.classList.toggle("open", newState);
    navTogglerBtn.classList.toggle("open", newState);
}

// Burger button click
navTogglerBtn?.addEventListener("click", () => toggleAside());

// Close aside on small screens when nav link is clicked
document.querySelectorAll(".aside .nav li a").forEach(link => {
    link.addEventListener("click", () => {
        if (window.innerWidth < 1200) toggleAside(false);
    });
});

// Optional: Close aside when clicking outside (nice UX)
document.addEventListener("click", (e) => {
    if (window.innerWidth < 1200 && aside.classList.contains("open")) {
        if (!aside.contains(e.target) && !navTogglerBtn.contains(e.target)) {
            toggleAside(false);
        }
    }
});









/*
// ===== Typed.js Animation =====
var typed = new Typed(".typing", {
    strings: ["Python Developer", "Manual Tester", "Web Developer"],
    typeSpeed: 100,
    backSpeed: 60,
    loop: true
});

// ===== Navigation & Sections =====
const nav = document.querySelector(".nav"),
      navList = nav.querySelectorAll("li"),
      totalNavList = navList.length,
      allSection = document.querySelectorAll(".section"),
      totalSection = allSection.length;

// Show section by element
function showSection(element) {
    const targetId = element.getAttribute("href").split("#")[1];

    allSection.forEach(section => section.classList.remove("active"));
    document.getElementById(targetId).classList.add("active");
}

// Add back-section effect
function addBackSection(index) {
    allSection[index].classList.add("back-section");
}

// Remove back-section from all
function removeBackSection() {
    allSection.forEach(section => section.classList.remove("back-section"));
}

// Update active nav link
function updateNav(element) {
    const targetId = element.getAttribute("href").split("#")[1];
    navList.forEach((li, idx) => {
        const a = li.querySelector("a");
        a.classList.remove("active");
        if (a.getAttribute("href").split("#")[1] === targetId) {
            a.classList.add("active");
        }
    });
}

// Navigation click
navList.forEach((li, i) => {
    const a = li.querySelector("a");
    a.addEventListener("click", function(e) {
        removeBackSection();

        // Add back-section to the previously active
        navList.forEach((navLi, idx) => {
            const navA = navLi.querySelector("a");
            if (navA.classList.contains("active")) addBackSection(idx);
            navA.classList.remove("active");
        });

        this.classList.add("active");
        showSection(this);

        // Close aside on smaller screens
        if (window.innerWidth < 1200) toggleAside(false);
    });
});

// Hire-me button click
document.querySelector(".hire-me")?.addEventListener("click", function() {
    const sectionIndex = parseInt(this.getAttribute("data-section-index"));
    showSection(this);
    updateNav(this);
    removeBackSection();
    addBackSection(sectionIndex);

    // Close aside on smaller screens
    if (window.innerWidth < 1200) toggleAside(false);
});

// ===== Aside / Burger Menu =====
const navTogglerBtn = document.querySelector(".nav-toggler"),
      aside = document.querySelector(".aside");

// Toggle aside
function toggleAside(forceOpen = null) {
    const isOpen = aside.classList.contains("open");
    const newState = forceOpen === null ? !isOpen : forceOpen;

    aside.classList.toggle("open", newState);
    navTogglerBtn.classList.toggle("open", newState);
  //  allSection.forEach(section => section.classList.toggle("open", newState));
}

// Burger button click
navTogglerBtn?.addEventListener("click", () => toggleAside());

// Close aside when clicking nav links (on small screens)
document.querySelectorAll(".aside .nav li a").forEach(link => {
    link.addEventListener("click", () => {
        if (window.innerWidth < 1200) toggleAside(false);
    });
});
*/










/*var typed = new Typed(".typing",{
    strings:["Python Developer", "Manual Tester", "Web Developer"],
    typeSpeed:100,
    backSpeed:60,
    loop:true
})

const nav = document.querySelector(".nav"),
    navList = nav.querySelectorAll("li"),
    totalNavList = navList.length;
    allSection = document.querySelectorAll(".section"),
    totalSection = allSection.length;

    for(let i=0; i<totalNavList; i++)
    {
        const a = navList[i].querySelector("a");
        a.addEventListener("click", function()
    {
         removeBackSection();
        for(let j=0;j<totalNavList; j++)
        {
            if(navList[j].querySelector("a").classList.contains("active"))
            {
                addBackSection(j);
                //allSection[j].classList.add("back-section");
            }
            navList[j].querySelector("a").classList.remove("active");
        }
        this.classList.add("active")
        showSection(this);
    })
    }
    function removeBackSection()
    {
        for(let i=0; i<totalSection; i++)
        {
            allSection[i].classList.remove("back-section");
        }
    }
    function addBackSection(j)
    {
        allSection[j].classList.add("back-section");
    }
    function showSection(element)
    {
        for(let i=0; i<totalSection; i++)
        {
            allSection[i].classList.remove("active");
        }
         const target = element.getAttribute("href").split("#")[1];
         document.querySelector("#" + target).classList.add("active")
    }   

    function updateNav(element)
    {
        for(i=0; i<totalNavList; i++)
        {
            navList[i].querySelector("a").classList.remove("active");
            const target = element.getAttribute("href").split("#")[1];
            if(target === navList[i].querySelector("a").getAttribute("href").split("#")[1])
            {
                navList[i].querySelector("a").classList.add("active");
            }
        }
    }

    document.querySelector(".hire-me").addEventListener("click", function()
{
    const sectionIndex = this.getAttribute("data-section-index");
    showSection(this);
    updateNav(this);
    removeBackSection();
    addBackSection(sectionIndex);
})
    
    const navTogglerBtn = document.querySelector(".nav-toggler"),
    aside = document.querySelector(".aside");
    if(navTogglerBtn && aside) 
    {
    navTogglerBtn.addEventListener("click",() => {
        asideSectionTogglerBtn();
    })
}  
    function asideSectionTogglerBtn()
    {
        aside.classList.toggle("open");
        navTogglerBtn.classList.toggle("open");
        for(let i=0; i<totalSection; i++)
        {
            allSection[i].classList.toggle("open");
        }
    }

    const navLinks = document.querySelectorAll(".aside .nav li a");
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        if(window.innerWidth < 1200) {
            aside.classList.remove("open");
              navTogglerBtn.classList.remove("open");
        }
    });
});
*/