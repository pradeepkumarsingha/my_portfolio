// Initialize Particles.js
        particlesJS('particles-js', {
            particles: {
                number: {
                    value: 80,
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },
                color: {
                    value: "#00d9ff"
                },
                shape: {
                    type: "circle"
                },
                opacity: {
                    value: 0.5,
                    random: true
                },
                size: {
                    value: 3,
                    random: true
                },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: "#9d50bb",
                    opacity: 0.4,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 2,
                    direction: "none",
                    random: true,
                    straight: false,
                    out_mode: "out",
                    bounce: false
                }
            },
            interactivity: {
                detect_on: "canvas",
                events: {
                    onhover: {
                        enable: true,
                        mode: "grab"
                    },
                    onclick: {
                        enable: true,
                        mode: "push"
                    },
                    resize: true
                },
                modes: {
                    grab: {
                        distance: 140,
                        line_linked: {
                            opacity: 1
                        }
                    },
                    push: {
                        particles_nb: 4
                    }
                }
            },
            retina_detect: true
        });

        // Initialize Three.js for About Section
        function initThreeJS() {
            const container = document.getElementById('about-visual');
            const scene = new THREE.Scene();
            const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
            const renderer = new THREE.WebGLRenderer({ alpha: true });
            
            renderer.setSize(container.clientWidth, container.clientHeight);
            container.appendChild(renderer.domElement);
            
            // Create a rotating cube with wireframe
            // const geometry = new THREE.BoxGeometry(2, 2, 2);
            // const material = new THREE.MeshBasicMaterial({
            //     color: 0x00d9ff,
            //     wireframe: true,
            //     transparent: true,
            //     opacity: 0.7
            // });
            // const cube = new THREE.Mesh(geometry, material);
            // scene.add(cube);
            
            // Add some particles
            const particlesGeometry = new THREE.BufferGeometry();
            const particlesCount = 500;
            const posArray = new Float32Array(particlesCount * 3);
            
            for (let i = 0; i < particlesCount * 3; i++) {
                posArray[i] = (Math.random() - 0.5) * 10;
            }
            
            particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
            const particlesMaterial = new THREE.PointsMaterial({
                size: 0.02,
                color: 0x9d50bb,
                transparent: true,
                opacity: 0.8
            });
            
            const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
            scene.add(particlesMesh);
            
            camera.position.z = 5;
            
            // Animation
            function animate() {
                requestAnimationFrame(animate);
                
                // cube.rotation.x += 0.01;
                // cube.rotation.y += 0.01;
                
                particlesMesh.rotation.y += 0.002;
                
                renderer.render(scene, camera);
            }
            
            animate();
            
            // Handle window resize
            window.addEventListener('resize', () => {
                camera.aspect = container.clientWidth / container.clientHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(container.clientWidth, container.clientHeight);
            });
        }

        // Initialize Three.js when page loads
        window.addEventListener('load', () => {
            initThreeJS();
            
            // Hide loader after page loads
            setTimeout(() => {
                document.getElementById('loader').classList.add('hidden');
            }, 1500);
        });

        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                document.querySelector(this.getAttribute('href')).scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });

        // Animate skill bars when in viewport
        const observerOptions = {
            threshold: 0.5
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const skillBars = entry.target.querySelectorAll('.skill-progress');
                    skillBars.forEach(bar => {
                        const width = bar.getAttribute('data-width');
                        bar.style.width = width;
                    });
                }
            });
        }, observerOptions);

        const aboutSection = document.querySelector('.skill-matrix');
        if (aboutSection) {
            observer.observe(aboutSection);
        }

        // Calculator functionality
        const calcModal = document.getElementById('calculatorModal');
        const calcDisplay = document.getElementById('calcDisplay');
        const calcButtons = document.querySelectorAll('.calc-btn');
        const calcDemoBtn = document.querySelector('.calc-demo-btn');
        const closeModal = document.querySelector('.close-modal');
        
        let currentInput = '0';
        let previousInput = '';
        let operation = null;
        let shouldResetScreen = false;
        
        // Open calculator modal
        calcDemoBtn.addEventListener('click', (e) => {
            e.preventDefault();
            calcModal.style.display = 'flex';
        });
        
        // Close calculator modal
        closeModal.addEventListener('click', () => {
            calcModal.style.display = 'none';
        });
        
        window.addEventListener('click', (e) => {
            if (e.target === calcModal) {
                calcModal.style.display = 'none';
            }
        });
        
        // Calculator button functionality
        calcButtons.forEach(button => {
            button.addEventListener('click', () => {
                const value = button.textContent;
                
                if (value >= '0' && value <= '9' || value === '.') {
                    appendNumber(value);
                } else if (value === 'C') {
                    clearCalculator();
                } else if (value === '±') {
                    toggleSign();
                } else if (value === '%') {
                    percentage();
                } else if (value === '=') {
                    calculate();
                } else if (value === '√') {
                    squareRoot();
                } else if (value === 'x²') {
                    square();
                } else if (value === 'x^') {
                    power();
                } else if (value === 'sin' || value === 'cos' || value === 'tan' || value === 'log') {
                    trigFunction(value);
                } else if (value === 'π') {
                    appendNumber(Math.PI.toString());
                } else if (value === 'e') {
                    appendNumber(Math.E.toString());
                } else {
                    setOperation(value);
                }
                
                updateDisplay();
            });
        });
        
        function appendNumber(num) {
            if (shouldResetScreen) {
                currentInput = '0';
                shouldResetScreen = false;
            }
            
            if (currentInput === '0' && num !== '.') {
                currentInput = num;
            } else if (num === '.' && !currentInput.includes('.')) {
                currentInput += num;
            } else if (num !== '.') {
                currentInput += num;
            }
        }
        
        function clearCalculator() {
            currentInput = '0';
            previousInput = '';
            operation = null;
        }
        
        function toggleSign() {
            currentInput = (parseFloat(currentInput) * -1).toString();
        }
        
        function percentage() {
            currentInput = (parseFloat(currentInput) / 100).toString();
        }
        
        function setOperation(op) {
            if (operation !== null) calculate();
            previousInput = currentInput;
            operation = op;
            shouldResetScreen = true;
        }
        
        function calculate() {
            let computation;
            const prev = parseFloat(previousInput);
            const current = parseFloat(currentInput);
            
            if (isNaN(prev) || isNaN(current)) return;
            
            switch (operation) {
                case '+':
                    computation = prev + current;
                    break;
                case '−':
                    computation = prev - current;
                    break;
                case '×':
                    computation = prev * current;
                    break;
                case '÷':
                    computation = prev / current;
                    break;
                default:
                    return;
            }
            
            currentInput = computation.toString();
            operation = null;
            previousInput = '';
            shouldResetScreen = true;
        }
        
        function squareRoot() {
            currentInput = Math.sqrt(parseFloat(currentInput)).toString();
            shouldResetScreen = true;
        }
        
        function square() {
            currentInput = Math.pow(parseFloat(currentInput), 2).toString();
            shouldResetScreen = true;
        }
        
        function power() {
            previousInput = currentInput;
            operation = '^';
            shouldResetScreen = true;
        }
        
        function trigFunction(func) {
            let result;
            const angle = parseFloat(currentInput);
            
            switch (func) {
                case 'sin':
                    result = Math.sin(angle * Math.PI / 180);
                    break;
                case 'cos':
                    result = Math.cos(angle * Math.PI / 180);
                    break;
                case 'tan':
                    result = Math.tan(angle * Math.PI / 180);
                    break;
                case 'log':
                    result = Math.log10(angle);
                    break;
                default:
                    return;
            }
            
            currentInput = result.toString();
            shouldResetScreen = true;
        }
        
        function updateDisplay() {
            calcDisplay.textContent = currentInput;
        }
        
        // Contact form submission
        document.getElementById('contactForm').addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            // Here you would normally send the form data to a server
            // For this demo, we'll just show a success message
            alert(`Thank you, ${name}! Your message has been sent successfully.`);
            
            // Reset form
            document.getElementById('contactForm').reset();
        });
        
        // AI Quote Rotation
        const aiQuotes = [
            "The future belongs to those who believe in the beauty of their dreams and the power of artificial intelligence.",
            "Artificial intelligence is the new electricity. It will transform every industry and create huge economic value.",
            "The question of whether a computer can think is no more interesting than the question of whether a submarine can swim.",
            "The development of full artificial intelligence could spell the end of the human race.",
            "AI is likely to be either the best or worst thing to happen to humanity."
        ];
        
        let quoteIndex = 0;
        const aiQuoteElement = document.getElementById('aiQuote');
        
        function rotateQuote() {
            quoteIndex = (quoteIndex + 1) % aiQuotes.length;
            aiQuoteElement.style.opacity = 0;
            
            setTimeout(() => {
                aiQuoteElement.textContent = `"${aiQuotes[quoteIndex]}"`;
                aiQuoteElement.style.opacity = 1;
            }, 500);
        }
        
        // Rotate quote every 10 seconds
        setInterval(rotateQuote, 10000);
        
        // Add some interactive animations with GSAP
        gsap.from(".hero h1", {
            duration: 1,
            y: -50,
            opacity: 0,
            ease: "power3.out",
            delay: 0.5
        });
        
        gsap.from(".hero p", {
            duration: 1,
            y: 30,
            opacity: 0,
            ease: "power3.out",
            delay: 0.8
        });
        
        gsap.from(".skills-container", {
            duration: 1,
            y: 30,
            opacity: 0,
            ease: "power3.out",
            delay: 1.1
        });
        
        gsap.from(".hero-buttons", {
            duration: 1,
            y: 30,
            opacity: 0,
            ease: "power3.out",
            delay: 1.4
        });
        
        // Animate project cards on scroll
        gsap.utils.toArray(".project-card").forEach(card => {
            gsap.from(card, {
                scrollTrigger: {
                    trigger: card,
                    start: "top 80%",
                    toggleActions: "play none none none"
                },
                duration: 0.8,
                y: 50,
                opacity: 0,
                ease: "power3.out"
            });
        });
        
        // Animate certification cards on scroll
        gsap.utils.toArray(".cert-card").forEach(card => {
            gsap.from(card, {
                scrollTrigger: {
                    trigger: card,
                    start: "top 80%",
                    toggleActions: "play none none none"
                },
                duration: 0.8,
                scale: 0.8,
                opacity: 0,
                ease: "back.out(1.7)"
            });
        });
        
        // Animate internship cards on scroll
        gsap.utils.toArray(".internship-card").forEach(card => {
            gsap.from(card, {
                scrollTrigger: {
                    trigger: card,
                    start: "top 80%",
                    toggleActions: "play none none none"
                },
                duration: 0.8,
                x: -50,
                opacity: 0,
                ease: "power3.out"
            });
        });
