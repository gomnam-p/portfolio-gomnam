// مدیریت صفحه لودینگ بسم الله الرحمن الرحیم
document.addEventListener("DOMContentLoaded", () => {
    document.body.classList.add("loading");
    typingEffect();

    setTimeout(() => {
        const intro = document.getElementById("intro-screen");
        if (intro) {
            intro.style.opacity = "0";
            intro.style.visibility = "hidden";
        }
        document.body.classList.remove("loading");
        startScrollAnimations();
    }, 2500);
});

// افکت ماشین تحریر (Typewriter Effect)
const words = ["برنامه نویس فول استک", "توسعه دهنده وب سایبرپانک", "متمسک به ولایت علی (ع)"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typingEffect() {
    const typewriterElement = document.getElementById('typewriter');
    if (!typewriterElement) return;

    const currentWord = words[wordIndex];
    
    if (isDeleting) {
        typewriterElement.innerHTML = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typewriterElement.innerHTML = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentWord.length) {
        typeSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typeSpeed = 500;
    }

    setTimeout(typingEffect, typeSpeed);
}

// =======================================
// شبیه‌ساز ترمینال تعاملی (بخش ۱)
// =======================================
const terminalInput = document.getElementById('terminalInput');
const terminalOutput = document.getElementById('terminalOutput');

if (terminalInput) {
    terminalInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            const command = this.value.trim().toLowerCase();
            processCommand(command);
            this.value = '';
        }
    });
}

function processCommand(cmd) {
    let response = '';
    
    if (cmd === 'help') {
        response = `دستورات معتبر سیستم:<br>
        - <span style="color:#39FF14">skills</span> : نمایش لیست تخصص‌های فنی سرور و فرانت‌اند<br>
        - <span style="color:#39FF14">projects</span> : نمایش پروژه‌های رمزنگاری شده اخیر<br>
        - <span style="color:#39FF14">clear</span> : پاک کردن محیط خط فرمان<br>
        - <span style="color:#39FF14">about</span> : هویت و بیوگرافی توسعه دهنده`;
    } else if (cmd === 'skills') {
        response = `[LOG]: HTML(10/10) | Python(9.8/10) | PHP(9.8/10) | CSS(9.5/10) | Django(9.2/10) | Git(9/10) | Java(8/10) | Node(7/10)`;
    } else if (cmd === 'projects') {
        response = `[FOUND 3 CORE PROJECTS]:<br>1. CyberChat (Django Channels)<br>2. LogPulse (Java/Python Core)<br>3. Core Portfolio (Neon CSS/JS Engine)`;
    } else if (cmd === 'about') {
        response = `نام مستعار: گمنام<br>سمت: Full-Stack Engineer<br>ماموریت: تبدیل ساختارهای پیچیده به سیستم‌های فوق امن. متمسک به امیرالمومنین (ع).`;
    } else if (cmd === 'clear') {
        terminalOutput.innerHTML = '';
        return;
    } else if (cmd === '') {
        return;
    } else {
        response = `دستور <span style="color:#ff5f56">'${cmd}'</span> شناسایی نشد. کلمه help را تایپ کنید.`;
    }

    terminalOutput.innerHTML += `<div style="margin-bottom:5px;"><span style="color:#39FF14">root@gomnam:~#</span> ${cmd}</div>`;
    terminalOutput.innerHTML += `<div style="color:#aaa; margin-bottom:12px; padding-right:10px;">${response}</div>`;
    
    // اسکرول خودکار به انتهای ترمینال
    const termBody = document.getElementById('terminalBody');
    termBody.scrollTop = termBody.scrollHeight;
}

// =======================================
// ابزار آنلاین رمزنگاری سندباکس (بخش ۲)
// =======================================
function runCryptoSandbox() {
    const input = document.getElementById('sandboxInput').value;
    const resultBox = document.getElementById('sandboxResult');
    
    if (!input.trim()) {
        resultBox.innerHTML = 'خطا: لطفاً داده‌ای جهت رمزنگاری وارد کنید.';
        resultBox.style.color = '#ff5f56';
        return;
    }

    resultBox.innerHTML = 'در حال تحلیل داده و اعمال الگوریتم خوارزمی...';
    resultBox.style.color = '#39FF14';

    setTimeout(() => {
        // ایجاد یک رشته شبه هش نئونی برای شبیه‌سازی مکانیزم سرور
        let fakeHash = 'GOMNAM_HASH_';
        for (let idx = 0; idx < 32; idx++) {
            fakeHash += Math.floor(Math.random() * 16).toString(16).toUpperCase();
        }
        resultBox.innerHTML = `[SUCCESS] الگوریتم با موفقیت اجرا شد.<br>خروجی متناظر سرور (Secure Hash):<br><span style="color:#fff; font-weight:bold;">${fakeHash}</span>`;
    }, 800);
}

// تابع انیمیشن‌های ScrollReveal
function startScrollAnimations() {
    if (typeof ScrollReveal !== 'undefined') {
        const sr = ScrollReveal({
            reset: true,
            distance: '50px',
            duration: 1000,
            delay: 100
        });

        sr.reveal('.hero-content', { delay: 150, origin: 'right' });
        sr.reveal('.hero-avatar', { delay: 200, origin: 'left' });
        sr.reveal('.section-title', { delay: 100, origin: 'top' });
        sr.reveal('.terminal-container', { delay: 200, origin: 'bottom' });
        sr.reveal('.skill-box', { delay: 150, origin: 'bottom', interval: 60 });
        sr.reveal('.sandbox-container', { delay: 200, origin: 'bottom' });
        sr.reveal('.project-card', { delay: 150, origin: 'bottom', interval: 80 });
        sr.reveal('.admin-dashboard-mock', { delay: 200, origin: 'bottom' });
        sr.reveal('#contact', { delay: 100, origin: 'bottom' });
    }
}