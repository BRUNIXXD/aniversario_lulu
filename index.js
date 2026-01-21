window.addEventListener("scroll", () => {
    const setinha = document.querySelector(".setinha");

    if (window.scrollY > 100) {
        setinha.classList.add("hide");
    }
});



function revealOnScroll() {
    const reveals = document.querySelectorAll(".reveal");

    reveals.forEach((element) => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const revealPoint = 50;

        if (elementTop < windowHeight - revealPoint) {
            element.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);

