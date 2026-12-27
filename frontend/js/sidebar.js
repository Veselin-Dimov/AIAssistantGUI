const sidebar = document.getElementById("sidebar");
const openSidebarButton = document.getElementById("openSidebarButton");
const closeSidebarButton = document.getElementById("closeSidebarButton");

function openSidebar() {
    document.body.classList.add("sidebar-open");
}

function closeSidebar() {
    document.body.classList.remove("sidebar-open");
}

function closeSidebarWithOutsideClick(event) {
    if (!sidebar.contains(event.target) && !openSidebarButton.contains(event.target)) {
        closeSidebar();
    }
}

function closeSidebarWithEscape(event) {
    if (event.key === "Escape") {
        closeSidebar();
    }
}

openSidebarButton.addEventListener("click", openSidebar);
closeSidebarButton.addEventListener("click", closeSidebar);
document.addEventListener("click", closeSidebarWithOutsideClick);
document.addEventListener("keydown", closeSidebarWithEscape);