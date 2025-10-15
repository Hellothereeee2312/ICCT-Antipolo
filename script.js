// DOM Elements
const DOM = {
    loginPage: document.getElementById('login-page'),
    dashboard: document.getElementById('dashboard'),
    loginForm: document.getElementById('login-form'),
    studentId: document.getElementById('student-id'),
    password: document.getElementById('password'),
    darkModeToggle: document.getElementById('dark-mode-toggle'),
    navLinks: document.querySelectorAll('.nav-link'),
    pages: document.querySelectorAll('.page'),
    mobileMenuBtn: document.getElementById('mobile-menu-btn'),
    mobileNav: document.getElementById('mobile-nav'),
    accordionHeaders: document.querySelectorAll('.accordion-header'),
    subjectCards: document.querySelectorAll('.subject-card'),
    subjectModal: document.getElementById('subject-modal'),
    modalClose: document.getElementById('modal-close'),
    modalContent: document.getElementById('modal-content'),
    modalSubjectTitle: document.getElementById('modal-subject-title'),
    supportForm: document.getElementById('support-form'),
    messageModal: document.getElementById('message-modal'),
    messageModalClose: document.getElementById('message-modal-close'),
    messageOkBtn: document.getElementById('message-ok-btn'),
    faqItems: document.querySelectorAll('.faq-item'),
    editProfileBtn: document.getElementById('edit-profile-btn'),
    changePasswordBtn: document.getElementById('change-password-btn'),
    notificationIcon: document.querySelector('.notification'),
    payNowBtn: document.getElementById('pay-now-btn'),
    sendMessageBtn: document.querySelector('#support-form .btn-primary'),
    // Academics elements
    addSubjectBtn: document.getElementById('add-subject-btn'),
    viewOfferingsBtn: document.getElementById('view-offerings-btn'),
    finalizeEnrollmentBtn: document.getElementById('finalize-enrollment-btn'),
    saveDraftBtn: document.getElementById('save-draft-btn'),
    downloadReportBtn: document.getElementById('download-report-btn'),
    // Schedule elements
    downloadScheduleBtn: document.getElementById('download-schedule-btn'),
    syncCalendarBtn: document.getElementById('sync-calendar-btn'),
    // Document elements
    documentRequestBtns: document.querySelectorAll('.document-request-btn')
};

// State Management
const State = {
    currentPage: 'dashboard-page',
    darkMode: localStorage.getItem('darkMode') === 'true',
    mobileMenuOpen: false,
    currentUser: null
};

// Utility Functions
const Utils = {
    // Safe DOM query helper
    $: (selector) => document.querySelector(selector),
    $$: (selector) => document.querySelectorAll(selector),
    
    // Animation helper
    animate: (element, animation, duration = 300) => {
        element.style.animation = `${animation} ${duration}ms ease`;
        setTimeout(() => element.style.animation = '', duration);
    },
    
    // Local storage helpers
    saveToStorage: (key, value) => localStorage.setItem(key, JSON.stringify(value)),
    getFromStorage: (key, defaultValue = null) => {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : defaultValue;
    },
    
    // Form validation helper
    validateForm: (formData) => {
        const errors = {};
        Object.entries(formData).forEach(([key, value]) => {
            if (!value || value.trim() === '') {
                errors[key] = `${key} is required`;
            }
        });
        return { isValid: Object.keys(errors).length === 0, errors };
    },
    
    // Format date
    formatDate: (date) => {
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    },
    
    // Debounce function
    debounce: (func, wait) => {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
};

// Authentication Module
const Auth = {
    login: (credentials) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                // Accept any non-empty credentials for demo
                const isValid = credentials.studentId && credentials.studentId.trim() !== '' && 
                               credentials.password && credentials.password.trim() !== '';
                
                resolve({ 
                    success: isValid, 
                    user: isValid ? { 
                        name: 'John Vhincent Mark Reyes',
                        id: '2021-00123',
                        avatar: 'JM',
                        email: 'jvmark.reyes@student.edu',
                        course: 'BS Information Technology',
                        section: 'LFAU411A075'
                    } : null,
                    message: isValid ? 'Login successful' : 'Please enter both student ID and password'
                });
            }, 800);
        });
    },
    
    logout: () => {
        // Show logout confirmation
        const modalContent = `
            <div class="modal-header">
                <div class="modal-title">Logout</div>
                <button class="modal-close" onclick="Modal.close(Auth.logoutModal)">&times;</button>
            </div>
            <div style="padding: 1.5rem; text-align: center;">
                <i class="fas fa-sign-out-alt" style="font-size: 3rem; color: var(--primary); margin-bottom: 1rem;"></i>
                <h3 style="margin-bottom: 1rem;">Are you sure you want to logout?</h3>
                <p style="color: var(--text-light); margin-bottom: 2rem;">You will need to login again to access your dashboard.</p>
                <div style="display: flex; gap: 1rem;">
                    <button class="btn btn-secondary" onclick="Modal.close(Auth.logoutModal)" style="flex: 1;">Cancel</button>
                    <button class="btn btn-primary" onclick="Auth.confirmLogout()" style="flex: 1;">Yes, Logout</button>
                </div>
            </div>
        `;
        
        Auth.createLogoutModal(modalContent);
        Modal.open(Auth.logoutModal);
    },
    
    confirmLogout: () => {
        // Show loading state
        const confirmBtn = Auth.logoutModal.querySelector('.btn-primary');
        const originalText = confirmBtn.innerHTML;
        confirmBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Logging out...';
        confirmBtn.disabled = true;
        
        setTimeout(() => {
            // Perform logout
            DOM.loginPage.style.display = 'flex';
            DOM.dashboard.style.display = 'none';
            DOM.loginForm.reset();
            State.currentPage = 'dashboard-page';
            State.currentUser = null;
            Navigation.showPage('dashboard-page');
            
            // Close modal
            Modal.close(Auth.logoutModal);
            
            // Show logout success message
            const logoutMessage = document.createElement('div');
            logoutMessage.style.cssText = `
                position: fixed;
                top: 20px;
                left: 50%;
                transform: translateX(-50%);
                background: var(--success);
                color: white;
                padding: 1rem 2rem;
                border-radius: 8px;
                box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                z-index: 10000;
                text-align: center;
            `;
            logoutMessage.innerHTML = '<i class="fas fa-check-circle"></i> Logged out successfully!';
            document.body.appendChild(logoutMessage);
            
            setTimeout(() => {
                logoutMessage.remove();
            }, 3000);
        }, 1000);
    },
    
    createLogoutModal: (content) => {
        // Remove existing modal if any
        const existingModal = document.getElementById('logout-modal');
        if (existingModal) {
            existingModal.remove();
        }
        
        // Create new modal
        const modal = document.createElement('div');
        modal.id = 'logout-modal';
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content" style="max-width: 400px;">
                ${content}
            </div>
        `;
        document.body.appendChild(modal);
        
        // Store reference
        Auth.logoutModal = modal;
        
        // Add outside click handler
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                Modal.close(modal);
            }
        });
        
        return modal;
    },
    
    getCurrentUser: () => {
        return State.currentUser;
    }
};

// Theme Management
const Theme = {
    init: () => {
        if (State.darkMode) {
            document.body.classList.add('dark-mode');
            Theme.updateDarkModeIcon(true);
        }
    },
    
    toggle: () => {
        State.darkMode = !State.darkMode;
        document.body.classList.toggle('dark-mode');
        Theme.updateDarkModeIcon(State.darkMode);
        Utils.saveToStorage('darkMode', State.darkMode);
    },
    
    updateDarkModeIcon: (isDark) => {
        const icon = DOM.darkModeToggle.querySelector('i');
        if (icon) {
            icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
        }
    },
    
    isDarkMode: () => {
        return State.darkMode;
    }
};

// Navigation Management
const Navigation = {
    init: () => {
        DOM.navLinks.forEach(link => {
            link.addEventListener('click', (e) => Navigation.handleNavClick(e, link));
        });
        
        // Add logout button to navigation
        Navigation.addLogoutButton();
        
        // Initialize mobile navigation
        Navigation.createMobileNav();
    },
    
    createMobileNav: () => {
    // Check if mobile nav already exists
    if (document.getElementById('mobile-nav')) return;
    
    // Create mobile navigation
    const mobileNav = document.createElement('div');
    mobileNav.id = 'mobile-nav';
    mobileNav.className = 'mobile-nav';
    
    // Add navigation links - match the actual pages in your HTML
    const navItems = [
        { page: 'dashboard-page', text: 'Dashboard', icon: 'fas fa-tachometer-alt' },
        { page: 'academics-page', text: 'Academics', icon: 'fas fa-book' },
        { page: 'profile-page', text: 'Profile', icon: 'fas fa-user' },
        { page: 'announcements-page', text: 'Announcements', icon: 'fas fa-bullhorn' },
        { page: 'finance-page', text: 'Finance', icon: 'fas fa-money-bill' },
        { page: 'schedule-page', text: 'Schedule', icon: 'fas fa-calendar' },
        { page: 'documents-page', text: 'Documents', icon: 'fas fa-file' },
        { page: 'help-page', text: 'Help', icon: 'fas fa-question-circle' }
    ];
    
    navItems.forEach(item => {
        const link = document.createElement('a');
        link.href = '#';
        link.className = `nav-link ${item.page === 'dashboard-page' ? 'active' : ''}`;
        link.setAttribute('data-page', item.page);
        link.innerHTML = `
            <i class="${item.icon}"></i>
            <span>${item.text}</span>
        `;
        
        link.addEventListener('click', (e) => {
            e.preventDefault();
            Navigation.handleNavClick(e, link);
        });
        
        mobileNav.appendChild(link);
    });
    
    // Add logout button to mobile nav
    Navigation.addLogoutToMobileNav();
    
    // Add to DOM
    document.querySelector('.dashboard').appendChild(mobileNav);
    
    // Update reference
    DOM.mobileNav = mobileNav;
},
    
    addLogoutButton: () => {
        // Check if logout button already exists
        if (document.querySelector('.logout-btn')) return;
        
        // Create logout button
        const logoutBtn = document.createElement('button');
        logoutBtn.className = 'logout-btn';
        logoutBtn.innerHTML = '<i class="fas fa-sign-out-alt"></i> Logout';
        logoutBtn.style.cssText = `
            background: rgba(178, 34, 34, 0.1);
            color: var(--danger);
            border: 1px solid rgba(178, 34, 34, 0.3);
            padding: 0.5rem 1rem;
            border-radius: 6px;
            cursor: pointer;
            font-size: 0.9rem;
            font-weight: 500;
            transition: var(--transition);
            display: flex;
            align-items: center;
            gap: 0.5rem;
            margin-left: 1rem;
        `;
        
        // Add hover effects
        logoutBtn.addEventListener('mouseenter', () => {
            logoutBtn.style.background = 'rgba(178, 34, 34, 0.2)';
            logoutBtn.style.transform = 'translateY(-1px)';
        });
        
        logoutBtn.addEventListener('mouseleave', () => {
            logoutBtn.style.background = 'rgba(178, 34, 34, 0.1)';
            logoutBtn.style.transform = 'translateY(0)';
        });
        
        // Add click event
        logoutBtn.addEventListener('click', Auth.logout);
        
        // Add to navigation
        const navRight = document.querySelector('.nav-right');
        if (navRight) {
            navRight.appendChild(logoutBtn);
        }
        
        // Also add to mobile navigation if it exists
        Navigation.addLogoutToMobileNav();
    },
    
    addLogoutToMobileNav: () => {
        const mobileNav = document.querySelector('.mobile-nav');
        if (mobileNav && !mobileNav.querySelector('.logout-btn')) {
            const logoutLink = document.createElement('a');
            logoutLink.className = 'logout-btn';
            logoutLink.href = '#';
            logoutLink.innerHTML = '<i class="fas fa-sign-out-alt"></i> Logout';
            logoutLink.style.color = 'var(--danger)';
            mobileNav.appendChild(logoutLink);
            
            logoutLink.addEventListener('click', (e) => {
                e.preventDefault();
                Auth.logout();
                Navigation.closeMobileMenu();
            });
        }
    },
    
    handleNavClick: (e, link) => {
        e.preventDefault();
        const targetPage = link.getAttribute('data-page');
        
        Navigation.setActiveNavLink(link);
        Navigation.showPage(targetPage);
        Navigation.closeMobileMenu();
    },
    
    setActiveNavLink: (activeLink) => {
        DOM.navLinks.forEach(nav => nav.classList.remove('active'));
        activeLink.classList.add('active');
        
        // Also update mobile nav
        const mobileLinks = document.querySelectorAll('.mobile-nav .nav-link');
        mobileLinks.forEach(nav => nav.classList.remove('active'));
        const mobileActiveLink = document.querySelector(`.mobile-nav .nav-link[data-page="${activeLink.getAttribute('data-page')}"]`);
        if (mobileActiveLink) {
            mobileActiveLink.classList.add('active');
        }
    },
    
    showPage: (pageId) => {
        DOM.pages.forEach(page => page.classList.remove('active'));
        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.classList.add('active');
            State.currentPage = pageId;
            Utils.animate(targetPage, 'fadeIn');
            
            // Update browser history
            history.pushState({ page: pageId }, '', `#${pageId}`);
        }
    },
    
    toggleMobileMenu: () => {
        State.mobileMenuOpen = !State.mobileMenuOpen;
        if (DOM.mobileNav) {
            DOM.mobileNav.classList.toggle('active');
        }
    },
    
    closeMobileMenu: () => {
        State.mobileMenuOpen = false;
        if (DOM.mobileNav) {
            DOM.mobileNav.classList.remove('active');
        }
    },
    
    // Handle browser back/forward buttons
    handlePopState: (event) => {
        if (event.state && event.state.page) {
            Navigation.showPage(event.state.page);
        }
    }
};

