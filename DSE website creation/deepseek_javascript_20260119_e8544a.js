// DOM Elements
const mobileToggle = document.querySelector('.mobile-toggle');
const navRight = document.querySelector('.nav-right');
const focusTimerBtn = document.querySelector('.start-btn');
const focusModal = document.querySelector('.focus-modal');
const closeFocusBtn = document.querySelector('.close-focus');
const filterBtns = document.querySelectorAll('.filter-btn');
const startLessonBtn = document.querySelector('.start-lesson-btn');
const submitAnswerBtn = document.querySelector('.submit-btn');
const sendBtn = document.querySelector('.send-btn');
const practiceOptions = document.querySelectorAll('.practice-option');
const subjectCards = document.querySelectorAll('.study-card');
const checkCircles = document.querySelectorAll('.check-circle');
const goalCircles = document.querySelectorAll('.goal-check .circle');
const timeRangeSelect = document.querySelector('.time-range select');

// Mobile Menu Toggle
mobileToggle.addEventListener('click', () => {
    navRight.style.display = navRight.style.display === 'flex' ? 'none' : 'flex';
    navRight.style.flexDirection = 'column';
    navRight.style.position = 'absolute';
    navRight.style.top = '100%';
    navRight.style.left = '0';
    navRight.style.right = '0';
    navRight.style.background = 'white';
    navRight.style.padding = '1rem';
    navRight.style.borderBottom = '1px solid var(--neutral-200)';
    navRight.style.boxShadow = 'var(--shadow-md)';
});

// Focus Timer Functionality
let timerInterval;
let timerSeconds = 25 * 60; // 25 minutes
let timerRunning = false;

focusTimerBtn.addEventListener('click', () => {
    if (!timerRunning) {
        startTimer();
        focusTimerBtn.innerHTML = '<i class="fas fa-stop"></i> Stop';
        focusTimerBtn.classList.add('stop-btn');
    } else {
        stopTimer();
        focusTimerBtn.innerHTML = '<i class="fas fa-play"></i> Start';
        focusTimerBtn.classList.remove('stop-btn');
    }
    timerRunning = !timerRunning;
});

function startTimer() {
    timerInterval = setInterval(() => {
        if (timerSeconds > 0) {
            timerSeconds--;
            updateTimerDisplay();
        } else {
            stopTimer();
            showTimerComplete();
        }
    }, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
}

function updateTimerDisplay() {
    const minutes = Math.floor(timerSeconds / 60);
    const seconds = timerSeconds % 60;
    const timerDisplay = document.querySelector('.timer-display span');
    timerDisplay.textContent = `Focus Timer: ${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function showTimerComplete() {
    // Create notification
    const notification = document.createElement('div');
    notification.className = 'timer-complete-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-check-circle"></i>
            <div>
                <h4>Focus Session Complete! 🎉</h4>
                <p>Great job! Take a short break before your next session.</p>
            </div>
            <button class="close-notification">&times;</button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Close notification
    notification.querySelector('.close-notification').addEventListener('click', () => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Focus Modal
focusTimerBtn.addEventListener('click', () => {
    focusModal.style.display = 'flex';
});

closeFocusBtn.addEventListener('click', () => {
    focusModal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === focusModal) {
        focusModal.style.display = 'none';
    }
});

// Filter Buttons
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Filter study cards based on subject
        const subject = btn.textContent.toLowerCase();
        filterStudyCards(subject);
    });
});

function filterStudyCards(subject) {
    subjectCards.forEach(card => {
        if (subject === 'all') {
            card.style.display = 'flex';
        } else {
            const cardSubject = card.querySelector('h4').textContent.toLowerCase();
            if (cardSubject.includes(subject)) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        }
    });
}

// Start Lesson
startLessonBtn.addEventListener('click', () => {
    // Create lesson modal
    const lessonModal = document.createElement('div');
    lessonModal.className = 'lesson-modal';
    lessonModal.innerHTML = `
        <div class="lesson-modal-content">
            <div class="lesson-modal-header">
                <h3><i class="fas fa-book-open"></i> Calculus: Differentiation</h3>
                <button class="close-lesson">&times;</button>
            </div>
            <div class="lesson-video">
                <div class="video-placeholder">
                    <i class="fas fa-play-circle"></i>
                    <p>Interactive lesson video would play here</p>
                </div>
            </div>
            <div class="lesson-actions">
                <button class="action-btn prev-btn">
                    <i class="fas fa-arrow-left"></i> Previous
                </button>
                <div class="progress-indicator">
                    <span>Step 1 of 5</span>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: 20%"></div>
                    </div>
                </div>
                <button class="action-btn next-btn">
                    Next <i class="fas fa-arrow-right"></i>
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(lessonModal);
    
    // Close lesson modal
    lessonModal.querySelector('.close-lesson').addEventListener('click', () => {
        lessonModal.classList.add('closing');
        setTimeout(() => lessonModal.remove(), 300);
    });
});

