// Stars Animation
const canvas = document.getElementById('stars-canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = 400;

const stars = [];
const numStars = 150;

for (let i = 0; i < numStars; i++) {
    stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2 + 0.5,
        speed: Math.random() * 0.5 + 0.2,
        opacity: Math.random() * 0.5 + 0.5
    });
}

function animateStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(star => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = 'rgba(255, 255, 255, 0.5)';
        ctx.fill();
        star.x -= star.speed;
        if (star.x < 0) star.x = canvas.width;
    });
    requestAnimationFrame(animateStars);
}

animateStars();

// Form Submission to WhatsApp
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const device = document.getElementById('device').value;
    const message = document.getElementById('message').value || 'لا توجد ملاحظات إضافية';
    
    // Validate phone number
    if (!/^[0-9]{10,11}$/.test(phone)) {
        alert('يرجى إدخال رقم هاتف صحيح (10 أو 11 رقمًا).');
        return;
    }
    
    // Construct WhatsApp message
    const whatsappMessage = `طلب صيانة كريازي\nالاسم: ${name}\nرقم الهاتف: ${phone}\nنوع الجهاز: ${device}\nالرسالة: ${message}`;
    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/01015999995?text=${encodedMessage}`;
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
    
    // Reset form
    this.reset();
    alert('تم إرسال طلبك بنجاح عبر واتساب!');
});

// Smooth Scroll
document.querySelectorAll('a.nav-link').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Resize Canvas
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = 400;
});