// Modal Management
const Modal = {
    open: (modalElement) => {
        if (modalElement) {
            modalElement.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    },
    
    close: (modalElement) => {
        if (modalElement) {
            modalElement.classList.remove('active');
            document.body.style.overflow = '';
        }
    },
    
    closeAll: () => {
        document.querySelectorAll('.modal').forEach(modal => Modal.close(modal));
    },
    
    handleOutsideClick: (e, modalElement) => {
        if (e.target === modalElement) {
            Modal.close(modalElement);
        }
    },
    
    // Open modal with content
    openWithContent: (modalElement, content) => {
        if (modalElement && content) {
            const contentElement = modalElement.querySelector('.modal-content');
            if (contentElement) {
                contentElement.innerHTML = content;
            }
            Modal.open(modalElement);
        }
    }
};

// Enrollment Management
const EnrollmentManager = {
    enrolledSubjects: [
        { code: 'LFAU411A075', name: 'Web Development', units: 3, professor: 'Prof. Rodriguez', schedule: 'Mon, 9:00 AM - 11:00 AM' },
        { code: 'LFAU411B076', name: 'Database Management', units: 3, professor: 'Prof. Santos', schedule: 'Tue, 1:00 PM - 3:00 PM' },
        { code: 'LFAU411C077', name: 'Software Engineering', units: 3, professor: 'Prof. Garcia', schedule: 'Wed, 10:00 AM - 12:00 PM' },
        { code: 'LFAU411D078', name: 'Mobile Application Development', units: 3, professor: 'Prof. Lim', schedule: 'Thu, 2:00 PM - 4:00 PM' }
    ],
    
    availableCourses: [
        { code: 'LFAU411E079', name: 'Network Security', units: 3, professor: 'Prof. Cruz', schedule: 'Mon, 1:00 PM - 3:00 PM', room: 'Lab 201' },
        { code: 'LFAU411F080', name: 'Cloud Computing', units: 3, professor: 'Prof. Reyes', schedule: 'Tue, 9:00 AM - 11:00 AM', room: 'Lab 305' },
        { code: 'LFAU411G081', name: 'Artificial Intelligence', units: 3, professor: 'Prof. Tan', schedule: 'Wed, 2:00 PM - 4:00 PM', room: 'Room 402' },
        { code: 'LFAU411H082', name: 'Data Analytics', units: 3, professor: 'Prof. Lopez', schedule: 'Thu, 10:00 AM - 12:00 PM', room: 'Lab 315' }
    ],
    
    init: () => {
        // Add event listeners for enrollment page
        EnrollmentManager.addEventListeners();
        EnrollmentManager.updateEnrollmentSummary();
        
        // Load any saved draft
        EnrollmentManager.loadDraft();
    },
    
    addEventListeners: () => {
        // Add subject button
        if (DOM.addSubjectBtn) {
            DOM.addSubjectBtn.addEventListener('click', EnrollmentManager.showCourseOfferings);
        }
        
        // View offerings button
        if (DOM.viewOfferingsBtn) {
            DOM.viewOfferingsBtn.addEventListener('click', EnrollmentManager.showCourseOfferings);
        }
        
        // Finalize enrollment button
        if (DOM.finalizeEnrollmentBtn) {
            DOM.finalizeEnrollmentBtn.addEventListener('click', EnrollmentManager.finalizeEnrollment);
        }
        
        // Save draft button
        if (DOM.saveDraftBtn) {
            DOM.saveDraftBtn.addEventListener('click', EnrollmentManager.saveDraft);
        }
        
        // Remove subject buttons
        document.addEventListener('click', (e) => {
            if (e.target.closest('.btn-remove')) {
                const subjectCode = e.target.closest('.btn-remove').getAttribute('data-subject');
                EnrollmentManager.removeSubject(subjectCode);
            }
        });
    },
    
    showCourseOfferings: () => {
        const modalContent = `
            <div class="modal-header">
                <div class="modal-title">Available Courses</div>
                <button class="modal-close" onclick="Modal.close(EnrollmentManager.courseModal)">&times;</button>
            </div>
            <div style="padding: 1rem;">
                <p style="margin-bottom: 1rem; color: var(--text-light);">Select courses to add to your enrollment:</p>
                <div class="course-offerings">
                    ${EnrollmentManager.createCourseCards()}
                </div>
                <div style="margin-top: 1.5rem; display: flex; gap: 1rem;">
                    <button class="btn btn-secondary" onclick="Modal.close(EnrollmentManager.courseModal)" style="flex: 1;">Cancel</button>
                    <button class="btn btn-primary" onclick="EnrollmentManager.addSelectedCourses()" style="flex: 1;">Add Selected Courses</button>
                </div>
            </div>
        `;
        
        EnrollmentManager.createCourseModal(modalContent);
        Modal.open(EnrollmentManager.courseModal);
    },
    
    createCourseCards: () => {
        return EnrollmentManager.availableCourses.map(course => {
            const isEnrolled = EnrollmentManager.enrolledSubjects.some(subject => subject.code === course.code);
            return `
                <div class="course-card ${isEnrolled ? 'selected' : ''}" data-code="${course.code}">
                    <div class="course-code">${course.code}</div>
                    <div class="course-name">${course.name}</div>
                    <div class="course-details">${course.professor} | ${course.room}</div>
                    <div class="course-schedule">${course.schedule}</div>
                    <div class="course-units">${course.units} Units</div>
                    ${!isEnrolled ? `
                        <div class="course-actions">
                            <button class="btn btn-primary" onclick="EnrollmentManager.selectCourse('${course.code}')" style="padding: 0.3rem 0.8rem; font-size: 0.8rem;">Select</button>
                        </div>
                    ` : `
                        <div class="course-actions">
                            <span style="color: var(--success); font-size: 0.8rem; font-weight: 500;">Already Enrolled</span>
                        </div>
                    `}
                </div>
            `;
        }).join('');
    },
    
    selectCourse: (courseCode) => {
        const courseCard = document.querySelector(`.course-card[data-code="${courseCode}"]`);
        if (courseCard) {
            courseCard.classList.toggle('selected');
        }
    },
    
    addSelectedCourses: () => {
        const selectedCards = document.querySelectorAll('.course-card.selected');
        let addedCount = 0;
        
        selectedCards.forEach(card => {
            const courseCode = card.getAttribute('data-code');
            const course = EnrollmentManager.availableCourses.find(c => c.code === courseCode);
            
            if (course && !EnrollmentManager.enrolledSubjects.some(subject => subject.code === courseCode)) {
                EnrollmentManager.enrolledSubjects.push(course);
                addedCount++;
            }
        });
        
        EnrollmentManager.updateEnrollmentList();
        EnrollmentManager.updateEnrollmentSummary();
        Modal.close(EnrollmentManager.courseModal);
        
        // Show success notification
        if (addedCount > 0) {
            NotificationManager.addNotification({
                type: 'success',
                message: `${addedCount} course${addedCount > 1 ? 's' : ''} added to your enrollment!`,
                date: new Date().toISOString()
            });
        }
    },
    
    createCourseModal: (content) => {
        // Remove existing modal if any
        const existingModal = document.getElementById('course-modal');
        if (existingModal) {
            existingModal.remove();
        }
        
        // Create new modal
        const modal = document.createElement('div');
        modal.id = 'course-modal';
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content" style="max-width: 800px; max-height: 90vh;">
                ${content}
            </div>
        `;
        document.body.appendChild(modal);
        
        // Store reference
        EnrollmentManager.courseModal = modal;
        
        // Add outside click handler
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                Modal.close(modal);
            }
        });
        
        return modal;
    },
    
    updateEnrollmentList: () => {
        const enrollmentList = document.querySelector('.enrollment-list');
        if (enrollmentList) {
            enrollmentList.innerHTML = EnrollmentManager.createEnrollmentList();
        }
    },
    
    createEnrollmentList: () => {
        return EnrollmentManager.enrolledSubjects.map(subject => `
            <div class="list-item">
                <div class="list-item-content">
                    <h4>${subject.code} - ${subject.name}</h4>
                    <p>${subject.units} Units | ${subject.professor} | ${subject.schedule}</p>
                </div>
                <div class="list-item-meta">
                    <div class="date">Added ${new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</div>
                    <button class="btn-remove" data-subject="${subject.code}">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            </div>
        `).join('');
    },
    
    removeSubject: (subjectCode) => {
        EnrollmentManager.enrolledSubjects = EnrollmentManager.enrolledSubjects.filter(
            subject => subject.code !== subjectCode
        );
        
        EnrollmentManager.updateEnrollmentList();
        EnrollmentManager.updateEnrollmentSummary();
        
        // Show notification
        NotificationManager.addNotification({
            type: 'info',
            message: 'Subject removed from enrollment',
            date: new Date().toISOString()
        });
    },
    
    updateEnrollmentSummary: () => {
        const totalUnits = EnrollmentManager.enrolledSubjects.reduce((sum, subject) => sum + subject.units, 0);
        const totalSubjects = EnrollmentManager.enrolledSubjects.length;
        const estimatedTuition = totalUnits * 2500; // Assuming ₱2,500 per unit
        
        // Update summary values
        const unitsElement = document.querySelector('.summary-item:nth-child(1) .summary-value');
        const subjectsElement = document.querySelector('.summary-item:nth-child(2) .summary-value');
        const tuitionElement = document.querySelector('.summary-item:nth-child(3) .summary-value');
        
        if (unitsElement) unitsElement.textContent = totalUnits;
        if (subjectsElement) subjectsElement.textContent = totalSubjects;
        if (tuitionElement) tuitionElement.textContent = `₱${estimatedTuition.toLocaleString()}`;
    },
    
    finalizeEnrollment: () => {
        if (EnrollmentManager.enrolledSubjects.length === 0) {
            alert('Please add at least one subject before finalizing enrollment.');
            return;
        }
        
        const modalContent = `
            <div class="modal-header">
                <div class="modal-title">Finalize Enrollment</div>
                <button class="modal-close" onclick="Modal.close(EnrollmentManager.finalizeModal)">&times;</button>
            </div>
            <div style="padding: 1.5rem;">
                <div class="enrollment-summary" style="margin-bottom: 1.5rem;">
                    <h4 style="margin-bottom: 1rem;">Enrollment Summary</h4>
                    <div class="summary-item">
                        <div class="summary-label">Total Subjects</div>
                        <div class="summary-value">${EnrollmentManager.enrolledSubjects.length}</div>
                    </div>
                    <div class="summary-item">
                        <div class="summary-label">Total Units</div>
                        <div class="summary-value">${EnrollmentManager.enrolledSubjects.reduce((sum, subject) => sum + subject.units, 0)}</div>
                    </div>
                    <div class="summary-item">
                        <div class="summary-label">Estimated Tuition</div>
                        <div class="summary-value">₱${(EnrollmentManager.enrolledSubjects.reduce((sum, subject) => sum + subject.units, 0) * 2500).toLocaleString()}</div>
                    </div>
                </div>
                <p style="color: var(--text-light); margin-bottom: 1.5rem;">
                    By finalizing your enrollment, you agree to the tuition fees and schedule. This action cannot be undone.
                </p>
                <div style="display: flex; gap: 1rem;">
                    <button class="btn btn-secondary" onclick="Modal.close(EnrollmentManager.finalizeModal)" style="flex: 1;">Cancel</button>
                    <button class="btn btn-primary" onclick="EnrollmentManager.confirmFinalize()" style="flex: 1;">Confirm Enrollment</button>
                </div>
            </div>
        `;
        
        EnrollmentManager.createFinalizeModal(modalContent);
        Modal.open(EnrollmentManager.finalizeModal);
    },
    
    confirmFinalize: () => {
        const confirmBtn = EnrollmentManager.finalizeModal.querySelector('.btn-primary');
        const originalText = confirmBtn.innerHTML;
        
        confirmBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
        confirmBtn.disabled = true;
        
        setTimeout(() => {
            // Simulate enrollment processing
            EnrollmentManager.showEnrollmentSuccess();
            Modal.close(EnrollmentManager.finalizeModal);
            
            // Update dashboard with new enrollment info
            EnrollmentManager.updateDashboardAfterEnrollment();
            
            // Show success notification
            NotificationManager.addNotification({
                type: 'success',
                message: 'Enrollment finalized successfully!',
                date: new Date().toISOString()
            });
        }, 2000);
    },
    
    showEnrollmentSuccess: () => {
        const modalContent = `
            <div class="modal-header">
                <div class="modal-title">Enrollment Successful</div>
                <button class="modal-close" onclick="Modal.close(EnrollmentManager.successModal)">&times;</button>
            </div>
            <div class="enrollment-success">
                <i class="fas fa-check-circle"></i>
                <h3>Enrollment Completed!</h3>
                <p>Your enrollment for the upcoming semester has been successfully processed.</p>
                <p style="margin-top: 1rem; color: var(--text-light);">
                    You are now enrolled in ${EnrollmentManager.enrolledSubjects.length} subjects with a total of 
                    ${EnrollmentManager.enrolledSubjects.reduce((sum, subject) => sum + subject.units, 0)} units.
                </p>
                <button class="btn btn-primary" onclick="Modal.close(EnrollmentManager.successModal)" style="margin-top: 1.5rem; width: 100%;">Continue</button>
            </div>
        `;
        
        EnrollmentManager.createSuccessModal(modalContent);
        Modal.open(EnrollmentManager.successModal);
    },
    
    createFinalizeModal: (content) => {
        const existingModal = document.getElementById('finalize-modal');
        if (existingModal) existingModal.remove();
        
        const modal = document.createElement('div');
        modal.id = 'finalize-modal';
        modal.className = 'modal';
        modal.innerHTML = `<div class="modal-content">${content}</div>`;
        document.body.appendChild(modal);
        
        EnrollmentManager.finalizeModal = modal;
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) Modal.close(modal);
        });
        
        return modal;
    },
    
    createSuccessModal: (content) => {
        const existingModal = document.getElementById('enrollment-success-modal');
        if (existingModal) existingModal.remove();
        
        const modal = document.createElement('div');
        modal.id = 'enrollment-success-modal';
        modal.className = 'modal';
        modal.innerHTML = `<div class="modal-content" style="max-width: 500px;">${content}</div>`;
        document.body.appendChild(modal);
        
        EnrollmentManager.successModal = modal;
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) Modal.close(modal);
        });
        
        return modal;
    },
    
    saveDraft: () => {
        // Save enrollment draft to localStorage
        Utils.saveToStorage('enrollmentDraft', EnrollmentManager.enrolledSubjects);
        
        // Show success notification
        NotificationManager.addNotification({
            type: 'success',
            message: 'Enrollment draft saved successfully!',
            date: new Date().toISOString()
        });
        
        // Visual feedback
        const saveBtn = document.getElementById('save-draft-btn');
        const originalText = saveBtn.innerHTML;
        saveBtn.innerHTML = '<i class="fas fa-check"></i> Saved!';
        Utils.animate(saveBtn, 'pulse');
        
        setTimeout(() => {
            saveBtn.innerHTML = originalText;
        }, 2000);
    },
    
    updateDashboardAfterEnrollment: () => {
        // Update dashboard cards with new enrollment info
        const enrolledSubjectsCard = document.querySelector('.card:nth-child(3) .card-value');
        const totalUnitsCard = document.querySelector('.card:nth-child(4) .card-value');
        
        if (enrolledSubjectsCard) {
            enrolledSubjectsCard.textContent = EnrollmentManager.enrolledSubjects.length;
        }
        
        if (totalUnitsCard) {
            totalUnitsCard.textContent = EnrollmentManager.enrolledSubjects.reduce((sum, subject) => sum + subject.units, 0);
        }
    },
    
    loadDraft: () => {
        const draft = Utils.getFromStorage('enrollmentDraft', []);
        if (draft.length > 0) {
            EnrollmentManager.enrolledSubjects = draft;
            EnrollmentManager.updateEnrollmentList();
            EnrollmentManager.updateEnrollmentSummary();
        }
    }
};

// Subject Management
const SubjectManager = {
    init: () => {
        DOM.subjectCards.forEach(card => {
            card.addEventListener('click', () => SubjectManager.openSubjectModal(card));
        });
    },
    
    openSubjectModal: (card) => {
        const subjectData = SubjectManager.extractSubjectData(card);
        SubjectManager.populateModal(subjectData);
        Modal.open(DOM.subjectModal);
    },
    
    extractSubjectData: (card) => {
        const details = card.querySelectorAll('.subject-detail');
        return {
            code: card.getAttribute('data-subject') || 'N/A',
            name: card.querySelector('.subject-name')?.textContent || 'Unknown Subject',
            professor: details[0]?.querySelector('span')?.textContent || 'Not assigned',
            schedule: details[1]?.querySelector('span')?.textContent || 'Schedule TBA',
            room: details[2]?.querySelector('span')?.textContent || 'Room TBA',
            units: details[3]?.querySelector('span')?.textContent || '0 Units'
        };
    },
    
    populateModal: (subject) => {
        if (DOM.modalSubjectTitle) {
            DOM.modalSubjectTitle.textContent = subject.name;
        }
        if (DOM.modalContent) {
            DOM.modalContent.innerHTML = SubjectManager.createModalContent(subject);
        }
    },
    
    createModalContent: (subject) => {
        return `
            <div class="subject-details">
                <div class="subject-detail">
                    <i class="fas fa-code"></i>
                    <span><strong>Subject Code:</strong> ${subject.code}</span>
                </div>
                <div class="subject-detail">
                    <i class="fas fa-book"></i>
                    <span><strong>Subject Name:</strong> ${subject.name}</span>
                </div>
                <div class="subject-detail">
                    <i class="fas fa-user-tie"></i>
                    <span><strong>Professor:</strong> ${subject.professor}</span>
                </div>
                <div class="subject-detail">
                    <i class="fas fa-clock"></i>
                    <span><strong>Schedule:</strong> ${subject.schedule}</span>
                </div>
                <div class="subject-detail">
                    <i class="fas fa-map-marker-alt"></i>
                    <span><strong>Room:</strong> ${subject.room}</span>
                </div>
                <div class="subject-detail">
                    <i class="fas fa-cube"></i>
                    <span><strong>Units:</strong> ${subject.units}</span>
                </div>
            </div>
            <div style="margin-top: 1.5rem;">
                <h4>Subject Description</h4>
                <p>This course covers the fundamental concepts and techniques of ${subject.name.toLowerCase()}. Students will learn through a combination of theoretical lessons and practical exercises, developing skills essential for their academic and professional growth.</p>
            </div>
            <div style="margin-top: 1.5rem;">
                <button class="btn btn-primary" style="width: 100%;" onclick="SubjectManager.downloadSyllabus('${subject.code}')">
                    <i class="fas fa-download"></i> Download Syllabus
                </button>
            </div>
        `;
    },
    
    downloadSyllabus: (subjectCode) => {
        // Simulate syllabus download
        console.log(`Downloading syllabus for ${subjectCode}`);
        const btn = event.target;
        const originalText = btn.innerHTML;
        
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Downloading...';
        btn.disabled = true;
        
        setTimeout(() => {
            btn.innerHTML = '<i class="fas fa-check"></i> Downloaded!';
            Utils.animate(btn, 'pulse');
            
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.disabled = false;
            }, 2000);
        }, 1500);
    },
    
    getAllSubjects: () => {
        return Array.from(DOM.subjectCards).map(card => 
            SubjectManager.extractSubjectData(card)
        );
    }
};

// FAQ Management
const FAQManager = {
    init: () => {
        DOM.faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            if (question) {
                question.addEventListener('click', () => FAQManager.toggleFAQ(item));
            }
        });
    },
    
    toggleFAQ: (clickedItem) => {
        // Close all other FAQ items
        DOM.faqItems.forEach(item => {
            if (item !== clickedItem) {
                item.classList.remove('active');
            }
        });
        
        // Toggle clicked item
        clickedItem.classList.toggle('active');
    },
    
    openAll: () => {
        DOM.faqItems.forEach(item => item.classList.add('active'));
    },
    
    closeAll: () => {
        DOM.faqItems.forEach(item => item.classList.remove('active'));
    },
    
    search: (query) => {
        const searchTerm = query.toLowerCase();
        DOM.faqItems.forEach(item => {
            const question = item.querySelector('.faq-question')?.textContent?.toLowerCase() || '';
            const answer = item.querySelector('.faq-answer')?.textContent?.toLowerCase() || '';
            
            if (question.includes(searchTerm) || answer.includes(searchTerm)) {
                item.style.display = 'block';
                item.classList.add('active'); // Auto-open matching items
            } else {
                item.style.display = 'none';
            }
        });
    }
};

// Accordion Management
const AccordionManager = {
    init: () => {
        DOM.accordionHeaders.forEach(header => {
            header.addEventListener('click', () => AccordionManager.toggleAccordion(header));
        });
    },
    
    toggleAccordion: (header) => {
        const accordion = header.parentElement;
        accordion.classList.toggle('active');
    },
    
    openAll: () => {
        document.querySelectorAll('.accordion').forEach(accordion => {
            accordion.classList.add('active');
        });
    },
    
    closeAll: () => {
        document.querySelectorAll('.accordion').forEach(accordion => {
            accordion.classList.remove('active');
        });
    },
    
    open: (accordionId) => {
        const accordion = document.getElementById(accordionId);
        if (accordion) {
            accordion.classList.add('active');
        }
    },
    
    close: (accordionId) => {
        const accordion = document.getElementById(accordionId);
        if (accordion) {
            accordion.classList.remove('active');
        }
    }
};

// Profile Management
const ProfileManager = {
    init: () => {
        if (DOM.editProfileBtn) {
            DOM.editProfileBtn.addEventListener('click', ProfileManager.handleEditProfile);
        }
        
        if (DOM.changePasswordBtn) {
            DOM.changePasswordBtn.addEventListener('click', ProfileManager.handleChangePassword);
        }
    },
    
    handleEditProfile: () => {
        const modalContent = `
            <div class="modal-header">
                <div class="modal-title">Edit Profile</div>
                <button class="modal-close" onclick="Modal.close(ProfileManager.editProfileModal)">&times;</button>
            </div>
            <form id="edit-profile-form">
                <div class="form-group">
                    <label for="edit-name">Full Name</label>
                    <input type="text" id="edit-name" value="John Vhincent Mark Reyes" required>
                </div>
                <div class="form-group">
                    <label for="edit-email">Email</label>
                    <input type="email" id="edit-email" value="jvmark.reyes@student.edu" required>
                </div>
                <div class="form-group">
                    <label for="edit-contact">Contact Number</label>
                    <input type="tel" id="edit-contact" value="+63 912 345 6789" required>
                </div>
                <div class="form-group">
                    <label for="edit-address">Address</label>
                    <input type="text" id="edit-address" value="Manila, Philippines" required>
                </div>
                <div class="form-group">
                    <label for="edit-emergency-name">Emergency Contact Name</label>
                    <input type="text" id="edit-emergency-name" value="Maria Reyes" required>
                </div>
                <div class="form-group">
                    <label for="edit-emergency-contact">Emergency Contact Number</label>
                    <input type="tel" id="edit-emergency-contact" value="+63 917 123 4567" required>
                </div>
                <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 1rem;">Save Changes</button>
            </form>
        `;
        
        ProfileManager.createModal('edit-profile-modal', modalContent);
        Modal.open(ProfileManager.editProfileModal);
        
        // Add form submission handler
        const form = document.getElementById('edit-profile-form');
        if (form) {
            form.addEventListener('submit', ProfileManager.handleProfileUpdate);
        }
    },
    
    handleChangePassword: () => {
        const modalContent = `
            <div class="modal-header">
                <div class="modal-title">Change Password</div>
                <button class="modal-close" onclick="Modal.close(ProfileManager.changePasswordModal)">&times;</button>
            </div>
            <form id="change-password-form">
                <div class="form-group">
                    <label for="current-password">Current Password</label>
                    <input type="password" id="current-password" required>
                </div>
                <div class="form-group">
                    <label for="new-password">New Password</label>
                    <input type="password" id="new-password" required>
                </div>
                <div class="form-group">
                    <label for="confirm-password">Confirm New Password</label>
                    <input type="password" id="confirm-password" required>
                </div>
                <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 1rem;">Update Password</button>
            </form>
        `;
        
        ProfileManager.createModal('change-password-modal', modalContent);
        Modal.open(ProfileManager.changePasswordModal);
        
        // Add form submission handler
        const form = document.getElementById('change-password-form');
        if (form) {
            form.addEventListener('submit', ProfileManager.handlePasswordChange);
        }
    },
    
    createModal: (id, content) => {
        // Remove existing modal if any
        const existingModal = document.getElementById(id);
        if (existingModal) {
            existingModal.remove();
        }
        
        // Create new modal
        const modal = document.createElement('div');
        modal.id = id;
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                ${content}
            </div>
        `;
        document.body.appendChild(modal);
        
        // Store reference
        if (id === 'edit-profile-modal') {
            ProfileManager.editProfileModal = modal;
        } else if (id === 'change-password-modal') {
            ProfileManager.changePasswordModal = modal;
        }
        
        // Add outside click handler
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                Modal.close(modal);
            }
        });
        
        return modal;
    },
    
    handleProfileUpdate: (e) => {
        e.preventDefault();
        const form = e.target;
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Saving...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            submitBtn.innerHTML = '<i class="fas fa-check"></i> Saved!';
            Utils.animate(submitBtn, 'pulse');
            
            // Update profile information in the UI
            const name = document.getElementById('edit-name').value;
            const email = document.getElementById('edit-email').value;
            const contact = document.getElementById('edit-contact').value;
            const address = document.getElementById('edit-address').value;
            
            // Update user name in navbar
            const userName = document.querySelector('.user-name');
            if (userName) userName.textContent = name;
            
            // Update welcome message
            const welcomeMessage = document.querySelector('.page-header h1');
            if (welcomeMessage) {
                welcomeMessage.textContent = `Welcome back, ${name} 👋`;
            }
            
            setTimeout(() => {
                Modal.close(ProfileManager.editProfileModal);
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Show success notification
                NotificationManager.addNotification({
                    type: 'success',
                    message: 'Profile updated successfully!',
                    date: new Date().toISOString()
                });
            }, 1500);
        }, 2000);
    },
    
    handlePasswordChange: (e) => {
        e.preventDefault();
        const form = e.target;
        const currentPassword = document.getElementById('current-password').value;
        const newPassword = document.getElementById('new-password').value;
        const confirmPassword = document.getElementById('confirm-password').value;
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        // Basic validation
        if (newPassword !== confirmPassword) {
            alert('New passwords do not match!');
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            return;
        }
        
        if (newPassword.length < 6) {
            alert('Password must be at least 6 characters long!');
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            return;
        }
        
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Updating...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            submitBtn.innerHTML = '<i class="fas fa-check"></i> Updated!';
            Utils.animate(submitBtn, 'pulse');
            
            setTimeout(() => {
                Modal.close(ProfileManager.changePasswordModal);
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                form.reset();
                
                // Show success notification
                NotificationManager.addNotification({
                    type: 'success',
                    message: 'Password changed successfully!',
                    date: new Date().toISOString()
                });
            }, 1500);
        }, 2000);
    }
};

