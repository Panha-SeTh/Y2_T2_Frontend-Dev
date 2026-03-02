document.addEventListener("DOMContentLoaded", function () {
    const currentPage = window.location.pathname.split("/").pop();
    const navLinks = document.querySelectorAll("nav a");

    navLinks.forEach((link) => {
        const href = link.getAttribute("href");
        if (href === currentPage || (currentPage === "" && href === "index.html")) {
            link.classList.add("bg-blue-600", "text-white");
            link.classList.remove("bg-gray-100", "text-gray-800");
        } else if (link.classList.contains("bg-blue-600")) {
            link.classList.add("bg-gray-100", "text-gray-800");
            link.classList.remove("bg-blue-600", "text-white");
        }
    });
});