// Submit Answer
submitAnswerBtn.addEventListener('click', () => {
    const answerInput = document.querySelector('.answer-input input');
    const answer = answerInput.value.trim();
    
    if (!answer) {
        showToast('Please enter an answer first!', 'warning');
        return;
    }
    
    // Simulate AI checking
    submitAnswerBtn.disabled = true;
    submitAnswerBtn.textContent = 'Checking...';
    
    setTimeout(() => {
        // Show feedback
        const feedback = generateFeedback(answer);
        showFeedback(feedback);
        
        submitAnswerBtn.disabled = false;
        submitAnswerBtn.textContent = 'Submit';
        answerInput.value = '';
        
        // Update progress
        updateProgress();
    }, 1500);
});

function generateFeedback(answer) {
    const feedbacks = [
        {
            correct: true,
            message: "Excellent! Your answer is correct. You've mastered this concept.",
            explanation: "The probability of independent events is the product of their individual probabilities: 0.3 × 0.4 = 0.12"
        },
        {
            correct: false,
            message: "Almost there! Check your calculation method.",
            explanation: "Remember: For independent events A and B, P(A and B) = P(A) × P(B)"
        }
    ];
    
    return feedbacks[Math.floor(Math.random() * feedbacks.length)];
}

function showFeedback(feedback) {
    // Create feedback popup
    const feedbackPopup = document.createElement('div');
    feedbackPopup.className = `feedback-popup ${feedback.correct ? 'correct' : 'incorrect'}`;
    feedbackPopup.innerHTML = `
        <div class="feedback-content">
            <div class="feedback-header">
                <i class="fas fa-${feedback.correct ? 'check-circle' : 'exclamation-circle'}"></i>
                <h4>${feedback.correct ? 'Correct!' : 'Try Again'}</h4>
            </div>
            <p>${feedback.message}</p>
            <div class="feedback-explanation">
                <strong>Explanation:</strong> ${feedback.explanation}
            </div>
            <button class="close-feedback">Continue</button>
        </div>
    `;
    
    document.body.appendChild(feedbackPopup);
    
    // Close feedback
    feedbackPopup.querySelector('.close-feedback').addEventListener('click', () => {
        feedbackPopup.classList.add('closing');
        setTimeout(() => feedbackPopup.remove(), 300);
    });
}

function updateProgress() {
    // Update progress bar
    const progressFill = document.querySelector('.goal-progress .progress-fill');
    const currentWidth = parseInt(progressFill.style.width);
    const newWidth = Math.min(currentWidth + 5, 100);
    progressFill.style.width = `${newWidth}%`;
    
    // Update percentage
    document.querySelector('.goal-progress span').textContent = `${newWidth}%`;
    
    // Show progress toast
    if (newWidth === 100) {
        showToast('🎉 Daily goal completed! Great work!', 'success');
    }
}

// Practice Options
practiceOptions.forEach(option => {
    option.addEventListener('click', () => {
        const type = option.querySelector('span').textContent;
        
        // Update generated question based on type
        const questionBox = document.querySelector('.generated-question p');
        const questions = {
            '5-Min Quiz': 'Quick quiz: What is the derivative of sin(x) at x = π/2?',
            'Weak Area Focus': 'Focus area: Probability - If a dice is rolled twice, what is the probability of getting a 6 at least once?',
            'Past Paper Drill': 'Past paper 2022 Q3: Solve the equation 2x² - 5x - 3 = 0'
        };
        
        questionBox.textContent = questions[type] || 'Practice question generated based on your selection.';
        
        // Highlight selected option
        practiceOptions.forEach(opt => opt.classList.remove('selected'));
        option.classList.add('selected');
    });
});

