const guideData = [
    {
        icon: "🚀",
        title: "Getting Started with Cryptocurrency",
        description: "Learn the basics of cryptocurrency, set up your first wallet, and make your initial investment safely.",
        link: "#"
    },
    {
        icon: "💼",
        title: "Understanding Crypto Wallets",
        description: "Understand the types of wallets and how to pick one based on your needs.",
        link: "#"
    },
    {
        icon: "💸",
        title: "Understanding Crypto Transactions",
        description: "Discover how sending and receiving crypto works securely and efficiently.",
        link: "#"
    },
    {
        icon: "🛡️",
        title: "Crypto Security Basics",
        description: "Tips on protecting your assets from scams and hacking attempts.",
        link: "#"
    }
];

const guidesContainer = document.getElementById("guides-container");

guideData.forEach((guide) => {
    const guideHTML = `
        <div class="guide-card">
            <div class="guide-icon">
                <span class="text-6xl">${guide.icon}</span>
            </div>
            <div class="guide-content">
                <h3 class="guide-title">${guide.title}</h3>
                <p class="guide-description">${guide.description}</p>
                <a href="${guide.link}" class="guide-link">Read Guide</a>
            </div>
        </div>
    `;

    guidesContainer.innerHTML += guideHTML;
});

document.querySelectorAll('.faq-header').forEach(header => {
    header.addEventListener('click', function() {
        const item = this.parentElement;
        const answer = item.querySelector('.faq-answer');
        const question = item.querySelector('.faq-question');
        const icon = item.querySelector('.faq-icon');
        
        document.querySelectorAll('.faq-header').forEach(h => h.classList.remove('active'));
        document.querySelectorAll('.faq-question').forEach(q => q.classList.remove('active'));
        document.querySelectorAll('.faq-icon').forEach(i => i.classList.remove('active'));
        document.querySelectorAll('.faq-answer').forEach(a => a.classList.remove('show'));
        
        if (!answer.classList.contains('show')) {
            this.classList.add('active');
            question.classList.add('active');
            icon.classList.add('active');
            answer.classList.add('show');
        }
    });
});

function showTips(tabName) {
    document.querySelectorAll('.tips-content').forEach(content => {
        content.classList.remove('active');
    });
    
    document.querySelectorAll('.tab-button').forEach(tab => {
        tab.classList.remove('active');
    });
    
    document.getElementById(tabName + '-tips').classList.add('active');
    
    event.currentTarget.classList.add('active');
}