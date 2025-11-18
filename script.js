// 네비게이션 링크 부드러운 스크롤
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// 햄버거 메뉴 토글
const hamburgerMenu = document.getElementById('hamburgerMenu');
const dropdownMenu = document.getElementById('dropdownMenu');

if (hamburgerMenu && dropdownMenu) {
    hamburgerMenu.addEventListener('click', function(e) {
        e.stopPropagation();
        hamburgerMenu.classList.toggle('active');
        dropdownMenu.classList.toggle('active');
    });

    // 메뉴 외부 클릭 시 닫기
    document.addEventListener('click', function(e) {
        if (!hamburgerMenu.contains(e.target) && !dropdownMenu.contains(e.target)) {
            hamburgerMenu.classList.remove('active');
            dropdownMenu.classList.remove('active');
        }
    });

    // 메뉴 항목 클릭 시 닫기
    dropdownMenu.querySelectorAll('.menu-item').forEach(item => {
        item.addEventListener('click', function() {
            hamburgerMenu.classList.remove('active');
            dropdownMenu.classList.remove('active');
        });
    });
}

// CONTACT 버튼 클릭 시 폼 섹션으로 스크롤
const contactBtn = document.getElementById('contactBtn');
if (contactBtn) {
    contactBtn.addEventListener('click', function(e) {
        e.preventDefault();
        const formSection = document.getElementById('form');
        if (formSection) {
            formSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
}

// 원본파일 다운로드 버튼 - Google Drive 파일 다운로드
// HTML의 href 속성으로 자동 처리되므로 별도 이벤트 리스너 불필요

// 스크롤 시 활성 네비게이션 링크 강조
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('.slide[id]');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// 스크롤 시 페이드인 애니메이션 추가
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.slide').forEach(slide => {
    observer.observe(slide);
});

// 키보드 네비게이션 추가 - 가로 스크롤 섹션 제외
document.addEventListener('keydown', (e) => {
    // 현재 가로 스크롤 섹션에 있는지 확인
    const horizontalSections = document.querySelectorAll('.toss-ui-section, .samsung-ui-section, .kakaopay-ui-section, .kakaopay-improvement-section');
    const isInHorizontalSection = Array.from(horizontalSections).some(section => {
        const rect = section.getBoundingClientRect();
        return rect.top < window.innerHeight && rect.bottom > 0;
    });
    
    // 가로 스크롤 섹션에 있으면 키보드 네비게이션 비활성화
    if (isInHorizontalSection) {
        return;
    }

    const slides = document.querySelectorAll('.slide');
    const currentIndex = Array.from(slides).findIndex(slide => {
        const rect = slide.getBoundingClientRect();
        return rect.top >= 0 && rect.top < window.innerHeight / 2;
    });

    if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        if (currentIndex < slides.length - 1) {
            slides[currentIndex + 1].scrollIntoView({ behavior: 'smooth' });
        }
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        if (currentIndex > 0) {
            slides[currentIndex - 1].scrollIntoView({ behavior: 'smooth' });
        }
    } else if (e.key === 'Home') {
        e.preventDefault();
        slides[0].scrollIntoView({ behavior: 'smooth' });
    } else if (e.key === 'End') {
        e.preventDefault();
        slides[slides.length - 1].scrollIntoView({ behavior: 'smooth' });
    }
});


// 진행률 표시기
const createProgressBar = () => {
    const progressBar = document.createElement('div');
    progressBar.className = 'progress-bar';
    progressBar.innerHTML = '<div class="progress-fill"></div>';
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        document.querySelector('.progress-fill').style.width = scrolled + '%';
    });
};

createProgressBar();

