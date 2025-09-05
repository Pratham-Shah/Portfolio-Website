// Python Code Editor Portfolio - Interactive JavaScript

class CodeEditorPortfolio {
    constructor() {
        this.currentTab = 'profile';
        this.init();
    }

    init() {
        this.setupSidebarNavigation();
        this.setupStatusBar();
        this.setupActionButtons();
        this.setupWindowControls();
        this.setupTypingEffects();
        this.setupHoverEffects();
        this.setupThemeToggle();
    }

    setupSidebarNavigation() {
        const fileItems = document.querySelectorAll('.file-item');
        const fileContents = document.querySelectorAll('.file-content');

        fileItems.forEach(item => {
            item.addEventListener('click', () => {
                const fileType = item.getAttribute('data-file');
                this.switchTab(fileType);
            });
        });
    }

    switchTab(fileType) {
        // Close right panel if it's open and switching to a different tab
        if (this.currentTab !== fileType) {
            this.hideRightPanel();
        }
        
        // Update sidebar file states
        document.querySelectorAll('.file-item').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelector(`[data-file="${fileType}"]`).classList.add('active');

        // Update content
        document.querySelectorAll('.file-content').forEach(content => {
            content.classList.remove('active');
        });
        document.getElementById(`${fileType}-content`).classList.add('active');
        
        this.currentTab = fileType;
    }



    setupStatusBar() {
        this.updateTime();
        setInterval(() => this.updateTime(), 1000);
        
        // Simulate connection status changes
        setInterval(() => {
            const statusElement = document.getElementById('connection-status');
            const statuses = ['Online', 'Connected', 'Active'];
            const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
            statusElement.textContent = randomStatus;
        }, 10000);
    }

    updateTime() {
        const now = new Date();
        const timeString = now.toLocaleTimeString();
        document.getElementById('current-time').textContent = timeString;
    }

    setupActionButtons() {
        document.getElementById('run-btn').addEventListener('click', () => {
            this.runCurrentTab();
        });
    }

