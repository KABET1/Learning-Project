const chatFab = document.getElementById('chatFabBtn');
const chatContainer = document.getElementById('chatContainer');
const closeChat = document.getElementById('closeChatBtn');
let isChatOpen = false;
function animateButton() {
    chatFab.style.transform = 'scale(0.9)';
    setTimeout(() => {
        chatFab.style.transform = 'scale(1)';
    }, 150);
}
function shakeButton() {
    chatFab.style.animation = 'shake 0.3s ease-in-out';
    setTimeout(() => {
        chatFab.style.animation = '';
    }, 300);
}
const shakeAnimation = document.createElement('style');
shakeAnimation.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
`;
document.head.appendChild(shakeAnimation);
function openChat() {
    if (isChatOpen) return;
    
    chatContainer.style.display = 'flex';
    
    setTimeout(() => {
        chatContainer.classList.add('open');
        chatContainer.style.animation = 'slideUp 0.4s cubic-bezier(0.34, 1.2, 0.64, 1)';
    }, 10);
    
    animateButton();
    
    chatFab.style.background = 'linear-gradient(145deg, #3b82f6, #1e40af)';
    
    isChatOpen = true;
    
    setTimeout(() => {
        const chatInput = document.getElementById('chatInput');
        if (chatInput) chatInput.focus();
    }, 400);
    
    console.log(' تم فتح الدردشة');
}

function closeChatFn() {
    if (!isChatOpen) return;
    
    shakeButton();
    
    chatContainer.style.animation = 'slideDown 0.35s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards';
    
    setTimeout(() => {
        chatContainer.classList.remove('open');
        chatContainer.style.animation = '';
        chatContainer.style.display = 'none';
    }, 300);
    
    chatFab.style.background = 'linear-gradient(145deg, #2563eb, #1e40af)';
    
    isChatOpen = false;
    
    console.log(' تم إغلاق الدردشة');
}

const slideDownAnimation = document.createElement('style');
slideDownAnimation.textContent = `
    @keyframes slideDown {
        0% {
            opacity: 1;
            transform: translateY(0);
            visibility: visible;
        }
        100% {
            opacity: 0;
            transform: translateY(30px);
            visibility: hidden;
        }
    }
    
    @keyframes bounceIn {
        0% {
            opacity: 0;
            transform: scale(0.8) translateY(20px);
        }
        60% {
            opacity: 0.8;
            transform: scale(1.02) translateY(-5px);
        }
        100% {
            opacity: 1;
            transform: scale(1) translateY(0);
        }
    }
    
    .chat-widget-container.open {
        animation: bounceIn 0.45s cubic-bezier(0.34, 1.2, 0.64, 1) !important;
    }
