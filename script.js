// اختيار الفورم
const form = document.getElementById('contactForm');

// عند إرسال الفورم
form.addEventListener('submit', function(e) {
    e.preventDefault(); // منع إعادة تحميل الصفحة
    alert('تم إرسال رسالتك بنجاح! شكراً لتواصلك معنا.');
    form.reset(); // إعادة تعيين الحقول
});

// Smooth scroll عند الضغط على الروابط
const links = document.querySelectorAll('nav a');
links.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
    });
});
