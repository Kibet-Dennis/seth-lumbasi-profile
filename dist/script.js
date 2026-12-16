const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");
function closeMenu() {
    if (!menuToggle || !siteNav)
        return;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    siteNav.classList.remove("is-open");
}
if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", String(!isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
        siteNav.classList.toggle("is-open", !isOpen);
    });
    siteNav.addEventListener("click", (event) => {
        if (event.target instanceof Element && event.target.closest("a"))
            closeMenu();
    });
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape")
            closeMenu();
    });
}
const year = document.querySelector("#year");
if (year)
    year.textContent = String(new Date().getFullYear());
