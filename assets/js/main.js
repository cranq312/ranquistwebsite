document.addEventListener("DOMContentLoaded", function() {
    const body = document.body;
    const menuToggle = document.querySelector(".menu-toggle");
    const menu = document.getElementById("menu");
    const closeButton = menu ? menu.querySelector(".menu-close") : null;
    const backdrop = document.getElementById("menu-backdrop");

    requestAnimationFrame(function() {
        body.classList.remove("is-preload");
    });

    if (!menuToggle || !menu || !closeButton || !backdrop) {
        return;
    }

    function setMenuOpen(open) {
        body.classList.toggle("is-menu-visible", open);
        menuToggle.setAttribute("aria-expanded", String(open));

        if (open) {
            closeButton.focus();
        } else {
            menuToggle.focus();
        }
    }

    menuToggle.addEventListener("click", function() {
        setMenuOpen(!body.classList.contains("is-menu-visible"));
    });

    closeButton.addEventListener("click", function() {
        setMenuOpen(false);
    });

    backdrop.addEventListener("click", function() {
        setMenuOpen(false);
    });

    document.addEventListener("keydown", function(event) {
        if (event.key === "Escape" && body.classList.contains("is-menu-visible")) {
            setMenuOpen(false);
        }
    });
});