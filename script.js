// Inisialisasi Library Animasi AOS (Animate On Scroll)
AOS.init({
    duration: 800,  // Kecepatan durasi animasi (milidetik)
    once: true,      // Animasi hanya berjalan sekali saat di-scroll ke bawah
    offset: 100     // Jarak picu animasi dari tepi layar asli
});

// Fitur Navigasi Hamburger Menu untuk Tampilan Mobile
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    const icon = menuToggle.querySelector('i');
    
    // Mengubah ikon hamburger menjadi silang (X) saat menu terbuka
    if(navMenu.classList.contains('active')) {
        icon.classList.replace('fa-bars', 'fa-times');
    } else {
        icon.classList.replace('fa-times', 'fa-bars');
    }
});

// Menutup menu mobile secara otomatis sesaat setelah tautan navigasi di-klik
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuToggle.querySelector('i').classList.replace('fa-times', 'fa-bars');
    });
});