// Notification Management
const NotificationManager = {
    notifications: [
        { id: 1, type: 'warning', message: 'Tuition fee payment due in 3 days', date: '2024-01-15', read: false },
        { id: 2, type: 'info', message: 'New announcement: Final exam schedule', date: '2024-01-14', read: false },
        { id: 3, type: 'success', message: 'Grade updated for Web Development', date: '2024-01-13', read: true }
    ],
    
    init: () => {
        NotificationManager.updateBadge();
        
        // Add click event to notification icon
        if (DOM.notificationIcon) {
            DOM.notificationIcon.addEventListener('click', NotificationManager.showNotifications);
        }
    },
    
    updateBadge: () => {
        const badge = document.querySelector('.notification-badge');
        if (badge) {
            const unreadCount = NotificationManager.notifications.filter(n => !n.read).length;
            badge.textContent = unreadCount;
            badge.style.display = unreadCount > 0 ? 'flex' : 'none';
        }
    },
    
    showNotifications: () => {
        const modalContent = `
            <div class="modal-header">
                <div class="modal-title">Notifications</div>
                <button class="modal-close" onclick="Modal.close(NotificationManager.notificationModal)">&times;</button>
            </div>
            <div class="notification-list">
                ${NotificationManager.createNotificationList()}
            </div>
            <div style="padding: 1rem; border-top: 1px solid rgba(139, 0, 0, 0.1);">
                <button class="btn btn-secondary" onclick="NotificationManager.markAllAsRead()" style="width: 100%;">
                    Mark All as Read
                </button>
            </div>
        `;
        
        NotificationManager.createNotificationModal(modalContent);
        Modal.open(NotificationManager.notificationModal);
        
        // Mark all as read when opened
        NotificationManager.markAllAsRead();
    },
    
    createNotificationList: () => {
        return NotificationManager.notifications.map(notification => `
            <div class="list-item ${notification.read ? 'read' : 'unread'}" data-id="${notification.id}">
                <div class="list-item-content">
                    <h4>${notification.message}</h4>
                    <p>${Utils.formatDate(notification.date)}</p>
                </div>
                <div class="list-item-meta">
                    <span class="badge badge-${notification.type === 'warning' ? 'reminder' : notification.type === 'info' ? 'update' : 'event'}">
                        ${notification.type}
                    </span>
                </div>
            </div>
        `).join('');
    },
    
    createNotificationModal: (content) => {
        // Remove existing modal if any
        const existingModal = document.getElementById('notification-modal');
        if (existingModal) {
            existingModal.remove();
        }
        
        // Create new modal
        const modal = document.createElement('div');
        modal.id = 'notification-modal';
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content" style="max-width: 500px;">
                ${content}
            </div>
        `;
        document.body.appendChild(modal);
        
        // Store reference
        NotificationManager.notificationModal = modal;
        
        // Add outside click handler
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                Modal.close(modal);
            }
        });
        
        return modal;
    },
    
    markAsRead: (notificationId) => {
        const notification = NotificationManager.notifications.find(n => n.id === notificationId);
        if (notification) {
            notification.read = true;
            NotificationManager.updateBadge();
        }
    },
    
    markAllAsRead: () => {
        NotificationManager.notifications.forEach(n => n.read = true);
        NotificationManager.updateBadge();
        
        // Update UI if modal is open
        const notificationModal = document.getElementById('notification-modal');
        if (notificationModal) {
            const unreadItems = notificationModal.querySelectorAll('.unread');
            unreadItems.forEach(item => {
                item.classList.remove('unread');
                item.classList.add('read');
            });
        }
    },
    
    addNotification: (notification) => {
        notification.id = Date.now();
        notification.read = false;
        NotificationManager.notifications.unshift(notification);
        NotificationManager.updateBadge();
    },
    
    getUnreadCount: () => {
        return NotificationManager.notifications.filter(n => !n.read).length;
    }
};

// Payment Management
const PaymentManager = {
    init: () => {
        if (DOM.payNowBtn) {
            DOM.payNowBtn.addEventListener('click', PaymentManager.handlePayment);
        }
    },
    
    handlePayment: () => {
        const modalContent = `
            <div class="modal-header">
                <div class="modal-title">Make Payment</div>
                <button class="modal-close" onclick="Modal.close(PaymentManager.paymentModal)">&times;</button>
            </div>
            <div style="padding: 1.5rem;">
                <div class="finance-card" style="margin-bottom: 1.5rem;">
                    <h3>Payment Summary</h3>
                    <div class="info-item">
                        <div class="info-label">Total Due:</div>
                        <div class="info-value">₱15,000</div>
                    </div>
                    <div class="info-item">
                        <div class="info-label">Due Date:</div>
                        <div class="info-value">May 30, 2023</div>
                    </div>
                </div>
                
                <form id="payment-form">
                    <div class="form-group">
                        <label for="payment-method">Payment Method</label>
                        <select id="payment-method" required>
                            <option value="">Select Payment Method</option>
                            <option value="credit-card">Credit Card</option>
                            <option value="debit-card">Debit Card</option>
                            <option value="bank-transfer">Bank Transfer</option>
                            <option value="e-wallet">E-Wallet</option>
                        </select>
                    </div>
                    
                    <div id="credit-card-fields" style="display: none;">
                        <div class="form-group">
                            <label for="card-number">Card Number</label>
                            <input type="text" id="card-number" placeholder="1234 5678 9012 3456">
                        </div>
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                            <div class="form-group">
                                <label for="expiry-date">Expiry Date</label>
                                <input type="text" id="expiry-date" placeholder="MM/YY">
                            </div>
                            <div class="form-group">
                                <label for="cvv">CVV</label>
                                <input type="text" id="cvv" placeholder="123">
                            </div>
                        </div>
                    </div>
                    
                    <div class="form-group">
                        <label for="payment-amount">Amount to Pay</label>
                        <input type="number" id="payment-amount" value="15000" min="1" max="15000" required>
                    </div>
                    
                    <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 1rem;">
                        <i class="fas fa-lock"></i> Pay Now
                    </button>
                </form>
            </div>
        `;
        
        PaymentManager.createPaymentModal(modalContent);
        Modal.open(PaymentManager.paymentModal);
        
        // Add form submission handler
        const form = document.getElementById('payment-form');
        const paymentMethod = document.getElementById('payment-method');
        const creditCardFields = document.getElementById('credit-card-fields');
        
        if (form) {
            form.addEventListener('submit', PaymentManager.processPayment);
        }
        
        if (paymentMethod && creditCardFields) {
            paymentMethod.addEventListener('change', (e) => {
                creditCardFields.style.display = 
                    e.target.value === 'credit-card' || e.target.value === 'debit-card' ? 'block' : 'none';
            });
        }
    },
    
    createPaymentModal: (content) => {
        // Remove existing modal if any
        const existingModal = document.getElementById('payment-modal');
        if (existingModal) {
            existingModal.remove();
        }
        
        // Create new modal
        const modal = document.createElement('div');
        modal.id = 'payment-modal';
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content" style="max-width: 500px;">
                ${content}
            </div>
        `;
        document.body.appendChild(modal);
        
        // Store reference
        PaymentManager.paymentModal = modal;
        
        // Add outside click handler
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                Modal.close(modal);
            }
        });
        
        return modal;
    },
    
    processPayment: (e) => {
        e.preventDefault();
        const form = e.target;
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        const amount = document.getElementById('payment-amount').value;
        
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            submitBtn.innerHTML = '<i class="fas fa-check"></i> Payment Successful!';
            Utils.animate(submitBtn, 'pulse');
            
            // Update finance information
            const remainingBalance = document.querySelector('.finance-summary .finance-card:nth-child(3) .finance-amount');
            const paidAmount = document.querySelector('.finance-summary .finance-card:nth-child(2) .finance-amount');
            const progressCircle = document.querySelector('.progress-circle');
            
            if (remainingBalance && paidAmount && progressCircle) {
                const newBalance = 15000 - parseInt(amount);
                const newPaid = 30000 + parseInt(amount);
                const progressPercentage = Math.round((newPaid / 45000) * 100);
                
                remainingBalance.textContent = `₱${newBalance.toLocaleString()}`;
                paidAmount.textContent = `₱${newPaid.toLocaleString()}`;
                progressCircle.style.background = `conic-gradient(var(--primary) ${progressPercentage}%, rgba(139, 0, 0, 0.2) 0)`;
                progressCircle.querySelector('.progress-text').textContent = `${progressPercentage}%`;
            }
            
            // Add to payment history
            PaymentManager.addToPaymentHistory(amount);
            
            setTimeout(() => {
                Modal.close(PaymentManager.paymentModal);
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Show success notification
                NotificationManager.addNotification({
                    type: 'success',
                    message: `Payment of ₱${parseInt(amount).toLocaleString()} processed successfully!`,
                    date: new Date().toISOString()
                });
            }, 2000);
        }, 3000);
    },
    
    addToPaymentHistory: (amount) => {
        const paymentHistory = document.querySelector('#finance-page .panel-content');
        if (paymentHistory) {
            const newItem = document.createElement('div');
            newItem.className = 'list-item';
            newItem.innerHTML = `
                <div class="list-item-content">
                    <h4>Tuition Fee Payment</h4>
                    <p>Online payment - ${document.getElementById('payment-method').value}</p>
                </div>
                <div class="list-item-meta">
                    <div class="date">${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</div>
                    <div class="finance-amount">₱${parseInt(amount).toLocaleString()}</div>
                </div>
            `;
            paymentHistory.insertBefore(newItem, paymentHistory.firstChild);
        }
    }
};