// 인터랙티브 커버 페이지 효과
const addCoverInteractivity = () => {
    const cover = document.querySelector('.cover');
    if (!cover) return;

    // 마우스 이동 패럴랙스 효과
    cover.addEventListener('mousemove', (e) => {
        const { clientX, clientY } = e;
        const { innerWidth, innerHeight } = window;

        const xPos = (clientX / innerWidth - 0.5) * 20;
        const yPos = (clientY / innerHeight - 0.5) * 20;

        const mainTitle = cover.querySelector('.main-title');
        if (mainTitle) {
            mainTitle.style.transform = `translate(${xPos}px, ${yPos}px)`;
        }
    });

    // 마우스 떠날 때 초기화
    cover.addEventListener('mouseleave', () => {
        const mainTitle = cover.querySelector('.main-title');
        if (mainTitle) {
            mainTitle.style.transform = 'translate(0, 0)';
        }
    });

    // 호버 시 부제목에 플로팅 애니메이션 추가
    const subtitle = cover.querySelector('.subtitle');
    if (subtitle) {
        subtitle.addEventListener('mouseenter', () => {
            subtitle.style.animation = 'float 2s ease-in-out infinite';
        });
        subtitle.addEventListener('mouseleave', () => {
            subtitle.style.animation = 'fadeInUp 1s ease-out 1.3s forwards';
        });
    }
};

// 클릭 리플 효과 추가
const addRippleEffect = () => {
    const cover = document.querySelector('.cover');
    if (!cover) return;

    cover.addEventListener('click', (e) => {
        const ripple = document.createElement('div');
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(0, 0, 0, 0.1)';
        ripple.style.width = '100px';
        ripple.style.height = '100px';
        ripple.style.left = e.clientX - 50 + 'px';
        ripple.style.top = e.clientY - 50 + 'px';
        ripple.style.pointerEvents = 'none';
        ripple.style.animation = 'ripple 0.6s ease-out';

        cover.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
};

// 리플 애니메이션
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        from {
            transform: scale(0);
            opacity: 1;
        }
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// 커버 인터랙션 초기화
addCoverInteractivity();
addRippleEffect();

// 스크롤 힌트 애니메이션
const addScrollHint = () => {
    const cover = document.querySelector('.cover');
    if (!cover) return;

    const scrollHint = document.createElement('div');
    scrollHint.className = 'scroll-hint';
    scrollHint.innerHTML = `
        <div class="scroll-indicator">
            <div class="scroll-dot"></div>
        </div>
        <span class="scroll-text">Scroll</span>
    `;
    cover.appendChild(scrollHint);

    // 클릭 시 다음 섹션으로 스크롤
    scrollHint.addEventListener('click', () => {
        const slides = document.querySelectorAll('.slide');
        if (slides.length > 1) {
            slides[1].scrollIntoView({ behavior: 'smooth' });
        }
    });
};

addScrollHint();

// 페이지 로드 시 물방울 나타남 애니메이션
const addWaterDropReveal = () => {
    const overlay = document.createElement('div');
    overlay.className = 'water-drop-overlay';
    document.body.appendChild(overlay);

    // 애니메이션 완료 후 오버레이 제거
    setTimeout(() => {
        overlay.remove();
    }, 2000);
};

// 페이지 로드 시 물방울 애니메이션 트리거
window.addEventListener('load', addWaterDropReveal);

// 인터랙티브 목차 섹션
const addTocInteractivity = () => {
    const tocItems = document.querySelectorAll('.toc-item');
    const sections = {
        '1. 문제정의': '#problem',
        '2. 개선방안': '#solution',
        '3. 기대효과': '#result'
    };

    tocItems.forEach((item, index) => {
        // 순차적 페이드인 애니메이션 추가
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';

        // 목차 섹션이 보일 때 관찰
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        item.style.transition = 'all 0.6s ease-out';
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, index * 200);
                }
            });
        }, { threshold: 0.3 });

        observer.observe(item);

        // 항목을 클릭 가능하게 만들기
        const tocNumber = item.querySelector('.toc-number');
        if (tocNumber) {
            const tocTitle = tocNumber.textContent.trim();
            const targetSection = sections[tocTitle];

            if (targetSection) {
                item.style.cursor = 'pointer';

                // 클릭하여 이동
                item.addEventListener('click', () => {
                    const target = document.querySelector(targetSection);
                    if (target) {
                        target.scrollIntoView({ behavior: 'smooth' });
                    }
                });

                // 클릭 시 리플 효과 추가
                item.addEventListener('click', (e) => {
                    const ripple = document.createElement('div');
                    const rect = item.getBoundingClientRect();
                    const size = Math.max(rect.width, rect.height);
                    const x = e.clientX - rect.left - size / 2;
                    const y = e.clientY - rect.top - size / 2;

                    ripple.style.position = 'absolute';
                    ripple.style.borderRadius = '50%';
                    ripple.style.background = 'rgba(60, 30, 30, 0.3)';
                    ripple.style.width = size + 'px';
                    ripple.style.height = size + 'px';
                    ripple.style.left = x + 'px';
                    ripple.style.top = y + 'px';
                    ripple.style.pointerEvents = 'none';
                    ripple.style.animation = 'ripple 0.6s ease-out';

                    item.style.position = 'relative';
                    item.style.overflow = 'hidden';
                    item.appendChild(ripple);

                    setTimeout(() => ripple.remove(), 600);
                });
            }
        }

        // 숫자 애니메이션이 있는 향상된 호버 효과
        item.addEventListener('mouseenter', () => {
            const number = item.querySelector('.toc-number');
            if (number) {
                number.style.transition = 'all 0.3s ease';
                number.style.transform = 'scale(1.1)';
                number.style.letterSpacing = '2px';
            }

            // 리스트 항목 애니메이션
            const listItems = item.querySelectorAll('.toc-list li');
            listItems.forEach((li, i) => {
                setTimeout(() => {
                    li.style.transition = 'all 0.3s ease';
                    li.style.transform = 'translateX(5px)';
                }, i * 50);
            });
        });

        item.addEventListener('mouseleave', () => {
            const number = item.querySelector('.toc-number');
            if (number) {
                number.style.transform = 'scale(1)';
                number.style.letterSpacing = '0px';
            }

            const listItems = item.querySelectorAll('.toc-list li');
            listItems.forEach(li => {
                li.style.transform = 'translateX(0)';
            });
        });
    });
};

