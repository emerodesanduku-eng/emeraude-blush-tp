 // Header scroll effect
        window.addEventListener('scroll', function() {
            const header = document.getElementById('header');
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });

        // Mobile menu toggle
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const navLinks = document.querySelector('.nav-links');
        const navIcons = document.querySelector('.nav-icons');
        
        mobileMenuBtn.addEventListener('click', function() {
            // Create mobile menu if it doesn't exist
            let mobileMenu = document.querySelector('.mobile-menu');
            
            if (!mobileMenu) {
                mobileMenu = document.createElement('div');
                mobileMenu.className = 'mobile-menu';
                mobileMenu.style.position = 'absolute';
                mobileMenu.style.top = '100%';
                mobileMenu.style.left = '0';
                mobileMenu.style.right = '0';
                mobileMenu.style.backgroundColor = 'white';
                mobileMenu.style.padding = '30px';
                mobileMenu.style.boxShadow = '0 20px 40px rgba(0,0,0,0.1)';
                mobileMenu.style.display = 'flex';
                mobileMenu.style.flexDirection = 'column';
                mobileMenu.style.gap = '25px';
                mobileMenu.style.zIndex = '1000';
                
                // Clone nav links
                const clonedLinks = navLinks.cloneNode(true);
                clonedLinks.style.display = 'flex';
                clonedLinks.style.flexDirection = 'column';
                clonedLinks.style.gap = '20px';
                
                // Clone nav icons
                const clonedIcons = navIcons.cloneNode(true);
                clonedIcons.style.display = 'flex';
                clonedIcons.style.justifyContent = 'center';
                clonedIcons.style.gap = '25px';
                
                mobileMenu.appendChild(clonedLinks);
                mobileMenu.appendChild(clonedIcons);
                
                document.querySelector('nav').appendChild(mobileMenu);
                
                // Change icon to close
                this.innerHTML = '<i class="fas fa-times"></i>';
            } else {
                mobileMenu.remove();
                this.innerHTML = '<i class="fas fa-bars"></i>';
            }
        });

        // Newsletter form submission
        const newsletterForm = document.querySelector('.newsletter-form');
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            if (emailInput.value) {
                alert('Thank you for subscribing to our newsletter!');
                emailInput.value = '';
            }
        });

        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if(targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if(targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                    
                    // Close mobile menu if open
                    const mobileMenu = document.querySelector('.mobile-menu');
                    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
                    if(mobileMenu) {
                        mobileMenu.remove();
                        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
                    }
                }
            });
        });

        // Collection item hover effect enhancement
        const collectionItems = document.querySelectorAll('.collection-item');
        collectionItems.forEach(item => {
            item.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-15px)';
            });
            
            item.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
            });
        });

        // Add loading animation to images
        const images = document.querySelectorAll('img');
        images.forEach(img => {
            img.addEventListener('load', function() {
                this.style.opacity = '1';
                this.style.transition = 'opacity 0.5s';
            });
            img.style.opacity = '0';
        });