`;
document.head.appendChild(slideDownAnimation);

if (chatFab) {
    chatFab.addEventListener('click', function(e) {
        e.stopPropagation();
        if (isChatOpen) {
            closeChatFn();
        } else {
            openChat();
        }
    });
    console.log('✅ تم ربط زر الشات بتأثير إبداعي');
}

if (closeChat) {
    closeChat.addEventListener('click', function(e) {
        e.stopPropagation();
        closeChatFn();
    });
    console.log('✅ تم ربط زر الإغلاق');
}

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && isChatOpen) {
        closeChatFn();
    }
});

document.addEventListener('click', function(e) {
    if (isChatOpen) {
        if (!chatContainer.contains(e.target) && !chatFab.contains(e.target)) {
            closeChatFn();
        }
    }
});


const allowedTopics = [
    'تاريخ الاردن', 'تاريخ', 'الاردن', 'تربية اسلامية', 'اسلامية', 
    'لغة عربية', 'عربي', 'انجليزي', 'english', 'امتحانات', 'اختبارات', 'الكترونية', 
    'ملخصات', 'مراجعة', 'سنوات سابقة', 'سنوات', 'سابقة', 'امتحان', 'اختبار',
    'مكتبتي التعليمية', 'الموقع', 'قسم', 'مادة', 'صف', 'الصف', 'تحميل', 'ملف', 
    'سؤال', 'اسئلة', 'إجابة', 'اجابة', 'كيف', 'اين', 'ماذا', 'ما هي', 'شكرا', 'شكر'
];

const forbiddenTopics = [
    'كأس العالم', 'كورة', 'مباراة', 'سياسة', 'رئيس', 'وزير', 'اقتصاد', 'بورصة', 'ذهب', 'دولار',
    'الطقس', 'حرارة', 'مطر', 'أخبار', 'حادث', 'صحة', 'مرض', 'دواء', 'تكنولوجيا', 'برمجة',
    'زواج', 'حب', 'افلام', 'مسلسلات', 'اغاني', 'اكلات', 'طبخ', 'سفر', 'سياحة', 'رياضيات', 'علوم'
];

const thanksResponses = [
    'العفو! أنا هنا لخدمتك في أي وقت. هل هناك شيء آخر يمكنني مساعدتك به؟',
    'شكراً جزيلاً لك! يسعدني جداً أن أكون عند حسن ظنك. هل تريد مساعدة في موضوع آخر؟',
    'الله يسلمك! من دواعي سروري مساعدتك. تفضل بأي سؤال آخر يخص مكتبتي التعليمية.',
    'أهلاً وسهلاً بك! أنا سعيد بتقديم المساعدة. هل لديك استفسار آخر عن المواد أو الامتحانات؟',
    'بكل فخر أخدمك! شكراً لتواصلك معي. أتمنى لك التوفيق في دراستك!',
    'العفو من ذهب! أنا في انتظار أسئلتك دائماً. كيف أقدر أفيدك أكثر؟'
];

const siteKnowledge = {
    subjects: {
        'تاريخ الاردن': 'مادة تاريخ الأردن: تغطي تاريخ الأردن من الأنباط إلى العصر الحديث، الثورة العربية الكبرى، تأسيس إمارة شرق الأردن (1921)، وعصور الملوك الهاشميين. الأسئلة متوفرة في قسم "أسئلة سنوات سابقة".',
        'التربية الاسلامية': 'مادة التربية الإسلامية: تشمل أحكام الإسلام (الطهارة، الصلاة، الزكاة، الصوم، الحج)، القرآن الكريم والتفسير، الحديث الشريف، السيرة النبوية، الفقه والعقيدة. الاختبارات متوفرة في قسم الامتحانات الإلكترونية.',
        'اللغة العربية': 'مادة اللغة العربية: تشمل النحو والصرف، الأدب، البلاغة، النصوص الأدبية، الإملاء، والتعبير الكتابي. الملخصات متوفرة في قسم الملخصات.',
        'اللغة الانجليزية': 'English Language: Grammar, Vocabulary, Reading Comprehension, Writing Skills. Available in Past Exams section.'
    },
    sections: {
        'امتحانات الكترونية': 'قسم الامتحانات الإلكترونية: اختبارات تفاعلية فورية مع نتائج فورية ومراجعة الأخطاء ودليل ألوان. اضغط على البطاقة الوردية في الصفحة الرئيسية.',
        'ملخصات': 'قسم الملخصات: ملخصات مركزة ومبسطة لجميع المواد مع خرائط مفاهيم وجداول تلخيص. اضغط على البطاقة الزرقاء "أسئلة مقترحة وملخصات".',
        'أسئلة سنوات سابقة': 'أسئلة سنوات سابقة: نماذج امتحانات من أعوام 2020-2024 مع الإجابات النموذجية بصيغة PDF للتحميل المباشر. اضغط على البطاقة الزرقاء.'
    }
};

const rejectionReplies = [
    'عذراً، أنا مساعد متخصص فقط في مكتبتي التعليمية.\n\nلا أستطيع الإجابة عن هذا السؤال لأنه خارج نطاق الموقع.\n\nيمكنني مساعدتك في:\n- الامتحانات الإلكترونية\n- الملخصات الدراسية\n- أسئلة سنوات سابقة\n- المواد المتوفرة (تاريخ الأردن، تربية إسلامية، لغة عربية، لغة إنجليزية)',
    'آسف، أنا خبير فقط في محتوى مكتبتي التعليمية.\n\nسؤالك لا يخص الموقع. كيف أقدر أفيدك بخصوص المواد أو الامتحانات؟',
    'شكراً لسؤالك، لكنني مخصص فقط للإجابة عن أسئلة تخص مكتبتي التعليمية.\n\nما يمكنني مساعدتك به:\n- المواد الدراسية المتوفرة\n- طريقة إجراء الاختبارات\n- تحميل الملخصات\n- تفاصيل السنوات السابقة'
];

function isQuestionAboutSite(question) {
    const q = question.toLowerCase();
    for (let forbidden of forbiddenTopics) {
        if (q.includes(forbidden)) return false;
    }
    for (let allowed of allowedTopics) {
        if (q.includes(allowed)) return true;
    }
    return false;
}

function isThanksQuestion(question) {
    const q = question.toLowerCase();
    const thanksWords = ['شكرا', 'شكر', 'جزاك الله خير', 'الله يسعدك', 'يسلمو', 'thank', 'thanks', 'مشكور', 'يعطيك العافية'];
    for (let word of thanksWords) {
        if (q.includes(word)) return true;
    }
    return false;
}

function getSiteResponse(question) {
    const q = question.toLowerCase();
    
    if (isThanksQuestion(question)) {
        return thanksResponses[Math.floor(Math.random() * thanksResponses.length)];
    }
    
    for (const [subject, response] of Object.entries(siteKnowledge.subjects)) {
        if (q.includes(subject.toLowerCase())) {
            return response + '\n\nهل تريد اختبار هذه المادة الآن؟ اضغط على قسم "امتحانات الكترونية".';
        }
    }
    
    for (const [section, response] of Object.entries(siteKnowledge.sections)) {
        if (q.includes(section.toLowerCase())) {
            return response;
        }
    }
    
    if (q.includes('المواد') || q.includes('ما هي المواد')) {
        return 'المواد المتوفرة في مكتبتي التعليمية:\n\n- تاريخ الاردن\n- التربية الاسلامية\n- اللغة العربية\n- اللغة الإنجليزية\n\nوسيتم إضافة المزيد قريباً! هل تريد تفاصيل عن مادة معينة؟';
    }
    
    if (q.includes('كيف أبدأ') || q.includes('كيف ابدأ')) {
        return 'للبدء في مكتبتي التعليمية:\n\n1- الضغط على البطاقة المناسبة (امتحانات إلكترونية، ملخصات، سنوات سابقة)\n2- اختيار المادة التي تريدها\n3- اختيار الاختبار أو الملف المناسب\n4- ابدأ التعلم أو الاختبار فوراً!\n\nجميع المحتويات مجانية ولا تحتاج تسجيل دخول.';
    }
    
    if (q.includes('تحميل') || q.includes('تنزيل')) {
        return 'للتحميل من مكتبتي التعليمية:\n\n- لتحميل الملخصات: اضغط على قسم "أسئلة مقترحة وملخصات" ثم اختر مادتك ثم اضغط زر التحميل\n- لتحميل أسئلة سنوات سابقة: اضغط على قسم "أسئلة سنوات سابقة" ثم اختر المادة والعام ثم تحميل\n\nجميع الملفات بصيغة PDF وجاهزة للتحميل.';
    }
    
    return 'أنا هنا لمساعدتك!\n\nيمكنك سؤالي عن:\n- المواد المتوفرة (تاريخ الأردن، تربية إسلامية، لغة عربية، إنجليزية)\n- الامتحانات الإلكترونية\n- الملخصات\n- أسئلة السنوات السابقة\n- طريقة استخدام الموقع';
}

function getAIResponse(userMessage) {
    if (!isQuestionAboutSite(userMessage)) {
        return rejectionReplies[Math.floor(Math.random() * rejectionReplies.length)];
    }
    return getSiteResponse(userMessage);
}

const messagesContainer = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');
const sendBtn = document.getElementById('sendBtn');
const typingIndicator = document.getElementById('typingIndicator');

function addMessage(text, isUser = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user-message' : 'bot-message'}`;
    const now = new Date();
    const timeStr = now.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
    messageDiv.innerHTML = `<div class="message-bubble">${text}</div><div class="message-time">${timeStr}</div>`;
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function showTyping() { typingIndicator.style.display = 'flex'; messagesContainer.scrollTop = messagesContainer.scrollHeight; }
function hideTyping() { typingIndicator.style.display = 'none'; }