// 목차 인터랙티브 기능 초기화
addTocInteractivity();

// 섹션 진입 애니메이션
const addSectionEntranceEffects = () => {
    const slides = document.querySelectorAll('.slide');

    slides.forEach((slide, slideIndex) => {
        // 커버 페이지는 자체 애니메이션이 있으므로 건너뛰기
        if (slide.classList.contains('cover')) return;

        const content = slide.querySelector('.slide-content');
        if (!content) return;

        // 모든 애니메이션 가능한 요소 가져오기
        const title = slide.querySelector('.section-title, .section-title-large, .divider-title');
        const cards = slide.querySelectorAll('.toc-item, .stat-card, .problem-card, .improvement-card, .metric-card');
        const textElements = slide.querySelectorAll('.center-text, .description-text, .subsection-title');
        const tables = slide.querySelectorAll('table');

        // 이 섹션에 대한 관찰자 생성
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // 먼저 제목 애니메이션
                    if (title) {
                        title.style.opacity = '0';
                        title.style.transform = 'translateY(-30px)';
                        setTimeout(() => {
                            title.style.transition = 'all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)';
                            title.style.opacity = '1';
                            title.style.transform = 'translateY(0)';
                        }, 100);
                    }

                    // 순차적으로 카드 애니메이션
                    cards.forEach((card, index) => {
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(40px) scale(0.9)';
                        setTimeout(() => {
                            card.style.transition = 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0) scale(1)';
                        }, 200 + (index * 150));
                    });

                    // 텍스트 요소 애니메이션
                    textElements.forEach((text, index) => {
                        text.style.opacity = '0';
                        text.style.transform = 'translateX(-20px)';
                        setTimeout(() => {
                            text.style.transition = 'all 0.7s ease-out';
                            text.style.opacity = '1';
                            text.style.transform = 'translateX(0)';
                        }, 400 + (index * 200));
                    });

                    // 테이블 애니메이션
                    tables.forEach((table, index) => {
                        table.style.opacity = '0';
                        table.style.transform = 'scale(0.95)';
                        setTimeout(() => {
                            table.style.transition = 'all 0.8s ease-out';
                            table.style.opacity = '1';
                            table.style.transform = 'scale(1)';
                        }, 500);
                    });

                    // 구분선 슬라이드에 미묘한 배경 펄스 추가
                    if (slide.classList.contains('divider')) {
                        slide.style.animation = 'none';
                        setTimeout(() => {
                            slide.style.animation = 'subtlePulse 3s ease-out';
                        }, 100);
                    }

                    // 애니메이션 후 관찰 중지
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.2,
            rootMargin: '0px 0px -100px 0px'
        });

        observer.observe(slide);
    });
};

