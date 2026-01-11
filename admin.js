let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
let table = document.getElementById("bookingTable");

if (bookings.length === 0) {
    table.innerHTML = `<tr><td colspan="6" class="text-center">Tiada tempahan lagi</td></tr>`;
} else {
    bookings.forEach((b, index) => {
        let row = `
        <tr>
            <td>${b.nama}</td>
            <td>${b.telefon}</td>
            <td>${b.servis}</td>
            <td>${b.tarikh}</td>
            <td>${b.masa}</td>
            <td>
                <a href="https://wa.me/${b.telefon.replace(/[^0-9]/g, '')}" 
                   class="btn btn-success btn-sm" target="_blank">
                   WhatsApp
                </a>
                <button class="btn btn-danger btn-sm" onclick="deleteBooking(${index})">
                   Padam
                </button>
            </td>
        </tr>`;
        table.innerHTML += row;
    });
}

function deleteBooking(index) {
    if (confirm("Padam tempahan ini?")) {
        bookings.splice(index, 1);
        localStorage.setItem("bookings", JSON.stringify(bookings));
        location.reload();
    }
}

function logout(){
    localStorage.removeItem("adminLoggedIn");
    window.location.href = "login.html";
}