async function sendMessage() {
    const message = chatInput.value.trim();
    if (!message) return;
    addMessage(message, true);
    chatInput.value = '';
    sendBtn.disabled = true;
    showTyping();
    setTimeout(() => {
        const response = getAIResponse(message);
        hideTyping();
        addMessage(response, false);
        sendBtn.disabled = false;
        chatInput.focus();
    }, 900);
}

if (sendBtn) sendBtn.addEventListener('click', sendMessage);
if (chatInput) {
    chatInput.addEventListener('keypress', (e) => { 
        if (e.key === 'Enter') { 
            e.preventDefault(); 
            sendMessage(); 
        } 
    });
}

document.querySelectorAll('.suggestion-chip').forEach(chip => {
    chip.addEventListener('click', () => {
        chatInput.value = chip.getAttribute('data-question');
        sendMessage();
    });
});

document.getElementById('contactBtn')?.addEventListener('click', (e) => {
    e.preventDefault();
    alert('يمكنك التواصل معنا عبر البريد الإلكتروني: info@maktabati.edu');
});

const resetChatBtn = document.getElementById('resetChatBtn');

const welcomeMessage = {
    text: 'مرحباً بك في مكتبتي التعليمية!\n\nأنا مساعدك الذكي، متخصص فقط في مساعدتك داخل هذا الموقع.\n\nماذا أقدم لك؟\n- معلومات عن الامتحانات الإلكترونية\n- تفاصيل الملخصات الدراسية\n- أسئلة السنوات السابقة\n- المواد الدراسية المتوفرة (تاريخ الأردن، التربية الإسلامية، اللغة العربية، اللغة الإنجليزية)\n\nملاحظة: أنا أجيب فقط عن أسئلة تخص هذا الموقع. لا أستطيع الإجابة عن أسئلة عامة.\n\nكيف يمكنني مساعدتك اليوم؟',
    time: 'الآن'
};

function showResetToast() {
    const toast = document.createElement('div');
    toast.className = 'reset-toast';
    toast.textContent = 'تم إعادة تعيين المحادثة';
    document.body.appendChild(toast);
    setTimeout(() => { if (toast && toast.remove) toast.remove(); }, 2000);
}

function resetConversation() {
    messagesContainer.innerHTML = '';
    const welcomeDiv = document.createElement('div');
    welcomeDiv.className = 'message bot-message';
    welcomeDiv.innerHTML = `<div class="message-bubble">${welcomeMessage.text}</div><div class="message-time">${welcomeMessage.time}</div>`;
    messagesContainer.appendChild(welcomeDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    showResetToast();
}

let isResetMode = false;
if (resetChatBtn) {
    resetChatBtn.addEventListener('click', () => {
        if (!isResetMode) {
            resetConversation();
            isResetMode = true;
            setTimeout(() => { isResetMode = false; }, 2000);
        }
    });
}

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.stat-card, .card').forEach(el => {
    el.classList.add('hidden');
    observer.observe(el);
});