// 섹션 진입 효과를 위한 CSS 추가
const sectionEntranceStyle = document.createElement('style');
sectionEntranceStyle.textContent = `
    @keyframes subtlePulse {
        0% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.02);
        }
        100% {
            transform: scale(1);
        }
    }

    /* 슬라이드 콘텐츠 부드러운 진입 */
    .slide-content {
        will-change: transform, opacity;
    }

    /* 진입 모멘텀이 있는 향상된 카드 호버 */
    .stat-card, .problem-card, .improvement-card, .metric-card {
        will-change: transform, opacity;
    }
`;
document.head.appendChild(sectionEntranceStyle);

// 섹션 진입 효과 초기화
addSectionEntranceEffects();

// 스포트라이트 효과가 있는 인터랙티브 구분선 섹션
const addDividerInteractivity = () => {
    const dividers = document.querySelectorAll('.divider');

    dividers.forEach(divider => {
        const title = divider.querySelector('.divider-title');
        if (!title) return;

        // 스포트라이트 효과 오버레이 생성
        const spotlight = document.createElement('div');
        spotlight.className = 'spotlight-overlay';
        divider.appendChild(spotlight);

        // 진입 시 제목 애니메이션
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    title.classList.add('divider-animate-in');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(divider);

        // 마우스 스포트라이트 효과
        divider.addEventListener('mousemove', (e) => {
            const rect = divider.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            spotlight.style.background = `radial-gradient(circle 300px at ${x}px ${y}px, rgba(254, 229, 0, 0.15), transparent)`;
            spotlight.style.opacity = '1';

            // 제목에 약간의 기울기 효과
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const deltaX = (x - centerX) / centerX;
            const deltaY = (y - centerY) / centerY;

            title.style.transform = `perspective(1000px) rotateY(${deltaX * 3}deg) rotateX(${-deltaY * 3}deg) scale(1.02)`;
        });

        // 마우스 떠날 때 초기화
        divider.addEventListener('mouseleave', () => {
            spotlight.style.opacity = '0';
            title.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) scale(1)';
        });

        // 클릭 펄스 효과
        divider.addEventListener('click', (e) => {
            const rect = divider.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // 여러 개의 확장 링 생성
            for (let i = 0; i < 3; i++) {
                setTimeout(() => {
                    const pulse = document.createElement('div');
                    pulse.className = 'divider-pulse';
                    pulse.style.left = x + 'px';
                    pulse.style.top = y + 'px';
                    divider.appendChild(pulse);

                    setTimeout(() => pulse.remove(), 1500);
                }, i * 150);
            }

            // 제목 바운스
            title.style.animation = 'none';
            setTimeout(() => {
                title.style.animation = 'titleBounce 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
            }, 10);
        });

        // 주변 발광 펄싱
        setInterval(() => {
            divider.classList.add('ambient-pulse');
            setTimeout(() => divider.classList.remove('ambient-pulse'), 2000);
        }, 4000);
    });
};

