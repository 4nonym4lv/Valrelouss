function kirimPesan() {
    const nama = document.getElementById("nama").value;
    const pesan = document.getElementById("pesan").value;

    if (nama === "" || pesan === "") {
        alert("Harap isi nama dan pesan sebelum mengirim!");
    } else {
        alert(`Terima kasih, ${nama}! Pesan Anda telah dikirim.`);
        document.getElementById("formKontak").reset();
    }
}

// Efek animasi muncul saat discroll
const fadeElements = document.querySelectorAll('.fade-in');

function showElementsOnScroll() {
    fadeElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            el.classList.add('show');
        }
    });
}

window.addEventListener('scroll', showElementsOnScroll);
window.addEventListener('load', showElementsOnScroll);
