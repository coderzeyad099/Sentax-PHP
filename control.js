    // Mobile Menu
        function toggleMenu() {
            document.getElementById('sidebar').classList.toggle('open');
            document.querySelector('.overlay').classList.toggle('active');
        }
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => { if (window.innerWidth <= 1024) toggleMenu(); });
        });

        // Active nav on scroll
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-menu a');
        window.addEventListener('scroll', () => {
            let current = '';
            sections.forEach(section => {
                const top = section.offsetTop - 200;
                if (scrollY >= top) current = section.getAttribute('id');
            });
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + current) link.classList.add('active');
            });
        });

        // Search
        function searchContent() {
            let val = document.getElementById('searchInput').value.toLowerCase();
            document.querySelectorAll('section').forEach(sec => {
                let text = sec.textContent.toLowerCase();
                sec.style.display = text.includes(val) ? 'block' : 'none';
            });
        }
        document.getElementById('searchInput').addEventListener('keyup', searchContent);

        // Copy code
        function copyCode(btn) {
            let code = btn.closest('.code-block').querySelector('pre').innerText;
            navigator.clipboard.writeText(code).then(() => {
                let original = btn.innerHTML;
                btn.innerHTML = '<i class="fas fa-check"></i> تم';
                setTimeout(() => btn.innerHTML = original, 1500);
            });
        }

        // Dark mode
        function toggleTheme() {
            let body = document.body;
            let icon = document.getElementById('themeIcon');
            let text = document.getElementById('themeText');
            if (body.getAttribute('data-theme') === 'dark') {
                body.removeAttribute('data-theme');
                icon.className = 'fas fa-moon';
                text.innerText = 'الوضع الليلي';
                localStorage.setItem('theme', 'light');
            } else {
                body.setAttribute('data-theme', 'dark');
                icon.className = 'fas fa-sun';
                text.innerText = 'الوضع النهاري';
                localStorage.setItem('theme', 'dark');
            }
        }
        if (localStorage.getItem('theme') === 'dark') toggleTheme();

        // Scroll top
        let scrollBtn = document.getElementById('scrollTop');
        window.addEventListener('scroll', () => {
            if (scrollY > 500) scrollBtn.classList.add('visible');
            else scrollBtn.classList.remove('visible');
        });
        function scrollToTop() { window.scrollTo({ top: 0, behavior: 'smooth' }); }

        // Smooth anchor
        document.querySelectorAll('.nav-menu a, a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                let hash = this.getAttribute('href');
                if (hash && hash.startsWith('#') && hash.length > 1) {
                    e.preventDefault();
                    let target = document.querySelector(hash);
                    if (target) target.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });

        // Animation observer
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(e => {
                if (e.isIntersecting) {
                    e.target.style.opacity = '1';
                    e.target.style.transform = 'translateY(0)';
                    observer.unobserve(e.target);
                }
            });
        }, { threshold: 0.1 });
        document.querySelectorAll('.animate-in').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.5s ease, transform 0.5s';
            observer.observe(el);
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 1024) {
                document.getElementById('sidebar').classList.remove('open');
                document.querySelector('.overlay').classList.remove('active');
            }
        });