// 구분선 애니메이션 CSS 추가
const dividerStyle = document.createElement('style');
dividerStyle.textContent = `
    .divider {
        overflow: hidden;
        position: relative;
        transition: all 0.3s ease;
    }

    .spotlight-overlay {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        opacity: 0;
        transition: opacity 0.3s ease;
        z-index: 1;
    }

    .divider-title {
        position: relative;
        z-index: 2;
        transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
        opacity: 0;
        transform: scale(0.8);
    }

    .divider-title.divider-animate-in {
        animation: dividerSlideIn 1s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
    }

    @keyframes dividerSlideIn {
        0% {
            opacity: 0;
            transform: scale(0.8) translateY(50px);
            filter: blur(10px);
        }
        100% {
            opacity: 1;
            transform: scale(1) translateY(0);
            filter: blur(0);
        }
    }

    @keyframes titleBounce {
        0%, 100% {
            transform: perspective(1000px) scale(1);
        }
        50% {
            transform: perspective(1000px) scale(1.1);
        }
    }

    .divider-pulse {
        position: absolute;
        width: 20px;
        height: 20px;
        border: 2px solid var(--kakao-yellow);
        border-radius: 50%;
        transform: translate(-50%, -50%);
        animation: pulseExpand 1.5s ease-out forwards;
        pointer-events: none;
        z-index: 3;
    }

    @keyframes pulseExpand {
        0% {
            width: 20px;
            height: 20px;
            opacity: 1;
        }
        100% {
            width: 400px;
            height: 400px;
            opacity: 0;
        }
    }

    .divider.ambient-pulse {
        box-shadow: inset 0 0 100px rgba(254, 229, 0, 0.2);
    }

    .divider::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(to top, rgba(254, 229, 0, 0.1), transparent);
        opacity: 0;
        transition: opacity 0.5s ease;
        pointer-events: none;
    }

    .divider:hover::after {
        opacity: 1;
    }
`;
document.head.appendChild(dividerStyle);

// 구분선 인터랙티브 기능 초기화
addDividerInteractivity();

// 시장 현황 섹션의 통계 숫자 카운트업 애니메이션
const addStatCountAnimation = () => {
    const marketStatusSection = document.querySelector('.market-status-dark');
    if (!marketStatusSection) return;

    const statCards = marketStatusSection.querySelectorAll('.stat-card');

    // 숫자 카운팅 애니메이션 함수
    const animateCount = (element, target, duration, suffix = '') => {
        let current = 0;
        const increment = target / (duration / 8); // 60fps (초당 60프레임)
        const isDecimal = target.toString().includes('.');

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.innerHTML = target + (suffix ? '<br />' + suffix : '');
                clearInterval(timer);
            } else {
                const displayValue = isDecimal ? current.toFixed(1) : Math.floor(current);
                element.innerHTML = displayValue + (suffix ? '<br />' + suffix : '');
            }
        }, 16);
    };

    // 섹션이 보일 때 관찰
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                statCards.forEach((card, index) => {
                    const statNumber = card.querySelector('.stat-number');
                    const originalText = statNumber.textContent.trim();

                    // 다양한 숫자 형식 파싱
                    setTimeout(() => {
                        if (originalText.includes('위')) {
                            animateCount(statNumber, 2, 400, '위');
                        } else if (originalText.includes('%')) {
                            animateCount(statNumber, 20, 600, '%');
                        } else if (originalText.includes('만명')) {
                            animateCount(statNumber, 2465, 400, '만명');
                        } else if (originalText.includes('LOW')) {
                            // LOW의 경우 타이핑 효과 사용
                            statNumber.innerHTML = '';
                            const text = 'LOW<br />(낮음)';
                            let i = 0;
                            const typeInterval = setInterval(() => {
                                if (i < 3) {
                                    statNumber.textContent += text[i];
                                } else if (i === 3) {
                                    statNumber.innerHTML = 'LOW<br />(낮음)';
                                    clearInterval(typeInterval);
                                }
                                i++;
                            }, 100);
                        }
                    }, index * 200);
                });

                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    observer.observe(marketStatusSection);
};

// 통계 카운트 애니메이션 초기화
addStatCountAnimation();