// Support Form Management
const SupportManager = {
    init: () => {
        if (DOM.supportForm) {
            DOM.supportForm.addEventListener('submit', SupportManager.handleSubmit);
        }
    },
    
    handleSubmit: async (e) => {
        e.preventDefault();
        
        const formData = new FormData(DOM.supportForm);
        const data = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value
        };
        
        const validation = Utils.validateForm(data);
        if (!validation.isValid) {
            SupportManager.showErrors(validation.errors);
            return;
        }
        
        // Email validation
        if (!SupportManager.validateEmail(data.email)) {
            SupportManager.showErrors({ email: 'Please enter a valid email address' });
            return;
        }
        
        SupportManager.showLoading();
        
        try {
            await SupportManager.submitSupportRequest(data);
            SupportManager.showSuccess();
            DOM.supportForm.reset();
        } catch (error) {
            SupportManager.showError('Failed to send message. Please try again.');
        } finally {
            SupportManager.hideLoading();
        }
    },
    
    submitSupportRequest: (data) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log('Support request submitted:', data);
                // In real app, this would be an API call
                resolve({ success: true, ticketId: 'TKT-' + Date.now() });
            }, 2000);
        });
    },
    
    validateEmail: (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    },
    
    showLoading: () => {
        const submitBtn = DOM.supportForm.querySelector('button[type="submit"]');
        if (submitBtn) {
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;
        }
    },
    
    hideLoading: () => {
        const submitBtn = DOM.supportForm.querySelector('button[type="submit"]');
        if (submitBtn) {
            submitBtn.innerHTML = 'Send Message';
            submitBtn.disabled = false;
        }
    },
    
    showSuccess: () => {
        Modal.open(DOM.messageModal);
    },
    
    showErrors: (errors) => {
        // Clear previous errors
        document.querySelectorAll('.error-message').forEach(el => el.remove());
        
        // Show new errors
        Object.entries(errors).forEach(([field, message]) => {
            const input = DOM.supportForm.querySelector(`[name="${field}"]`);
            if (input) {
                const errorElement = document.createElement('div');
                errorElement.className = 'error-message';
                errorElement.style.cssText = `
                    color: var(--danger);
                    font-size: 0.8rem;
                    margin-top: 0.25rem;
                    padding: 0.25rem 0.5rem;
                    background: rgba(178, 34, 34, 0.1);
                    border-radius: 4px;
                    border-left: 3px solid var(--danger);
                `;
                errorElement.textContent = message;
                
                input.parentNode.appendChild(errorElement);
                Utils.animate(input, 'shake');
                
                // Focus on first error field
                if (Object.keys(errors)[0] === field) {
                    input.focus();
                }
            }
        });
    },
    
    showError: (message) => {
        // Create temporary error notification
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--danger);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 10000;
            max-width: 300px;
        `;
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 5000);
    }
};

// Button Management
const ButtonManager = {
    init: () => {
        // Academics page buttons
        ButtonManager.initAcademicsButtons();
        
        // Schedule page buttons
        ButtonManager.initScheduleButtons();
        
        // Documents page buttons
        ButtonManager.initDocumentsButtons();
        
        // Announcements page links
        ButtonManager.initAnnouncementsLinks();
    },
    
    initAcademicsButtons: () => {
        // Download report card button
        if (DOM.downloadReportBtn) {
            DOM.downloadReportBtn.addEventListener('click', () => {
                ButtonManager.simulateDownload('Report Card', DOM.downloadReportBtn);
            });
        }
    },
    
    initScheduleButtons: () => {
        // Download schedule button
        if (DOM.downloadScheduleBtn) {
            DOM.downloadScheduleBtn.addEventListener('click', () => {
                ButtonManager.simulateDownload('Class Schedule', DOM.downloadScheduleBtn);
            });
        }
        
        // Sync calendar button
        if (DOM.syncCalendarBtn) {
            DOM.syncCalendarBtn.addEventListener('click', () => {
                const btn = DOM.syncCalendarBtn;
                const originalText = btn.innerHTML;
                
                btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Syncing...';
                btn.disabled = true;
                
                setTimeout(() => {
                    btn.innerHTML = '<i class="fas fa-check"></i> Synced!';
                    Utils.animate(btn, 'pulse');
                    
                    setTimeout(() => {
                        btn.innerHTML = originalText;
                        btn.disabled = false;
                        
                        // Show success notification
                        NotificationManager.addNotification({
                            type: 'success',
                            message: 'Schedule synced to your calendar!',
                            date: new Date().toISOString()
                        });
                    }, 2000);
                }, 2000);
            });
        }
    },
    
    initDocumentsButtons: () => {
        // Document request buttons
        DOM.documentRequestBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const card = e.target.closest('.document-card');
                const title = card.querySelector('.document-title').textContent;
                const select = card.querySelector('.document-purpose');
                const purpose = select ? select.value : 'Not specified';
                
                if (purpose === 'Select Purpose') {
                    alert('Please select a purpose for your document request.');
                    return;
                }
                
                ButtonManager.simulateDocumentRequest(title, purpose, btn);
            });
        });
    },
    
    initAnnouncementsLinks: () => {
        const panelLinks = document.querySelectorAll('.panel-link');
        panelLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetPage = link.getAttribute('data-page');
                if (targetPage) {
                    Navigation.showPage(targetPage);
                }
            });
        });
    },
    
    simulateDownload: (filename, button) => {
        const originalText = button.innerHTML;
        
        button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Downloading...';
        button.disabled = true;
        
        setTimeout(() => {
            button.innerHTML = '<i class="fas fa-check"></i> Downloaded!';
            Utils.animate(button, 'pulse');
            
            // Create a temporary download link
            const blob = new Blob([`${filename} - Generated on ${new Date().toLocaleDateString()}`], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${filename.replace(/\s+/g, '_')}.txt`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            
            setTimeout(() => {
                button.innerHTML = originalText;
                button.disabled = false;
            }, 2000);
        }, 1500);
    },
    
    simulateDocumentRequest: (documentType, purpose, button) => {
        const originalText = button.innerHTML;
        
        button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
        button.disabled = true;
        
        setTimeout(() => {
            button.innerHTML = '<i class="fas fa-check"></i> Requested!';
            Utils.animate(button, 'pulse');
            
            // Add to request history
            ButtonManager.addToRequestHistory(documentType, purpose);
            
            setTimeout(() => {
                button.innerHTML = originalText;
                button.disabled = false;
                
                // Show success notification
                NotificationManager.addNotification({
                    type: 'success',
                    message: `${documentType} request submitted successfully!`,
                    date: new Date().toISOString()
                });
            }, 2000);
        }, 2000);
    },
    
    addToRequestHistory: (documentType, purpose) => {
        const requestHistory = document.querySelector('#documents-page .panel-content');
        if (requestHistory) {
            const newItem = document.createElement('div');
            newItem.className = 'list-item';
            newItem.innerHTML = `
                <div class="list-item-content">
                    <h4>${documentType}</h4>
                    <p>Requested for ${purpose.toLowerCase()} purposes</p>
                </div>
                <div class="list-item-meta">
                    <div class="date">${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</div>
                    <span class="badge badge-reminder">Pending</span>
                </div>
            `;
            requestHistory.insertBefore(newItem, requestHistory.firstChild);
        }
    }
};

