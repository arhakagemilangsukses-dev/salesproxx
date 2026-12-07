const SUPABASE_URL = 'https://nvvxwaqykvtbxqlyqujr.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im52dnh3YXF5a3Z0YnhxbHlxdWpyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY2NTM2ODcsImV4cCI6MjExMjIyOTY4N30.67JcyJHGIMetWCqaY9deRUm78tY78o8B9ETN1VQWF-w';

// Perbaikan: variabel diberi nama supabaseClient agar tidak bentrok dengan sistem
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

window.onload = async () => {
    const { data: { session } } = await supabaseClient.auth.getSession();
    if (session) {
        showDashboard(session.user);
    }
};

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

async function logout() {
    await supabaseClient.auth.signOut();
    document.getElementById('dashboard-section').style.display = 'none';
    document.getElementById('auth-section').style.display = 'block';
}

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

function showDashboard(user) {
    document.getElementById('auth-section').style.display = 'none';
    document.getElementById('register-section').style.display = 'none';
    document.getElementById('dashboard-section').style.display = 'block';
    const nama = user.user_metadata.full_name || user.email;
    document.getElementById('welcome-text').innerText = `Halo, ${nama}. Anda berhasil login.`;
}