// 서비스 지표 섹션(31페이지)의 지표 숫자 카운트업 애니메이션
const addMetricCountAnimation = () => {
    const metricsSection = document.querySelectorAll('.slide')[30]; // Page 31
    if (!metricsSection) return;

    const metricCards = metricsSection.querySelectorAll('.metric-card');

    // 숫자 카운팅 애니메이션 함수
    const animateCount = (element, target, duration, suffix = '') => {
        let current = 0;
        const increment = target / (duration / 16);

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target + suffix;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current) + suffix;
            }
        }, 16);
    };

    // 섹션이 보일 때 관찰
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                metricCards.forEach((card, index) => {
                    const metricNumber = card.querySelector('.metric-number');
                    const originalText = metricNumber.textContent.trim();

                    // 다양한 숫자 형식 파싱
                    setTimeout(() => {
                        if (originalText.includes('%')) {
                            const value = parseInt(originalText);
                            animateCount(metricNumber, value, 800, '%');
                        }
                    }, index * 200);
                });

                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    observer.observe(metricsSection);
};

// 지표 카운트 애니메이션 초기화
addMetricCountAnimation();

// 섹션 6과 10의 텍스트 나타남 애니메이션
const addTextRevealAnimation = () => {
    const revealSections = document.querySelectorAll('.text-reveal-section');

    revealSections.forEach(section => {
        const lines = section.querySelectorAll('.text-reveal-line');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // 지연을 두고 한 줄씩 나타내기
                    lines.forEach((line, index) => {
                        const isLastLine = index === lines.length - 1;
                        const delay = isLastLine ? index * 400 + 800 : index * 400;
                        setTimeout(() => {
                            line.style.opacity = '1';
                            line.style.transform = 'translateY(0)';
                            line.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
                        }, delay);
                    });

                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        observer.observe(section);
    });
};

// 텍스트 나타남 애니메이션 초기화
addTextRevealAnimation();

// 토스 UI, 삼성 UI, 카카오페이 UI, 카카오페이 개선안 섹션의 가로 스크롤
const horizontalScrollSections = new Map(); // 섹션별 상태 관리

