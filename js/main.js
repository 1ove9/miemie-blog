// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', function() {
    // 移动端菜单切换
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
            
            // 切换菜单图标
            const icon = mobileMenuButton.querySelector('i');
            if (mobileMenu.classList.contains('hidden')) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            } else {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            }
        });
    }
    
    // 返回顶部按钮
    const backToTopButton = document.getElementById('back-to-top');
    
    if (backToTopButton) {
        // 监听滚动事件
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTopButton.classList.remove('opacity-0', 'invisible');
                backToTopButton.classList.add('opacity-100', 'visible');
            } else {
                backToTopButton.classList.remove('opacity-100', 'visible');
                backToTopButton.classList.add('opacity-0', 'invisible');
            }
        });
        
        // 点击返回顶部
        backToTopButton.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // 导航栏滚动效果
    const header = document.querySelector('header');
    let lastScrollTop = 0;
    
    if (header) {
        window.addEventListener('scroll', function() {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // 向下滚动超过50px时添加阴影（不添加白色背景）
        if (scrollTop > 50) {
            header.classList.add('shadow-md');
        } else {
            header.classList.remove('shadow-md');
        }
        
        // 像素背景视差滚动效果
        const clouds = document.querySelector('.clouds');
        const mountainsFar = document.querySelector('.mountains.far');
        const mountainsNear = document.querySelector('.mountains.near');
        const grass = document.querySelector('.grass');
        
        if (clouds) clouds.style.transform = `translateX(${-scrollTop * 0.05}px)`;
        if (mountainsFar) mountainsFar.style.transform = `translateX(${-scrollTop * 0.03}px)`;
        if (mountainsNear) mountainsNear.style.transform = `translateX(${-scrollTop * 0.02}px)`;
        if (grass) grass.style.transform = `translateX(${-scrollTop * 0.01}px)`;
        
        lastScrollTop = scrollTop;
        });
    }
    
    // 图片懒加载
    const lazyLoadImages = function() {
        const lazyImages = document.querySelectorAll('img[data-src]');
        
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver(function(entries, observer) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        const image = entry.target;
                        image.src = image.dataset.src;
                        image.removeAttribute('data-src');
                        imageObserver.unobserve(image);
                    }
                });
            });
            
            lazyImages.forEach(function(image) {
                imageObserver.observe(image);
            });
        } else {
            // 降级处理
            lazyImages.forEach(function(image) {
                image.src = image.dataset.src;
                image.removeAttribute('data-src');
            });
        }
    };
    
    lazyLoadImages();
    
    // 文章内容动画
    const animateOnScroll = function() {
        const animatedElements = document.querySelectorAll('.animate-on-scroll');
        
        if ('IntersectionObserver' in window) {
            const elementObserver = new IntersectionObserver(function(entries, observer) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        const element = entry.target;
                        element.classList.add('fade-in');
                        elementObserver.unobserve(element);
                    }
                });
            }, { threshold: 0.1 });
            
            animatedElements.forEach(function(element) {
                elementObserver.observe(element);
            });
        } else {
            // 降级处理
            animatedElements.forEach(function(element) {
                element.classList.add('fade-in');
            });
        }
    };
    
    animateOnScroll();
    
    // 平滑滚动到锚点
    const smoothScrollToAnchor = function() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth'
                    });
                    
                    // 如果是移动菜单中的链接，点击后关闭菜单
                    if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                        mobileMenu.classList.add('hidden');
                        const icon = mobileMenuButton.querySelector('i');
                        icon.classList.remove('fa-times');
                        icon.classList.add('fa-bars');
                    }
                }
            });
        });
    };
    
    smoothScrollToAnchor();
    
    // 表单提交处理
    const handleFormSubmissions = function() {
        const forms = document.querySelectorAll('form');
        
        forms.forEach(form => {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // 获取表单数据
                const formData = new FormData(this);
                const formValues = Object.fromEntries(formData.entries());
                
                // 这里可以添加表单验证逻辑
                // 示例：简单的邮箱验证
                if (this.querySelector('input[type="email"]')) {
                    const emailInput = this.querySelector('input[type="email"]');
                    const emailValue = emailInput.value;
                    
                    if (!validateEmail(emailValue)) {
                        alert('请输入有效的邮箱地址');
                        return;
                    }
                }
                
                // 模拟表单提交
                console.log('表单数据:', formValues);
                
                // 显示提交成功消息
                alert('提交成功！');
                
                // 重置表单
                this.reset();
            });
        });
    };
    
    // 邮箱验证函数
    const validateEmail = function(email) {
        const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(email);
    };
    
    handleFormSubmissions();
    
    // 响应式图片处理
    const handleResponsiveImages = function() {
        const updateImageSizes = function() {
            const images = document.querySelectorAll('img');
            
            images.forEach(image => {
                const parentWidth = image.parentElement.clientWidth;
                const imageWidth = image.offsetWidth;
                
                // 如果图片宽度大于父容器宽度，调整图片
                if (imageWidth > parentWidth) {
                    image.style.maxWidth = '100%';
                    image.style.height = 'auto';
                }
            });
        };
        
        // 初始化和窗口大小改变时更新
        updateImageSizes();
        window.addEventListener('resize', updateImageSizes);
    };
    
    handleResponsiveImages();
    
    // 代码高亮（如果有代码块的话）
    const highlightCode = function() {
        const codeBlocks = document.querySelectorAll('pre code');
        
        codeBlocks.forEach(block => {
            // 这里可以集成代码高亮库如Prism.js或highlight.js
            // 简单的代码高亮效果
            block.classList.add('font-mono', 'text-sm');
        });
    };
    
    highlightCode();
    
    // 页面加载动画
    const pageLoadAnimation = function() {
        // 隐藏加载指示器（如果存在）
        const loader = document.querySelector('.loader');
        if (loader) {
            loader.style.display = 'none';
        }
        
        // 显示页面内容
        document.body.classList.remove('opacity-0');
        document.body.classList.add('opacity-100');
    };
    
    pageLoadAnimation();
    
    // 添加随机文章推荐功能
    const addRandomArticleRecommendations = function() {
        const articleLinks = document.querySelectorAll('article a[href^="article"]');
        const randomArticlesContainer = document.getElementById('random-articles');
        
        if (articleLinks.length > 0 && randomArticlesContainer) {
            // 从已有文章中随机选择3篇
            const articleUrls = Array.from(articleLinks).map(link => link.href);
            const shuffled = articleUrls.sort(() => 0.5 - Math.random());
            const selected = shuffled.slice(0, 3);
            
            // 清空容器并添加随机文章链接
            randomArticlesContainer.innerHTML = '';
            
            selected.forEach(url => {
                const articleName = url.split('/').pop().replace('.html', '').replace(/\d+/, '');
                const link = document.createElement('a');
                link.href = url;
                link.className = 'block p-3 bg-white rounded-lg shadow-sm mb-2 hover:shadow-md transition-shadow';
                link.textContent = `推荐阅读: ${articleName.charAt(0).toUpperCase() + articleName.slice(1)}`;
                randomArticlesContainer.appendChild(link);
            });
        }
    };
    
    // 检查是否存在随机文章容器
    if (document.getElementById('random-articles')) {
        addRandomArticleRecommendations();
    }
    
    // 初始化第三方API（如果需要）
    const initThirdPartyAPIs = function() {
        // 这里可以添加Google Analytics、Disqus评论等第三方API的初始化代码
        // 示例：Google Analytics（需要替换为实际的跟踪ID）
        /*
        if (window.ga && window.ga.create) {
            window.ga('create', 'UA-XXXXXXXXX-X', 'auto');
            window.ga('send', 'pageview');
        }
        */
    };
    
    initThirdPartyAPIs();
});

// 防抖函数
function debounce(func, wait, immediate) {
    let timeout;
    return function() {
        const context = this, args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// 节流函数
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}