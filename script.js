
// =================================
// NAVIGASI ANTAR HALAMAN
// =================================

const navLinks = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page");

navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        // Mengambil nama halaman yang dipilih
        const targetPage = link.dataset.page;

        // Menyembunyikan seluruh halaman
        pages.forEach((page) => {
            page.classList.remove("active");
            page.hidden = true;
        });

        // Menampilkan halaman yang dipilih
        const selectedPage = document.getElementById(targetPage);

        if (selectedPage) {
            selectedPage.hidden = false;
            selectedPage.classList.add("active");
        }

        // Menghapus status aktif dari seluruh menu
        navLinks.forEach((nav) => {
            nav.classList.remove("active");
            nav.removeAttribute("aria-current");
        });

        // Memberikan warna aktif pada menu yang dipilih
        link.classList.add("active");
        link.setAttribute("aria-current", "page");

    });

});


// =================================
// FORM KONTAK
// =================================

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
    }

    formStatus.textContent =
        "Formulir berhasil divalidasi. Pengiriman pesan belum terhubung ke server.";

    contactForm.reset();

});
