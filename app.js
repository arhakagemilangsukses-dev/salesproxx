const SUPABASE_URL = 'https://nvvxwaqykvtbxqlyqujr.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im52dnh3YXF5a3Z0YnhxbHlxdWpyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY2NTM2ODcsImV4cCI6MjExMjIyOTY4N30.67JcyJHGIMetWCqaY9deRUm78tY78o8B9ETN1VQWF-w';

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Cek apakah pengguna sudah login sebelumnya
window.onload = async () => {
    const { data: { session } } = await supabaseClient.auth.getSession();
    if (session) {
        showDashboard(session.user);
    }
};

// Fungsi Login
async function login() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
    
    if (error) {
        alert('Gagal Login: ' + error.message);
    } else {
        showDashboard(data.user);
    }
}

// Fungsi Daftar
async function register() {
    const fullname = document.getElementById('fullname').value;
    const email = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-password').value;

    const { data, error } = await supabaseClient.auth.signUp({
        email: email,
        password: password,
        options: { data: { full_name: fullname } }
    });

    if (error) {
        alert('Gagal Daftar: ' + error.message);
    } else {
        alert('Pendaftaran berhasil! Silakan login.');
        toggleRegister(); 
    }
}

// Fungsi Logout
async function logout() {
    await supabaseClient.auth.signOut();
    // Sembunyikan dashboard, tampilkan login
    document.getElementById('app-layout').style.display = 'none';
    document.getElementById('auth-wrapper').style.display = 'flex';
}

// Fungsi untuk pindah tampilan Login/Daftar
function toggleRegister() {
    const loginSec = document.getElementById('auth-section');
    const regSec = document.getElementById('register-section');
    if (loginSec.style.display === 'none') {
        loginSec.style.display = 'block';
        regSec.style.display = 'none';
    } else {
        loginSec.style.display = 'none';
        regSec.style.display = 'block';
    }
}

// Fungsi menampilkan Dashboard setelah login
function showDashboard(user) {
    // Sembunyikan halaman login, tampilkan aplikasi utama
    document.getElementById('auth-wrapper').style.display = 'none';
    document.getElementById('app-layout').style.display = 'flex';
    
    // Ambil nama dari database (atau email jika nama kosong)
    const nama = user.user_metadata.full_name || user.email;
    
    // Tampilkan nama di pojok kanan atas dan di dalam kotak sambutan
    document.getElementById('header-name').innerText = nama;
    document.getElementById('welcome-text').innerText = nama;
}
