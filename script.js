const atelierSection = document.querySelector(".the_atelier");
const atelierDiv = document.querySelector(".atelier_div");

// Create two visual copies of the existing image
const splitContainer = document.createElement("div");
splitContainer.className = "atelier_split";

splitContainer.innerHTML = `
    <div class="split_top">
        <img src="assets/atelier-img.jpg" alt="">
    </div>

    <div class="split_bottom">
        <img src="assets/atelier-img.jpg" alt="">
    </div>
`;

atelierDiv.appendChild(splitContainer);

const topPart = splitContainer.querySelector(".split_top");
const bottomPart = splitContainer.querySelector(".split_bottom");

window.addEventListener("scroll", () => {

    const rect = atelierSection.getBoundingClientRect();

    const progress = Math.min(
        Math.max(-rect.top / (atelierSection.offsetHeight - window.innerHeight), 0),
        1
    );

    const movement = progress * 110;

    topPart.style.transform = `translateY(-${movement}%)`;
    bottomPart.style.transform = `translateY(${movement}%)`;

});


/* SCROLL REVEAL */

/* SCROLL REVEAL ON EVERY SCROLL */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {

            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            } else {
                entry.target.classList.remove("active");
            }

        });
    },
    {
        threshold: 0.15
    }
);

revealElements.forEach((element) => {
    revealObserver.observe(element);
});