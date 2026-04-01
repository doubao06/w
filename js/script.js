// script.js
// 初始化粒子背景
document.addEventListener('DOMContentLoaded', function() {
    // 粒子背景配置 (王者荣耀星尘效果)
    particlesJS('particles-js', {
        particles: {
            number: { value: 80, density: { enable: true, value_area: 800 } },
            color: { value: "#f8e71c" },
            shape: { type: "circle" },
            opacity: { value: 0.5, random: true },
            size: { value: 3, random: true },
            line_linked: {
                enable: true,
                distance: 150,
                color: "#d4af37",
                opacity: 0.3,
                width: 1
            },
            move: {
                enable: true,
                speed: 2,
                direction: "none",
                random: true,
                out_mode: "out"
            }
        },
        interactivity: {
            detect_on: "canvas",
            events: {
                onhover: { enable: true, mode: "repulse" },
                onclick: { enable: true, mode: "push" }
            }
        }
    });

    // 兴趣卡片交互效果
    const hobbyCards = document.querySelectorAll('.hobby-card');
    hobbyCards.forEach(card => {
        card.addEventListener('click', function() {
            const hobby = this.getAttribute('data-hobby');
            let message = "";
            
            switch(hobby) {
                case "web":
                    message = "解锁成就：HTML5/CSS3大师之路";
                    break;
                case "game":
                    message = "游戏开发技能+1";
                    break;
                case "design":
                    message = "获得设计灵感：科技中国风";
                    break;
            }
            
            // 创建浮动提示
            const tip = document.createElement('div');
            tip.textContent = message;
            tip.className = 'hobby-tip';
            document.body.appendChild(tip);
            
            // 动画效果
            tip.style.left = `${Math.random() * 80 + 10}%`;
            tip.animate([
                { opacity: 0, transform: 'translateY(0)' },
                { opacity: 1, transform: 'translateY(-30px)' }
            ], {
                duration: 1000,
                fill: 'forwards'
            });
            
            // 移除元素
            setTimeout(() => {
                tip.remove();
            }, 2000);
        });
    });

    // 滚动动画效果
    const sections = document.querySelectorAll('.section');
    window.addEventListener('scroll', () => {
        sections.forEach(section => {
            const position = section.getBoundingClientRect();
            if(position.top < window.innerHeight * 0.75) {
                section.style.opacity = 1;
                section.style.transform = 'translateY(0)';
            }
        });
    });
});