    setupThemeToggle() {
        const themeToggle = document.getElementById('theme-toggle');
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('light-theme');
            const icon = themeToggle.querySelector('i');
            if (document.body.classList.contains('light-theme')) {
                icon.className = 'fas fa-sun';
            } else {
                icon.className = 'fas fa-moon';
            }
        });
    }

    runCurrentTab() {
        this.showRightPanel(this.currentTab);
    }

    runPortfolio() {
        showNotification('Portfolio is running! 🐍', 'success');
    }

    showRightPanel(tabType) {
        const panel = document.getElementById('right-panel');
        const title = document.getElementById('panel-title');
        const content = document.getElementById('panel-content');
        
        // Set title based on tab type
        const titles = {
            profile: 'Profile Information',
            experience: 'Work Experience',
            projects: 'Project Portfolio',
            skills: 'Technical Skills',
            contact: 'Contact Information'
        };
        
        title.textContent = titles[tabType];
        
        // Generate content based on tab type
        content.innerHTML = this.generateUIContent(tabType);
        
        // Show panel
        panel.classList.add('active');
        
        // Setup close functionality
        document.getElementById('panel-close').onclick = () => {
            this.hideRightPanel();
        };
    }

    hideRightPanel() {
        const panel = document.getElementById('right-panel');
        panel.classList.remove('active');
    }

    generateUIContent(tabType) {
        switch(tabType) {
            case 'profile':
                return this.generateProfileUI();
            case 'experience':
                return this.generateExperienceUI();
            case 'projects':
                return this.generateProjectsUI();
            case 'skills':
                return this.generateSkillsUI();
            case 'contact':
                return this.generateContactUI();
            default:
                return '<p>Content not available</p>';
        }
    }

    generateProfileUI() {
        return `
            <div class="profile-ui">
                <div class="profile-header">
                    <div class="profile-photo">
                        <img src="../IMG_2787.jpg" alt="Pratham Shah">
                    </div>
                    <h1 class="profile-name">Pratham Shah</h1>
                    <p class="profile-title">Software Engineer & AI Researcher</p>
                    <p class="profile-location">📍 New York, NY</p>
                </div>
                
                <div class="profile-intro">
                    <p>Hey there! 👋 I'm Pratham, a passionate software engineer and AI researcher currently pursuing my Master's in Computer Science at NYU. I love diving deep into machine learning algorithms and building intelligent systems that can make a real impact.</p>
                    
                    <p>Currently, I'm working as an AI Systems Architect at Chess.com, where I'm helping build AI-powered solutions for their massive 215M+ user ecosystem. It's incredibly exciting to work on cutting-edge technology that reaches millions of people worldwide!</p>
                    
                    <p>When I'm not coding or researching, you'll find me exploring new technologies, contributing to open-source projects, or sharing knowledge with fellow developers. I believe in continuous learning and pushing the boundaries of what's possible with AI and machine learning.</p>
                </div>
                
                <div class="profile-details">
                    <div class="detail-item">
                        <span class="detail-label">Education</span>
                        <span class="detail-value">MS Computer Science @ NYU</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Current Role</span>
                        <span class="detail-value">AI Systems Architect @ Chess.com</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Specialties</span>
                        <div class="specialties-list">
                            <span class="specialty-tag">Machine Learning</span>
                            <span class="specialty-tag">Neural Networks</span>
                            <span class="specialty-tag">Backend Development</span>
                            <span class="specialty-tag">AI/ML Systems</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    generateExperienceUI() {
        return `
            <div class="experience-ui">
                <div class="experience-card">
                    <div class="experience-header">
                        <div>
                            <h3 class="experience-company company-name">Chess.com</h3>
                            <p class="experience-role role-title">AI Systems Architect</p>
                            <p class="experience-duration duration-text">Jun 2025 - Present</p>
                        </div>
                    </div>
                    <div class="experience-achievements">
                        <div class="achievement-item achievement-text">Building AI-powered Slackbot for 215M+ users</div>
                        <div class="achievement-item achievement-text">Implementing advanced RAG pipelines</div>
                        <div class="achievement-item achievement-text">Leveraging LangChain & LangGraph</div>
                    </div>
                    <div class="tech-stack">
                        <span class="tech-tag tech-text">LangChain</span>
                        <span class="tech-tag tech-text">LangGraph</span>
                        <span class="tech-tag tech-text">RAG</span>
                        <span class="tech-tag tech-text">Python</span>
                    </div>
                </div>
                
                <div class="experience-card">
                    <div class="experience-header">
                        <div>
                            <h3 class="experience-company company-name">BGC Group</h3>
                            <p class="experience-role role-title">Software Engineer</p>
                            <p class="experience-duration duration-text">Jun 2024 - Aug 2024</p>
                        </div>
                    </div>
                    <div class="experience-achievements">
                        <div class="achievement-item achievement-text">Developed automated Jira tools</div>
                        <div class="achievement-item achievement-text">Improved team efficiency by 20%</div>
                        <div class="achievement-item achievement-text">Implemented CI/CD pipelines</div>
                    </div>
                    <div class="tech-stack">
                        <span class="tech-tag tech-text">Java</span>
                        <span class="tech-tag tech-text">Jenkins</span>
                        <span class="tech-tag tech-text">Gradle</span>
                        <span class="tech-tag tech-text">GitLab</span>
                    </div>
                </div>
                
                <div class="experience-card">
                    <div class="experience-header">
                        <div>
                            <h3 class="experience-company company-name">AI for Scientific Research</h3>
                            <p class="experience-role role-title">ML Researcher</p>
                            <p class="experience-duration duration-text">Feb 2024 - May 2024</p>
                        </div>
                    </div>
                    <div class="experience-achievements">
                        <div class="achievement-item achievement-text">Leveraged NASA satellite data</div>
                        <div class="achievement-item achievement-text">Created air temperature maps</div>
                        <div class="achievement-item achievement-text">Enhanced weather forecasting</div>
                    </div>
                    <div class="tech-stack">
                        <span class="tech-tag tech-text">ResNet</span>
                        <span class="tech-tag tech-text">DenseNet</span>
                        <span class="tech-tag tech-text">XGBoost</span>
                        <span class="tech-tag tech-text">Python</span>
                    </div>
                </div>
                
                <div class="experience-card">
                    <div class="experience-header">
                        <div>
                            <h3 class="experience-company company-name">New York University</h3>
                            <p class="experience-role role-title">Teaching Assistant</p>
                            <p class="experience-duration duration-text">Sep 2023 - May 2025</p>
                        </div>
                    </div>
                    <div class="experience-achievements">
                        <div class="achievement-item achievement-text">Co-developed Generative AI modules</div>
                        <div class="achievement-item achievement-text">Assisted 70+ students</div>
                        <div class="achievement-item achievement-text">Built LLM pipelines</div>
                    </div>
                    <div class="tech-stack">
                        <span class="tech-tag tech-text">LangChain</span>
                        <span class="tech-tag tech-text">LangGraph</span>
                        <span class="tech-tag tech-text">LLM</span>
                        <span class="tech-tag tech-text">Python</span>
                    </div>
                </div>
            </div>
        `;
    }

    generateProjectsUI() {
        return `
            <div class="projects-ui">
                <div class="project-card">
                    <h3 class="project-name project-title">Medical Radiology Classification</h3>
                    <p class="project-description">Advanced medical image analysis using InceptionResNetV2, CNN-RNN, and DAFT CNN on 112,000+ chest X-rays</p>
                    <div class="project-tech">
                        <span class="tech-tag tech-text">InceptionResNetV2</span>
                        <span class="tech-tag tech-text">CNN-RNN</span>
                        <span class="tech-tag tech-text">DAFT CNN</span>
                        <span class="tech-tag tech-text">Medical AI</span>
                    </div>
                    <a href="https://github.com/Pratham-Shah/Impact-of-Non-Visual-Data-on-Multiclass-Medical-Radiology-Image-Classification-Performance" class="project-github" target="_blank">
                        <i class="fab fa-github"></i>
                        View on GitHub
                    </a>
                </div>
                
                <div class="project-card">
                    <h3 class="project-name project-title">VigilEye Surveillance</h3>
                    <p class="project-description">Real-time surveillance alert system using Apache Spark, DenseNet121, and Kafka with ROC score of 0.74</p>
                    <div class="project-tech">
                        <span class="tech-tag tech-text">Apache Spark</span>
                        <span class="tech-tag tech-text">DenseNet121</span>
                        <span class="tech-tag tech-text">Kafka</span>
                    </div>
                    <a href="https://github.com/Pratham-Shah/VigilEye" class="project-github" target="_blank">
                        <i class="fab fa-github"></i>
                        View on GitHub
                    </a>
                </div>
                
                <div class="project-card">
                    <h3 class="project-name project-title">Collaborative Code Editor</h3>
                    <p class="project-description">Real-time collaborative editor with CRDT synchronization, WebSockets, and AWS containerized execution</p>
                    <div class="project-tech">
                        <span class="tech-tag tech-text">CRDT</span>
                        <span class="tech-tag tech-text">WebSockets</span>
                        <span class="tech-tag tech-text">AWS</span>
                    </div>
                    <a href="https://github.com/sabarishreddy99/CodeCollab" class="project-github" target="_blank">
                        <i class="fab fa-github"></i>
                        View on GitHub
                    </a>
                </div>
                
                <div class="project-card">
                    <h3 class="project-name project-title">BlockTalks Network</h3>
                    <p class="project-description">Neighborhood messaging portal built with Django and PostgreSQL, ranked top 5 in class</p>
                    <div class="project-tech">
                        <span class="tech-tag tech-text">Django</span>
                        <span class="tech-tag tech-text">PostgreSQL</span>
                        <span class="tech-tag tech-text">JavaScript</span>
                    </div>
                    <a href="https://github.com/ManaliTanna/PDS_project2" class="project-github" target="_blank">
                        <i class="fab fa-github"></i>
                        View on GitHub
                    </a>
                </div>
            </div>
        `;
    }

    generateSkillsUI() {
        return `
            <div class="skills-ui">
                <div class="skill-category">
                    <h3 class="skill-category-title">
                        <i class="fas fa-code"></i>
                        Programming Languages
                    </h3>
                    <div class="skills-list">
                        <span class="skill-item skill-name">Python</span>
                        <span class="skill-item skill-name">Java</span>
                        <span class="skill-item skill-name">C++</span>
                        <span class="skill-item skill-name">C</span>
                        <span class="skill-item skill-name">JavaScript</span>
                        <span class="skill-item skill-name">R</span>
                        <span class="skill-item skill-name">MATLAB</span>
                    </div>
                </div>
                
                <div class="skill-category">
                    <h3 class="skill-category-title">
                        <i class="fas fa-brain"></i>
                        AI & Machine Learning
                    </h3>
                    <div class="skills-list">
                        <span class="skill-item skill-name">PyTorch</span>
                        <span class="skill-item skill-name">TensorFlow</span>
                        <span class="skill-item skill-name">LangChain</span>
                        <span class="skill-item skill-name">ResNet</span>
                        <span class="skill-item skill-name">XGBoost</span>
                        <span class="skill-item skill-name">Hadoop</span>
                        <span class="skill-item skill-name">Spark</span>
                    </div>
                </div>
                
                <div class="skill-category">
                    <h3 class="skill-category-title">
                        <i class="fas fa-tools"></i>
                        Tools & Technologies
                    </h3>
                    <div class="skills-list">
                        <span class="skill-item skill-name">GitHub</span>
                        <span class="skill-item skill-name">Jenkins</span>
                        <span class="skill-item skill-name">Docker</span>
                        <span class="skill-item skill-name">AWS</span>
                        <span class="skill-item skill-name">PostgreSQL</span>
                        <span class="skill-item skill-name">Jira</span>
                        <span class="skill-item skill-name">VS Code</span>
                    </div>
                </div>
            </div>
        `;
    }

    generateContactUI() {
        return `
            <div class="contact-ui">
                <div class="contact-info">
                    <div class="contact-item">
                        <div class="contact-icon">
                            <i class="fas fa-envelope"></i>
                        </div>
                        <div class="contact-details">
                            <h3>Email</h3>
                            <a href="mailto:ps4896@nyu.edu" class="contact-link">ps4896@nyu.edu</a>
                        </div>
                    </div>
                    
                    <div class="contact-item">
                        <div class="contact-icon">
                            <i class="fas fa-phone"></i>
                        </div>
                        <div class="contact-details">
                            <h3>Phone</h3>
                            <a href="tel:+19296876709" class="contact-link">+1 (929) 687-6709</a>
                        </div>
                    </div>
                    
                    <div class="contact-item">
                        <div class="contact-icon">
                            <i class="fab fa-github"></i>
                        </div>
                        <div class="contact-details">
                            <h3>GitHub</h3>
                            <a href="https://github.com/Pratham-Shah" target="_blank" class="contact-link">github.com/Pratham-Shah</a>
                        </div>
                    </div>
                    
                    <div class="contact-item">
                        <div class="contact-icon">
                            <i class="fab fa-linkedin"></i>
                        </div>
                        <div class="contact-details">
                            <h3>LinkedIn</h3>
                            <a href="https://linkedin.com/in/pratham-shah-" target="_blank" class="contact-link">linkedin.com/in/pratham-shah-</a>
                        </div>
                    </div>
                    
                    <div class="contact-item">
                        <div class="contact-icon">
                            <i class="fas fa-file-pdf"></i>
                        </div>
                        <div class="contact-details">
                            <h3>Resume</h3>
                            <a href="../Pratham_Shah_Resume.pdf" target="_blank" class="contact-link download-link">
                                <i class="fas fa-download"></i>
                                Download Resume
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }



    setupWindowControls() {
        document.querySelector('.control.close').addEventListener('click', () => {
            this.showCloseDialog();
        });

        document.querySelector('.control.minimize').addEventListener('click', () => {
            this.minimizeWindow();
        });

        document.querySelector('.control.maximize').addEventListener('click', () => {
            this.maximizeWindow();
        });
    }

    showCloseDialog() {
        const dialog = document.createElement('div');
        dialog.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: var(--bg-secondary);
            border: 1px solid var(--border-color);
            padding: 2rem;
            border-radius: 8px;
            z-index: 1000;
            text-align: center;
        `;
        
        dialog.innerHTML = `
            <h3 style="margin-bottom: 1rem; color: var(--text-primary);">Close Portfolio?</h3>
            <p style="margin-bottom: 1.5rem; color: var(--text-muted);">Are you sure you want to close the portfolio?</p>
            <div style="display: flex; gap: 1rem; justify-content: center;">
                <button id="cancel-close" style="padding: 0.5rem 1rem; background: var(--bg-quaternary); border: 1px solid var(--border-color); color: var(--text-primary); border-radius: 4px; cursor: pointer;">Cancel</button>
                <button id="confirm-close" style="padding: 0.5rem 1rem; background: var(--accent-red); border: none; color: white; border-radius: 4px; cursor: pointer;">Close</button>
            </div>
        `;
        
        document.body.appendChild(dialog);
        
        document.getElementById('cancel-close').addEventListener('click', () => {
            document.body.removeChild(dialog);
        });
        
        document.getElementById('confirm-close').addEventListener('click', () => {
            window.close();
        });
    }

    minimizeWindow() {
        document.body.style.transform = 'scale(0.1)';
        document.body.style.opacity = '0';
        setTimeout(() => {
            document.body.style.transform = 'scale(1)';
            document.body.style.opacity = '1';
        }, 300);
    }

    maximizeWindow() {
        if (document.fullscreenElement) {
            document.exitFullscreen();
        } else {
            document.documentElement.requestFullscreen();
        }
    }

    setupTypingEffects() {
        // Add typing effect to code lines
        const codeLines = document.querySelectorAll('.code-line');
        codeLines.forEach((line, index) => {
            line.style.opacity = '0';
            setTimeout(() => {
                line.style.transition = 'opacity 0.3s ease';
                line.style.opacity = '1';
            }, index * 50);
        });
    }

    setupHoverEffects() {
        // Add hover effects for code elements
        const codeElements = document.querySelectorAll('.keyword, .variable, .string, .comment');
        codeElements.forEach(element => {
            element.addEventListener('mouseenter', () => {
                element.style.textShadow = '0 0 8px currentColor';
            });
            
            element.addEventListener('mouseleave', () => {
                element.style.textShadow = 'none';
            });
        });
    }
}

// Initialize the portfolio when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new CodeEditorPortfolio();
});

// Add some realistic IDE behaviors
document.addEventListener('keydown', (e) => {
    // Ctrl+S to save (show notification)
    if (e.ctrlKey && e.key === 's') {
        e.preventDefault();
        showNotification('Portfolio saved successfully!', 'success');
    }
    
    // Ctrl+F to find
    if (e.ctrlKey && e.key === 'f') {
        e.preventDefault();
        showNotification('Find functionality activated', 'info');
    }
    
    // Ctrl+Shift+P for command palette
    if (e.ctrlKey && e.shiftKey && e.key === 'P') {
        e.preventDefault();
        showNotification('Command palette opened', 'info');
    }
});

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--bg-secondary);
        border: 1px solid var(--border-color);
        padding: 1rem;
        border-radius: 4px;
        color: var(--text-primary);
        z-index: 1000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add realistic cursor movement
document.addEventListener('click', (e) => {
    if (e.target.closest('.code-content')) {
        const cursor = document.createElement('div');
        cursor.style.cssText = `
            position: absolute;
            width: 2px;
            height: 1.5rem;
            background: var(--accent-blue);
            animation: blink 1s infinite;
            pointer-events: none;
            z-index: 10;
        `;
        
        cursor.style.left = e.pageX + 'px';
        cursor.style.top = e.pageY + 'px';
        
        document.body.appendChild(cursor);
        
        setTimeout(() => {
            document.body.removeChild(cursor);
        }, 2000);
    }
});

// Add file system simulation
class FileSystem {
    constructor() {
        this.files = {
            'profile.js': 'Profile information',
            'experience.js': 'Work experience data',
            'projects.js': 'Project portfolio',
            'skills.js': 'Technical skills',
            'contact.js': 'Contact information'
        };
    }
    
    readFile(filename) {
        return this.files[filename] || 'File not found';
    }
    
    writeFile(filename, content) {
        this.files[filename] = content;
        return 'File saved successfully';
    }
}

// Initialize file system
const fileSystem = new FileSystem();
