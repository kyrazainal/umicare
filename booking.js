document.getElementById("bookingForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let booking = {
        nama: document.getElementById("nama").value,
        telefon: document.getElementById("telefon").value,
        alamat: document.getElementById("alamat").value,
        servis: document.getElementById("servis").value,
        tarikh: document.getElementById("tarikh").value,
        masa: document.getElementById("masa").value,
        catatan: document.getElementById("catatan").value
    };

    // Simpan ke localStorage
    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
    bookings.push(booking);
    localStorage.setItem("bookings", JSON.stringify(bookings));

    // Generate WhatsApp
    let mesej = 
`Tempahan Servis Umicare

Nama: ${booking.nama}
Telefon: ${booking.telefon}
Alamat: ${booking.alamat}
Servis: ${booking.servis}
Tarikh: ${booking.tarikh}
Masa: ${booking.masa}
Catatan: ${booking.catatan}`;

    let whatsappURL = "https://wa.me/60176047142?text=" + encodeURIComponent(mesej);
    window.open(whatsappURL, "_blank");

    alert("Tempahan berjaya dihantar!");
    document.getElementById("bookingForm").reset();
});
