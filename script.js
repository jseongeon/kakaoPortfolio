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
                            animateCount(statNumber, 20, 400, '%');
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
        console.warn('가로스크롤 섹션을 찾을 수 없습니다.');
        return;
    }

    console.log(`${sections.length}개의 가로스크롤 섹션을 찾았습니다.`);

    sections.forEach((section, sectionIndex) => {
        // 이미 초기화된 섹션은 건너뛰기
        if (horizontalScrollSections.has(section)) {
            return;
        }

        const container = section.querySelector('.horizontal-scroll-container');
        if (!container) {
            console.warn(`섹션 ${sectionIndex}에 horizontal-scroll-container를 찾을 수 없습니다.`);
            return;
        }

        const cards = container.querySelectorAll('.ui-card');
        const totalCards = cards.length;

        if (totalCards === 0) {
            console.warn(`섹션 ${sectionIndex}에 ui-card를 찾을 수 없습니다.`);
            return;
        }

        console.log(`섹션 ${sectionIndex} 초기화 중... (카드 ${totalCards}개)`);

        let currentCardIndex = 0;
        let isScrolling = false;
        let isInSection = false;
        let wheelTimeout = null;
        let sectionEntryTime = null; // 섹션 진입 시점 추적
        let isFirstCardPause = false; // 첫 번째 카드에서 스크롤 일시 정지 플래그

        // 터치/드래그 관련 변수
        let isDragging = false;
        let startX = 0;
        let scrollLeft = 0;
        let startTime = 0;
        let lastX = 0;

        // 현재 카드 인덱스 계산
        const updateCurrentCardIndex = () => {
            const scrollLeft = container.scrollLeft;
            const cardWidth = container.offsetWidth;
            const newIndex = Math.round(scrollLeft / cardWidth);
            if (newIndex >= 0 && newIndex < totalCards) {
                currentCardIndex = newIndex;
            }
        };

        // 섹션이 뷰포트에 있는지 확인하는 함수 (강화된 버전)
        const checkSectionInView = () => {
            const rect = section.getBoundingClientRect();
            const viewportHeight = window.innerHeight;

            // 섹션이 뷰포트의 상단 70% 영역 내에 있으면 활성화
            const isTopInView = rect.top < viewportHeight * 0.7;
            const isBottomInView = rect.bottom > viewportHeight * 0.2;
            
            // 섹션의 일부라도 뷰포트에 보이면 활성화
            return isTopInView && isBottomInView;
        };

        // 좌우 화살표 버튼 생성
        const prevButton = document.createElement('button');
        prevButton.className = 'scroll-arrow scroll-arrow-left';
        prevButton.innerHTML = '<i class="fas fa-chevron-left"></i>';
        prevButton.setAttribute('aria-label', '이전 카드');
        prevButton.style.display = 'none';

        const nextButton = document.createElement('button');
        nextButton.className = 'scroll-arrow scroll-arrow-right';
        nextButton.innerHTML = '<i class="fas fa-chevron-right"></i>';
        nextButton.setAttribute('aria-label', '다음 카드');
        nextButton.style.display = 'none';

        // 화살표 버튼 표시/숨김 업데이트 함수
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

        // 전역 스크롤 이벤트로 섹션 활성화 체크 (실시간, 강화된 버전)
        const globalScrollHandler = () => {
            const wasInSection = isInSection;
            isInSection = checkSectionInView();

            // 섹션 진입 시
            if (isInSection && !wasInSection) {
                console.log(`섹션 ${sectionIndex} 진입`);
                prevButton.style.display = 'flex';
                nextButton.style.display = 'flex';
                updateArrowVisibility();
                // 진입 시 현재 카드 위치 업데이트
                updateCurrentCardIndex();
            }
            
            // 섹션 내부에 있을 때 상단 70% 지점 도달 확인
            if (isInSection) {
                // 현재 카드 위치 업데이트
                updateCurrentCardIndex();
                
                const rect = section.getBoundingClientRect();
                const viewportHeight = window.innerHeight;
                const top70Percent = viewportHeight * 0.7;
                
                // 섹션 상단이 뷰포트 상단 70% 지점에 도달했고, 첫 번째 카드이며, 아직 일시 정지가 시작되지 않았을 때
                if (rect.top <= top70Percent && currentCardIndex === 0 && !isFirstCardPause) {
                    sectionEntryTime = Date.now();
                    isFirstCardPause = true;
                    console.log('섹션 상단 70% 지점 도달 - 첫 번째 카드에서 0.8초 스크롤 일시 정지');
                    
                    setTimeout(() => {
                        isFirstCardPause = false;
                        sectionEntryTime = null;
                        console.log('첫 번째 카드 스크롤 일시 정지 해제');
                    }, 800);
                }
            }
            
            // 섹션 이탈 시
            else if (!isInSection && wasInSection) {
                console.log(`섹션 ${sectionIndex} 이탈`);
                prevButton.style.display = 'none';
                nextButton.style.display = 'none';
                isScrolling = false;
                // 스크롤 일시 정지 플래그 초기화
                isFirstCardPause = false;
                sectionEntryTime = null;
            }
        };

        // 전역 스크롤 이벤트에 등록 (더 빠른 업데이트를 위해 throttle 제거)
        window.addEventListener('scroll', globalScrollHandler, { passive: true });
        
        // resize 이벤트에도 등록 (뷰포트 크기 변경 시 재계산)
        window.addEventListener('resize', globalScrollHandler, { passive: true });

        // 초기 상태 체크 (즉시 + 지연)
        globalScrollHandler();
        setTimeout(() => {
            globalScrollHandler();
        }, 50);
        setTimeout(() => {
            globalScrollHandler();
        }, 200);

        // 가로 스크롤을 위한 휠 이벤트 처리 (강화된 버전)
        const handleWheel = (e) => {
            // 실시간으로 섹션 위치 확인 (더 빠른 감지를 위해 먼저 체크)
            const isSectionVisible = checkSectionInView();
            
            if (!isSectionVisible) {
                // 섹션이 보이지 않으면 플래그 해제
                isInSection = false;
                return;
            }

            // 섹션 내부에 있음을 강제 설정
            isInSection = true;

            // 휠 이벤트 발생 시 현재 카드 위치 실시간 업데이트
            updateCurrentCardIndex();

            // 첫 번째 카드에서 진입 후 0.8초 동안 스크롤 차단
            if (isFirstCardPause && currentCardIndex === 0) {
                const elapsed = Date.now() - sectionEntryTime;
                if (elapsed < 800) {
                    console.log(`첫 번째 카드 스크롤 일시 정지 중 (${elapsed}ms 경과)`);
                    e.preventDefault();
                    e.stopPropagation();
                    e.stopImmediatePropagation();
                    return;
                }
            }

            console.log(`휠 이벤트: deltaY=${e.deltaY}, 현재카드=${currentCardIndex}, 총카드=${totalCards}`);

            // 민감도 조정: deltaY 임계값 30
            const scrollingDown = e.deltaY > 30;
            const scrollingUp = e.deltaY < -30;

            // 첫 번째 카드에서 위로 스크롤 -> 세로 스크롤 허용 (이전 섹션으로)
            // 이 경우 preventDefault를 호출하지 않음
            if (scrollingUp && currentCardIndex === 0) {
                console.log('첫 카드에서 위로 스크롤 - 세로 스크롤 허용');
                isInSection = false; // 섹션 이탈 플래그 설정
                return;
            }

            // 마지막 카드에서 아래로 스크롤 -> 세로 스크롤 허용
            // 마지막 카드에서도 더 쉽게 탈출할 수 있도록 개선
            if (currentCardIndex >= totalCards - 1) {
                // 마지막 카드에서 아래로 스크롤하는 경우
                if (e.deltaY > 0) {
                    console.log(`마지막 카드(${currentCardIndex}/${totalCards-1})에서 아래로 스크롤 - 세로 스크롤 허용`);
                    isInSection = false; // 섹션 이탈 플래그 설정
                    return; // preventDefault 호출하지 않음
                }
            }

            // 섹션 내부에서는 세로 스크롤 차단
                e.preventDefault();
                e.stopPropagation();
            e.stopImmediatePropagation();

            // 이미 스크롤 중이면 추가 동작 방지
            if (isScrolling) {
                return;
            }

            // 휠 이벤트 디바운싱
            if (wheelTimeout) {
                clearTimeout(wheelTimeout);
            }

            console.log(`휠 이벤트 감지: deltaY=${e.deltaY}, 현재 카드=${currentCardIndex}`);

            // 카드 간 이동 (임계값 이상일 때만)
            if (scrollingDown && currentCardIndex < totalCards - 1) {
                isScrolling = true;
                currentCardIndex++;
                console.log(`다음 카드로 이동 시도: ${currentCardIndex}`);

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
                    // 스크롤 완료 후 실제 위치 확인
                    updateCurrentCardIndex();
                    updateArrowVisibility();
                    console.log(`스크롤 완료 후 실제 카드: ${currentCardIndex}`);
                }, 700);
            } else if (scrollingUp && currentCardIndex > 0) {
                isScrolling = true;
                currentCardIndex--;
                console.log(`이전 카드로 이동 시도: ${currentCardIndex}`);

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
                    // 스크롤 완료 후 실제 위치 확인
                    updateCurrentCardIndex();
                    updateArrowVisibility();
                    console.log(`스크롤 완료 후 실제 카드: ${currentCardIndex}`);
                }, 700);
            } else {
                updateArrowVisibility();
            }
        };

        // 이벤트 리스너 등록 - 여러 방식으로 등록하여 확실하게 작동 (강화된 버전)
        // handleWheel 내부에서 checkSectionInView를 호출하므로, 항상 호출하되 내부에서 필터링
        const wheelHandler = (e) => {
            // handleWheel 내부에서 섹션 체크를 수행하므로 항상 호출
            handleWheel(e);
        };

        // 여러 레벨에서 이벤트 리스너 등록 (더 빠른 감지)
        document.addEventListener('wheel', wheelHandler, { passive: false, capture: true });
        window.addEventListener('wheel', wheelHandler, { passive: false, capture: true });
        section.addEventListener('wheel', wheelHandler, { passive: false, capture: true });
        container.addEventListener('wheel', wheelHandler, { passive: false, capture: true });

        // 터치/드래그 스크롤 지원 추가
        const handleDragStart = (e) => {
            isDragging = true;
            startTime = Date.now();
            startX = e.type.includes('mouse') ? e.pageX : e.touches[0].pageX;
            lastX = startX;
            scrollLeft = container.scrollLeft;
            container.style.scrollBehavior = 'auto';
            container.style.cursor = 'grabbing';
        };

        const handleDragMove = (e) => {
            if (!isDragging) return;
                e.preventDefault();

            const x = e.type.includes('mouse') ? e.pageX : e.touches[0].pageX;
            const walk = (x - startX) * 1.5;
            container.scrollLeft = scrollLeft - walk;
            lastX = x;
        };

        const handleDragEnd = (e) => {
            if (!isDragging) return;
            isDragging = false;
            container.style.scrollBehavior = 'smooth';
            container.style.cursor = 'grab';

            const endTime = Date.now();
            const timeDiff = endTime - startTime;
            const endX = e.type.includes('mouse') ? e.pageX : (e.changedTouches ? e.changedTouches[0].pageX : lastX);
            const distance = endX - startX;
            const velocity = Math.abs(distance) / timeDiff;

            if (velocity > 0.5 && Math.abs(distance) > 50) {
                if (distance < 0 && currentCardIndex < totalCards - 1) {
                    currentCardIndex++;
                } else if (distance > 0 && currentCardIndex > 0) {
                    currentCardIndex--;
                }
            } else {
                updateCurrentCardIndex();
            }

            const targetCard = cards[currentCardIndex];
            if (targetCard) {
                targetCard.scrollIntoView({
                    behavior: 'smooth',
                    block: 'nearest',
                    inline: 'start'
                });
            }

            updateArrowVisibility();
        };

        // 마우스 드래그 이벤트
        container.addEventListener('mousedown', handleDragStart);
        container.addEventListener('mousemove', handleDragMove);
        container.addEventListener('mouseup', handleDragEnd);
        container.addEventListener('mouseleave', handleDragEnd);

        // 터치 이벤트
        container.addEventListener('touchstart', handleDragStart, { passive: true });
        container.addEventListener('touchmove', handleDragMove, { passive: false });
        container.addEventListener('touchend', handleDragEnd);

        // 컨테이너 커서 스타일
        container.style.cursor = 'grab';

        // 화살표 버튼 클릭 이벤트
        const scrollToCard = (direction) => {
            if (isScrolling) return;

                isScrolling = true;

            if (direction === 'prev' && currentCardIndex > 0) {
                currentCardIndex--;
            } else if (direction === 'next' && currentCardIndex < totalCards - 1) {
                currentCardIndex++;
            }

            console.log(`버튼 클릭으로 카드 이동 시도: ${currentCardIndex}`);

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
                // 스크롤 완료 후 실제 위치 확인
                updateCurrentCardIndex();
                updateArrowVisibility();
                console.log(`버튼 클릭 스크롤 완료 후 실제 카드: ${currentCardIndex}`);
            }, 600);
        };

        prevButton.addEventListener('click', () => scrollToCard('prev'));
        nextButton.addEventListener('click', () => scrollToCard('next'));

        // 스크롤 시 화살표 버튼 상태 업데이트
        const handleScroll = () => {
            if (!isDragging) {
                updateCurrentCardIndex();
                updateArrowVisibility();
            }
        };
        container.addEventListener('scroll', handleScroll, { passive: true });

        // 초기화: 첫 번째 카드로 스크롤
        container.scrollLeft = 0;
        currentCardIndex = 0;
        updateArrowVisibility();

        // 섹션 상태 저장
        horizontalScrollSections.set(section, {
            container,
            cards,
            currentCardIndex,
            isScrolling,
            isInSection,
            wheelTimeout,
            isDragging,
            updateCurrentCardIndex,
            handleWheel,
            globalScrollHandler,
            prevButton,
            nextButton,
            updateArrowVisibility,
            checkSectionInView
        });

        console.log(`섹션 ${sectionIndex} 초기화 완료`);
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

