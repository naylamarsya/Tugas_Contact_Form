// 1. DOM Selection: Menangkap elemen form dan tempat pesan status
const form = document.getElementById('contactForm');
const statusMessage = document.getElementById('status-message');

// 2. Event Handling: Menambahkan aksi saat form di-submit
form.addEventListener('submit', function(event) {
    // Mencegah halaman refresh (pengiriman asinkron)
    event.preventDefault(); 

    // Mengubah tombol menjadi "Mengirim..."
    const submitBtn = form.querySelector('button');
    submitBtn.textContent = 'Mengirim...';

    // 3. Simulasi Pengiriman Email (Menggunakan setTimeout untuk meniru proses loading API)
    // Sesuai tugas, karena belum ada backend, kita simulasikan delay selama 2 detik
    setTimeout(function() {
        
        // Asumsikan pengiriman berhasil (Kamu bisa bereksperimen dengan logika if/else di sini nanti)
        const isSuccess = true; 

        // 4. DOM Manipulation: Menampilkan umpan balik
        if (isSuccess) {
            // Mengubah isi teks
            statusMessage.textContent = 'Terima kasih! Pesan Anda telah berhasil dikirim.';
            
            // Menghapus class gagal (jika ada) dan menambah class sukses dari CSS
            statusMessage.classList.remove('pesan-gagal');
            statusMessage.classList.add('pesan-sukses');
            
            // Mereset isi formulir agar kosong kembali
            form.reset();
        } else {
            statusMessage.textContent = 'Maaf, terjadi kesalahan saat mengirim pesan.';
            statusMessage.classList.remove('pesan-sukses');
            statusMessage.classList.add('pesan-gagal');
        }

        // Kembalikan teks tombol
        submitBtn.textContent = 'Kirim Pesan';

    }, 2000); // 2000 milidetik = 2 detik
});