const addHorizontalScroll = () => {
    const sections = document.querySelectorAll('.toss-ui-section, .samsung-ui-section, .kakaopay-ui-section, .kakaopay-improvement-section');
    
    if (sections.length === 0) {
        return;
    }

    sections.forEach((section) => {
        // 이미 초기화된 섹션은 건너뛰기
        if (horizontalScrollSections.has(section)) {
            return;
        }

        const container = section.querySelector('.horizontal-scroll-container');
        if (!container) {
            return;
        }

        const cards = container.querySelectorAll('.ui-card');
        const totalCards = cards.length;
        
        if (totalCards === 0) {
            return;
        }

        let currentCardIndex = 0;
        let isScrolling = false;
        let isInSection = false;
        let wheelTimeout = null;

        // 현재 카드 인덱스 계산
        const updateCurrentCardIndex = () => {
            const scrollLeft = container.scrollLeft;
            const cardWidth = container.offsetWidth;
            const newIndex = Math.round(scrollLeft / cardWidth);
            if (newIndex >= 0 && newIndex < totalCards) {
                currentCardIndex = newIndex;
            }
        };

        // 스크롤 이벤트는 handleScroll에서 통합 처리

        // 좌우 화살표 버튼 생성 (먼저 생성하여 observer에서 사용)
        const prevButton = document.createElement('button');
        prevButton.className = 'scroll-arrow scroll-arrow-left';
        prevButton.innerHTML = '<i class="fas fa-chevron-left"></i>';
        prevButton.setAttribute('aria-label', '이전 카드');
        prevButton.style.display = 'none'; // 초기에는 숨김
        
        const nextButton = document.createElement('button');
        nextButton.className = 'scroll-arrow scroll-arrow-right';
        nextButton.innerHTML = '<i class="fas fa-chevron-right"></i>';
        nextButton.setAttribute('aria-label', '다음 카드');
        nextButton.style.display = 'none'; // 초기에는 숨김
        
        // 화살표 버튼 표시/숨김 업데이트 함수 (먼저 정의)
        const updateArrowVisibility = () => {
            if (currentCardIndex === 0) {
                prevButton.style.opacity = '0.3';
                prevButton.style.pointerEvents = 'none';
            } else {
                prevButton.style.opacity = '1';
                prevButton.style.pointerEvents = 'auto';
            }
            
            if (currentCardIndex >= totalCards - 1) {
                nextButton.style.opacity = '0.3';
                nextButton.style.pointerEvents = 'none';
            } else {
                nextButton.style.opacity = '1';
                nextButton.style.pointerEvents = 'auto';
            }
        };
        
        // 섹션에 화살표 버튼 추가
        section.appendChild(prevButton);
        section.appendChild(nextButton);
        
        // 섹션 진입 감지 - 빠른 감지를 위해 낮은 threshold와 넓은 rootMargin 사용
        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    isInSection = true;
                    // 진입 시 첫 번째 카드로 즉시 초기화
                    currentCardIndex = 0;
                    container.scrollLeft = 0; // smooth 대신 즉시 스크롤
                    // 화살표 버튼 표시
                    prevButton.style.display = 'flex';
                    nextButton.style.display = 'flex';
                    updateArrowVisibility();
                } else {
                    // 섹션이 완전히 벗어났을 때만 비활성화
                    const rect = section.getBoundingClientRect();
                    if (rect.bottom < 0 || rect.top > window.innerHeight) {
                        isInSection = false;
                        isScrolling = false;
                        // 화살표 버튼 숨김
                        prevButton.style.display = 'none';
                        nextButton.style.display = 'none';
                    }
                }
            });
        }, { 
            threshold: 0,  // 0% - 섹션이 조금이라도 보이면 즉시 감지
            rootMargin: '600px 0px 600px 0px'  // 섹션 진입 전 600px에서 미리 감지
        });

        sectionObserver.observe(section);

        // 가로 스크롤을 위한 휠 이벤트 처리
        const handleWheel = (e) => {
            // 먼저 섹션이 뷰포트에 있는지 확인
            const rect = section.getBoundingClientRect();
            const viewportHeight = window.innerHeight;
            const isSectionVisible = rect.top < viewportHeight * 1.5 && rect.bottom > -viewportHeight * 0.5;
            
            // 섹션이 전혀 보이지 않으면 처리하지 않음
            if (!isSectionVisible) {
                isInSection = false;
                return;
            }

            // 섹션이 뷰포트에 보이면 isInSection 강제 활성화 (IntersectionObserver 실패 대비)
            // 더 넓은 범위에서 활성화 - 섹션이 화면에 조금이라도 보이면 활성화
            const isInActiveZone = rect.top < viewportHeight * 1.2 && rect.bottom > -viewportHeight * 0.2;
            if (isInActiveZone) {
                isInSection = true;
                // 화살표 버튼도 표시
                if (prevButton.style.display === 'none') {
                    prevButton.style.display = 'flex';
                    nextButton.style.display = 'flex';
                    updateArrowVisibility();
                }
            } else {
                // 섹션이 뷰포트 밖이면 비활성화
                isInSection = false;
                return;
            }

            // 섹션 내부가 아니면 처리하지 않음
            if (!isInSection) {
                return;
            }

            // 이미 스크롤 중이면 세로 스크롤 완전 차단
            if (isScrolling) {
                e.preventDefault();
                e.stopPropagation();
                e.stopImmediatePropagation();
                return;
            }

            // 휠 이벤트 디바운싱
            if (wheelTimeout) {
                clearTimeout(wheelTimeout);
            }

            const scrollingDown = e.deltaY > 5;
            const scrollingUp = e.deltaY < -5;

            // 첫 번째 카드에서 위로 스크롤 -> 세로 스크롤 허용
            if (scrollingUp && currentCardIndex === 0) {
                isInSection = false;
                return;
            }

            // 마지막 카드에서 아래로 스크롤 -> 세로 스크롤 허용
            if (scrollingDown && currentCardIndex >= totalCards - 1) {
                isInSection = false;
                return;
            }

            // 섹션 내부에서는 무조건 가로 스크롤만 허용
            // 세로 스크롤을 먼저 차단
            e.preventDefault();
            e.stopPropagation();
            e.stopImmediatePropagation();

            // 카드 간 이동
            if (scrollingDown && currentCardIndex < totalCards - 1) {
                isScrolling = true;
                currentCardIndex++;

                const targetCard = cards[currentCardIndex];
                if (targetCard) {
                    targetCard.scrollIntoView({
                        behavior: 'smooth',
                        block: 'nearest',
                        inline: 'start'
                    });
                }

                wheelTimeout = setTimeout(() => {
                    isScrolling = false;
                }, 600);
            } else if (scrollingUp && currentCardIndex > 0) {
                isScrolling = true;
                currentCardIndex--;

                const targetCard = cards[currentCardIndex];
                if (targetCard) {
                    targetCard.scrollIntoView({
                        behavior: 'smooth',
                        block: 'nearest',
                        inline: 'start'
                    });
                }

                wheelTimeout = setTimeout(() => {
                    isScrolling = false;
                }, 600);
            }
            // 카드 이동이 불가능한 경우에도 이미 preventDefault()로 세로 스크롤 차단됨
        };

        // 이벤트 리스너 등록 - 캡처 단계에서 처리하여 다른 이벤트보다 우선 처리
        // 섹션과 컨테이너 모두에 등록하여 확실하게 작동하도록
        section.addEventListener('wheel', handleWheel, { passive: false, capture: true });
        container.addEventListener('wheel', handleWheel, { passive: false, capture: true });
        
        // 추가 안전장치: 버블링 단계에서도 처리
        section.addEventListener('wheel', handleWheel, { passive: false });
        container.addEventListener('wheel', handleWheel, { passive: false });
        
        // 화살표 버튼 클릭 이벤트
        const scrollToCard = (direction) => {
            if (isScrolling) return;
            
            isScrolling = true;
            
            if (direction === 'prev' && currentCardIndex > 0) {
                currentCardIndex--;
            } else if (direction === 'next' && currentCardIndex < totalCards - 1) {
                currentCardIndex++;
            }
            
            const targetCard = cards[currentCardIndex];
            if (targetCard) {
                targetCard.scrollIntoView({
                    behavior: 'smooth',
                    block: 'nearest',
                    inline: 'start'
                });
            }
            
            setTimeout(() => {
                isScrolling = false;
            }, 600);
        };
        
        prevButton.addEventListener('click', () => scrollToCard('prev'));
        nextButton.addEventListener('click', () => scrollToCard('next'));
        
        // 스크롤 시 화살표 버튼 상태 업데이트
        const handleScroll = () => {
            updateCurrentCardIndex();
            updateArrowVisibility();
        };
        container.addEventListener('scroll', handleScroll, { passive: true });
        
        // 초기화: 첫 번째 카드로 스크롤
        container.scrollLeft = 0;
        currentCardIndex = 0;
        
        // 초기 상태 확인 및 isInSection 설정
        const checkInitialState = () => {
            const rect = section.getBoundingClientRect();
            const viewportHeight = window.innerHeight;
            // 더 넓은 범위에서 활성화
            const isInActiveZone = rect.top < viewportHeight * 1.2 && rect.bottom > -viewportHeight * 0.2;
            if (isInActiveZone) {
                isInSection = true;
                prevButton.style.display = 'flex';
                nextButton.style.display = 'flex';
                updateArrowVisibility();
            }
        };
        
        // 즉시 초기 상태 확인
        checkInitialState();
        
        // 약간의 지연 후 다시 확인 (DOM이 완전히 로드된 후)
        setTimeout(checkInitialState, 50);
        setTimeout(checkInitialState, 200);
        
        updateArrowVisibility();
        
        // 섹션 상태 저장
        horizontalScrollSections.set(section, {
            container,
            cards,
            currentCardIndex,
            isScrolling,
            isInSection,
            wheelTimeout,
            updateCurrentCardIndex,
            handleWheel,
            sectionObserver,
            prevButton,
            nextButton,
            updateArrowVisibility
        });
    });
};

// DOM 로드 후 실행
const initHorizontalScroll = () => {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            setTimeout(addHorizontalScroll, 100);
        });
    } else {
        setTimeout(addHorizontalScroll, 100);
    }
};

initHorizontalScroll();

// 모든 리소스 로드 후에도 실행 (안전장치)
window.addEventListener('load', () => {
    setTimeout(addHorizontalScroll, 200);
});