// Event Listeners Setup
const EventManager = {
    init: () => {
        // Login
        if (DOM.loginForm) {
            DOM.loginForm.addEventListener('submit', EventManager.handleLogin);
        }
        
        // Theme
        if (DOM.darkModeToggle) {
            DOM.darkModeToggle.addEventListener('click', Theme.toggle);
        }
        
        // Mobile menu
        if (DOM.mobileMenuBtn) {
            DOM.mobileMenuBtn.addEventListener('click', Navigation.toggleMobileMenu);
        }
        
        // Modals
        if (DOM.modalClose) {
            DOM.modalClose.addEventListener('click', () => Modal.close(DOM.subjectModal));
        }
        if (DOM.messageModalClose) {
            DOM.messageModalClose.addEventListener('click', () => Modal.close(DOM.messageModal));
        }
        if (DOM.messageOkBtn) {
            DOM.messageOkBtn.addEventListener('click', () => {
                Modal.close(DOM.messageModal);
                if (DOM.supportForm) {
                    DOM.supportForm.reset();
                }
            });
        }
        
        // Outside click for modals
        window.addEventListener('click', (e) => {
            if (DOM.subjectModal) Modal.handleOutsideClick(e, DOM.subjectModal);
            if (DOM.messageModal) Modal.handleOutsideClick(e, DOM.messageModal);
        });
        
        // Keyboard events
        document.addEventListener('keydown', EventManager.handleKeyboard);
        
        // Browser navigation
        window.addEventListener('popstate', Navigation.handlePopState);
        
        // Initialize all managers
        EnrollmentManager.init();
        NotificationManager.init();
        ProfileManager.init();
        PaymentManager.init();
        SupportManager.init();
        ButtonManager.init();
        SubjectManager.init();
        FAQManager.init();
        AccordionManager.init();
    },
    
    handleLogin: async (e) => {
        e.preventDefault();
        
        // Get values directly from input fields
        const credentials = {
            studentId: DOM.studentId ? DOM.studentId.value : '',
            password: DOM.password ? DOM.password.value : ''
        };
        
        EventManager.showLoginLoading();
        
        try {
            const result = await Auth.login(credentials);
            
            if (result.success) {
                State.currentUser = result.user;
                DOM.loginPage.style.display = 'none';
                DOM.dashboard.style.display = 'block';
                EventManager.updateUserInfo(result.user);
                
                // Add logout button after login
                Navigation.addLogoutButton();
                
                // Add welcome notification
                NotificationManager.addNotification({
                    type: 'success',
                    message: `Welcome back, ${result.user.name}!`,
                    date: new Date().toISOString()
                });
                
            } else {
                EventManager.showLoginError(result.message || 'Please enter both student ID and password');
            }
        } catch (error) {
            console.error('Login error:', error);
            EventManager.showLoginError('Login failed. Please try again.');
        } finally {
            EventManager.hideLoginLoading();
        }
    },
    
    showLoginLoading: () => {
        const loginBtn = DOM.loginForm?.querySelector('.login-btn');
        if (loginBtn) {
            loginBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Logging in...';
            loginBtn.disabled = true;
        }
    },
    
    hideLoginLoading: () => {
        const loginBtn = DOM.loginForm?.querySelector('.login-btn');
        if (loginBtn) {
            loginBtn.innerHTML = 'Log In';
            loginBtn.disabled = false;
        }
    },
    
    showLoginError: (message) => {
        // Remove existing error
        const existingError = DOM.loginForm?.querySelector('.login-error');
        if (existingError) existingError.remove();
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'login-error';
        errorDiv.style.cssText = `
            color: var(--danger);
            text-align: center;
            margin-top: 1rem;
            padding: 0.75rem;
            background-color: rgba(178, 34, 34, 0.1);
            border-radius: 8px;
            border: 1px solid rgba(178, 34, 34, 0.3);
            font-size: 0.9rem;
        `;
        errorDiv.textContent = message;
        
        if (DOM.loginForm) {
            DOM.loginForm.appendChild(errorDiv);
            Utils.animate(errorDiv, 'fadeIn');
        }
        
        // Auto-remove error after 5 seconds
        setTimeout(() => {
            if (errorDiv.parentNode) {
                errorDiv.parentNode.removeChild(errorDiv);
            }
        }, 5000);
    },
    
    updateUserInfo: (user) => {
        if (!user) return;
        
        const avatar = document.querySelector('.user-avatar');
        const name = document.querySelector('.user-name');
        
        if (avatar) avatar.textContent = user.avatar;
        if (name) name.textContent = user.name;
        
        // Update dashboard welcome message
        const welcomeMessage = document.querySelector('.page-header h1');
        if (welcomeMessage) {
            welcomeMessage.textContent = `Welcome back, ${user.name} 👋`;
        }
    },
    
    handleKeyboard: (e) => {
        // Escape key closes modals and mobile menu
        if (e.key === 'Escape') {
            Modal.closeAll();
            Navigation.closeMobileMenu();
        }
        
        // Enter key on login form
        if (e.key === 'Enter' && document.activeElement.closest('#login-form')) {
            const loginForm = document.getElementById('login-form');
            if (loginForm) {
                loginForm.dispatchEvent(new Event('submit'));
            }
        }
        
        // Ctrl+D to toggle dark mode
        if (e.ctrlKey && e.key === 'd') {
            e.preventDefault();
            Theme.toggle();
        }
        
        // Ctrl+L to logout
        if (e.ctrlKey && e.key === 'l') {
            e.preventDefault();
            Auth.logout();
        }
    }
};

