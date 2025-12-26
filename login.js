// منع المستخدم المسجل دخوله من إعادة زيارة صفحة تسجيل الدخول
(function () {
    if (typeof State !== 'undefined' && State.isLoggedIn()) {
        window.location.href = 'index.html';
    }
})();

document.getElementById('loginForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (username.trim() && password.trim()) {
        State.login(username);
        window.location.href = 'index.html';
    } else {
        alert('يرجى إدخال اسم المستخدم وكلمة المرور');
    }
});
