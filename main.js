const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");
const yearLabel = document.querySelector("#year");
const helloButton = document.querySelector("#hello-button");

if (yearLabel) {
    yearLabel.textContent = new Date().getFullYear();
}

if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
        const isOpen = menuButton.getAttribute("aria-expanded") === "true";

        menuButton.setAttribute("aria-expanded", String(!isOpen));
        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Open navigation" : "Close navigation"
        );
        navigation.classList.toggle("is-open", !isOpen);
    });

    navigation.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Open navigation");
            navigation.classList.remove("is-open");
        });
    });
}

if (helloButton) {
    helloButton.addEventListener("click", () => {
        window.location.href =
            "mailto:hello@brightside.example?subject=Let's%20make%20something%20good";
    });
}