// Data Initialization
const DataManager = {
    initSampleData: () => {
        // This would typically come from an API
        console.log('Initializing sample data...');
        
        // Sample announcements
        const announcements = [
            {
                title: 'Final Examination Schedule',
                content: 'The final examination schedule for this semester has been released. Please check your student portal for your specific schedule.',
                date: '2024-01-15',
                type: 'update'
            },
            {
                title: 'Graduation Ceremony',
                content: 'Important information for graduating students about the ceremony. Rehearsals will be held on June 5, 2024.',
                date: '2024-01-10',
                type: 'event'
            }
        ];
        
        // Sample grades
        const grades = [
            { subject: 'Web Development', midterm: 88, final: 92, remarks: 'Passed' },
            { subject: 'Database Management', midterm: 85, final: 89, remarks: 'Passed' },
            { subject: 'Software Engineering', midterm: 90, final: 87, remarks: 'Passed' },
            { subject: 'Mobile Application Development', midterm: 86, final: 91, remarks: 'Passed' }
        ];
        
        return { announcements, grades };
    }
};

// Application Initialization
const App = {
    init: () => {
        console.log('🚀 Initializing ICCT Antipolo Student Portal...');
        
        // Initialize all modules
        try {
            Theme.init();
            Navigation.init();
            EventManager.init();
            
            // Initialize sample data
            DataManager.initSampleData();
            
            // Set initial page from URL hash
            const hash = window.location.hash.substring(1);
            if (hash && document.getElementById(hash)) {
                Navigation.showPage(hash);
            }
            
            console.log('✅ ICCT Antipolo Student Portal initialized successfully');
            
        } catch (error) {
            console.error('❌ Initialization error:', error);
            App.showError('Failed to initialize application. Please refresh the page.');
        }
    },
    
    showError: (message) => {
        const errorDiv = document.createElement('div');
        errorDiv.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: var(--danger);
            color: white;
            padding: 1rem 2rem;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 10000;
            text-align: center;
        `;
        errorDiv.textContent = message;
        document.body.appendChild(errorDiv);
        
        setTimeout(() => {
            errorDiv.remove();
        }, 5000);
    },
    
    // Public methods that can be called from HTML
    logout: () => {
        Auth.logout();
    },
    
    toggleDarkMode: () => {
        Theme.toggle();
    },
    
    downloadFile: (filename) => {
        console.log(`Downloading ${filename}`);
        // Simulate download
        alert(`Downloading ${filename}...`);
    }
};

// Make some functions globally available for HTML onclick handlers
window.ICCTPortal = {
    logout: App.logout,
    toggleDarkMode: App.toggleDarkMode,
    downloadFile: App.downloadFile,
    downloadSyllabus: SubjectManager.downloadSyllabus
};

// Initialize the application when DOM is fully loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', App.init);
} else {
    // DOM is already ready
    App.init();
}