// Send Message in Chat
sendBtn.addEventListener('click', () => {
    const chatInput = document.querySelector('.chat-input input');
    const message = chatInput.value.trim();
    
    if (!message) return;
    
    // Add user message
    const chatMessages = document.querySelector('.chat-messages');
    const userMessage = document.createElement('div');
    userMessage.className = 'message user-message';
    userMessage.innerHTML = `<p>${message}</p>`;
    chatMessages.appendChild(userMessage);
    
    // Clear input
    chatInput.value = '';
    
    // Simulate AI response
    setTimeout(() => {
        const aiResponses = [
            "Great question! Based on your progress, I'd recommend focusing on calculus next.",
            "I notice you've been doing well with probability. Want to try some advanced problems?",
            "Let me generate some practice questions on that topic for you.",
            "Based on your study patterns, the best time for you to review this is in the morning."
        ];
        
        const aiMessage = document.createElement('div');
        aiMessage.className = 'message ai-message';
        aiMessage.innerHTML = `<p>${aiResponses[Math.floor(Math.random() * aiResponses.length)]}</p>`;
        chatMessages.appendChild(aiMessage);
        
        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 1000);
});

// Task Completion
checkCircles.forEach(circle => {
    circle.addEventListener('click', function() {
        this.classList.toggle('completed');
        this.innerHTML = this.classList.contains('completed') ? 
            '<i class="fas fa-check"></i>' : '';
        
        // Update task count
        updateTaskCount();
    });
});

// Goal Completion
goalCircles.forEach(circle => {
    circle.addEventListener('click', function() {
        const goalItem = this.closest('.goal-item');
        const goalCheck = goalItem.querySelector('.goal-check');
        
        if (goalCheck.querySelector('i')) {
            goalCheck.innerHTML = '<div class="circle"></div>';
        } else {
            goalCheck.innerHTML = '<i class="fas fa-check-circle"></i>';
        }
        
        updateGoalProgress();
    });
});

function updateTaskCount() {
    const completedTasks = document.querySelectorAll('.check-circle.completed').length;
    const totalTasks = checkCircles.length;
    const progressText = document.querySelector('.daily-goal p');
    progressText.textContent = `Complete ${totalTasks - completedTasks} more tasks to reach goal`;
}

function updateGoalProgress() {
    const completedGoals = document.querySelectorAll('.goal-check i').length;
    const totalGoals = goalCircles.length;
    const progress = (completedGoals / totalGoals) * 100;
    
    // Update progress visualization
    const trendPoint = document.querySelector('.trend-point:last-child');
    const newHeight = 50 + (progress / 2); // Scale for visualization
    trendPoint.style.setProperty('--y', `${newHeight}%`);
}

// Time Range Selection
timeRangeSelect.addEventListener('change', function() {
    const range = this.value;
    showToast(`Viewing data for: ${range}`, 'info');
    
    // Update charts based on range
    updateCharts(range);
});

function updateCharts(range) {
    // Simulate chart updates
    const progressFill = document.querySelector('.progress-fill');
    const newWidth = range === 'Last 7 days' ? 65 : 
                     range === 'Last 30 days' ? 78 : 
                     92;
    progressFill.style.width = `${newWidth}%`;
    
    // Update trend points
    const trendPoints = document.querySelectorAll('.trend-point');
    trendPoints.forEach((point, index) => {
        const baseHeight = [65, 70, 75, 82, 85][index];
        const modifier = range === 'Last 7 days' ? 0 :
                        range === 'Last 30 days' ? 5 :
                        10;
        point.style.setProperty('--y', `${baseHeight + modifier}%`);
    });
}

// Toast Notification System
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <div class="toast-content">
            <i class="fas fa-${getToastIcon(type)}"></i>
            <span>${message}</span>
        </div>
        <button class="toast-close">&times;</button>
    `;
    
    document.body.appendChild(toast);
    
    // Animate in
    setTimeout(() => {
        toast.classList.add('show');
    }, 100);
    
    // Auto remove
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 5000);
    
    // Manual close
    toast.querySelector('.toast-close').addEventListener('click', () => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    });
}

function getToastIcon(type) {
    const icons = {
        'success': 'check-circle',
        'warning': 'exclamation-triangle',
        'error': 'times-circle',
        'info': 'info-circle'
    };
    return icons[type] || 'info-circle';
}

// Add CSS for dynamic elements
const dynamicStyles = document.createElement('style');
dynamicStyles.textContent = `
    .timer-complete-notification {
        position: fixed;
        top: 1rem;
        right: 1rem;
        background: var(--card-bg);
        border-radius: var(--radius-lg);
        box-shadow: var(--shadow-xl);
        border: 1px solid var(--neutral-200);
        padding: 1rem;
        max-width: 350px;
        transform: translateX(120%);
        transition: transform 0.3s ease;
        z-index: 1000;
    }
    
    .timer-complete-notification.show {
        transform: translateX(0);
    }
    
    .notification-content {
        display: flex;
        align-items: flex-start;
        gap: 1rem;
    }
    
    .notification-content i {
        color: var(--accent-green);
        font-size: 1.5rem;
        flex-shrink: 0;
    }
    
    .notification-content h4 {
        font-size: 1rem;
        font-weight: 600;
        margin-bottom: 0.25rem;
    }
    
    .notification-content p {
        font-size: 0.875rem;
        color: var(--neutral-600);
    }
    
    .close-notification {
        background: none;
        border: none;
        font-size: 1.25rem;
        color: var(--neutral-500);
        cursor: pointer;
        padding: 0;
        line-height: 1;
    }
    
    .lesson-modal {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.8);
        z-index: 2000;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 1rem;
    }
    
    .lesson-modal-content {
        background: var(--card-bg);
        border-radius: var(--radius-xl);
        width: 100%;
        max-width: 800px;
        max-height: 90vh;
        display: flex;
        flex-direction: column;
        animation: modalSlideIn 0.3s ease;
    }
    
    .lesson-modal-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 1.5rem;
        border-bottom: 1px solid var(--neutral-200);
    }
    
    .lesson-modal-header h3 {
        font-size: 1.25rem;
        font-weight: 600;
        display: flex;
        align-items: center;
        gap: 0.75rem;
    }
    
    .close-lesson {
        background: none;
        border: none;
        font-size: 1.5rem;
        color: var(--neutral-500);
        cursor: pointer;
        width: 2rem;
        height: 2rem;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: var(--radius-full);
    }
    
    .close-lesson:hover {
        background: var(--neutral-100);
    }
    
    .lesson-video {
        flex: 1;
        padding: 2rem;
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--neutral-900);
    }
    
    .video-placeholder {
        text-align: center;
        color: white;
    }
    
    .video-placeholder i {
        font-size: 4rem;
        margin-bottom: 1rem;
        opacity: 0.5;
    }
    
    .lesson-actions {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 1.5rem;
        border-top: 1px solid var(--neutral-200);
    }
    
    .action-btn {
        padding: 0.75rem 1.5rem;
        border: 1px solid var(--neutral-300);
        background: white;
        border-radius: var(--radius-md);
        font-weight: 500;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .progress-indicator {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.5rem;
    }
    
    .feedback-popup {
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: var(--card-bg);
        border-radius: var(--radius-xl);
        box-shadow: var(--shadow-xl);
        padding: 2rem;
        max-width: 400px;
        width: 90%;
        z-index: 1000;
        animation: popIn 0.3s ease;
    }
    
    .feedback-popup.correct {
        border-top: 4px solid var(--accent-green);
    }
    
    .feedback-popup.incorrect {
        border-top: 4px solid var(--accent-red);
    }
    
    .feedback-header {
        display: flex;
        align-items: center;
        gap: 1rem;
        margin-bottom: 1rem;
    }
    
    .feedback-header i {
        font-size: 2rem;
    }
    
    .feedback-popup.correct .feedback-header i {
        color: var(--accent-green);
    }
    
    .feedback-popup.incorrect .feedback-header i {
        color: var(--accent-red);
    }
    
    .feedback-header h4 {
        font-size: 1.25rem;
        font-weight: 600;
    }
    
    .feedback-explanation {
        margin-top: 1rem;
        padding: 1rem;
        background: var(--neutral-50);
        border-radius: var(--radius-md);
        font-size: 0.875rem;
    }
    
    .close-feedback {
        width: 100%;
        margin-top: 1.5rem;
        padding: 0.75rem;
        background: var(--primary-500);
        color: white;
        border: none;
        border-radius: var(--radius-md);
        font-weight: 500;
        cursor: pointer;
    }
    
    .toast {
        position: fixed;
        bottom: 1rem;
        right: 1rem;
        background: var(--card-bg);
        border-radius: var(--radius-lg);
        box-shadow: var(--shadow-lg);
        padding: 1rem;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        max-width: 350px;
        transform: translateY(100%);
        opacity: 0;
        transition: all 0.3s ease;
        z-index: 1000;
    }
    
    .toast.show {
        transform: translateY(0);
        opacity: 1;
    }
    
    .toast-content {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        flex: 1;
    }
    
    .toast-content i {
        font-size: 1.25rem;
    }
    
    .toast-success .toast-content i {
        color: var(--accent-green);
    }
    
    .toast-warning .toast-content i {
        color: var(--accent-yellow);
    }
    
    .toast-error .toast-content i {
        color: var(--accent-red);
    }
    
    .toast-info .toast-content i {
        color: var(--primary-500);
    }
    
    .toast-close {
        background: none;
        border: none;
        font-size: 1.25rem;
        color: var(--neutral-500);
        cursor: pointer;
        padding: 0;
        line-height: 1;
    }
    
    .practice-option.selected {
        background: var(--primary-50);
        border-color: var(--primary-400);
    }
    
    .check-circle.completed {
        background: var(--accent-green);
        border-color: var(--accent-green);
        color: white;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    @keyframes popIn {
        from {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.9);
        }
        to {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
    }
    
    .closing {
        animation: fadeOut 0.3s ease forwards;
    }
    
    @keyframes fadeOut {
        from {
            opacity: 1;
        }
        to {
            opacity: 0;
        }
    }
`;
document.head.appendChild(dynamicStyles);

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateTimerDisplay();
    showToast('Welcome to StudyZen! Ready to ace your DSE?', 'info');
    
    // Simulate some initial data
    setTimeout(() => {
        updateGoalProgress();
        updateTaskCount();
    }, 1000);
});