/**
 * Quizzify - Interactive Quiz Game Application
 * JavaScript Logic
 */

// ==========================================================================
// 1. Technical Quiz Questions Dataset
// ==========================================================================
const QUIZ_QUESTIONS = [
    {
        id: 1,
        type: 'single',
        question: 'Which HTML5 element is used to display self-contained content, such as illustrations, diagrams, or photos?',
        options: [
            '<picture>',
            '<figure>',
            '<aside>',
            '<details>'
        ],
        correct: 1, // <figure>
        explanation: 'The <figure> element represents self-contained content, optionally with a caption (<figcaption>), and is typically referenced as a single unit from the main flow of the document.'
    },
    {
        id: 2,
        type: 'single',
        question: 'Which of the following is NOT a JavaScript primitive data type?',
        options: [
            'Null',
            'Symbol',
            'Array',
            'Boolean'
        ],
        correct: 2, // Array
        explanation: 'In JavaScript, Arrays are object types, not primitives. Primitives include: Undefined, Null, Boolean, Number, String, Symbol, and BigInt.'
    },
    {
        id: 3,
        type: 'multi',
        question: 'Which of the following are valid ways to declare variables or constants in ES6? (Select all that apply)',
        options: [
            'var',
            'let',
            'const',
            'def'
        ],
        correct: [0, 1, 2], // var, let, const
        explanation: 'ES6 introduced let and const for block-scoped variables, while var remains valid for function-scoped variable declarations.'
    },
    {
        id: 4,
        type: 'fill',
        question: 'What CSS property controls the ordering of individual flex or grid items within their container?',
        correct: 'order',
        explanation: 'The CSS "order" property specifies the order used to lay out flex or grid items in their container. Items are sorted by ascending order values.'
    },
    {
        id: 5,
        type: 'single',
        question: 'What does the "defer" attribute in a <script> tag do?',
        options: [
            'Downloads the script asynchronously and runs it immediately, pausing HTML parsing.',
            'Downloads the script in parallel and executes it only after the HTML document is fully parsed.',
            'Stops HTML parsing until the script is fully downloaded and executed.',
            'Delays downloading the script until CSS is fully loaded.'
        ],
        correct: 1,
        explanation: 'The defer attribute tells the browser to download the script in the background and execute it after the HTML parsing is complete, preserving the script execution order.'
    },
    {
        id: 6,
        type: 'multi',
        question: 'Select all CSS display values that establish a new formatting context for layout. (Select all that apply)',
        options: [
            'flex',
            'grid',
            'block',
            'inline'
        ],
        correct: [0, 1], // flex, grid
        explanation: 'display: flex establishes a flex formatting context, and display: grid establishes a grid formatting context. block and inline participate in normal flow.'
    },
    {
        id: 7,
        type: 'fill',
        question: 'Which JavaScript array method creates a new array with all elements that pass the test implemented by the provided callback function?',
        correct: 'filter',
        explanation: 'The filter() method creates a shallow copy of a portion of a given array, filtered down to just the elements from the given array that pass the test.'
    },
    {
        id: 8,
        type: 'single',
        question: 'In the standard CSS Box Model, which area is situated between the padding and the margin?',
        options: [
            'Content',
            'Border',
            'Outline',
            'Scrollbar'
        ],
        correct: 1, // Border
        explanation: 'The border area wraps around the padding area of the box model. The sequence from inside to outside is: Content -> Padding -> Border -> Margin.'
    },
    {
        id: 9,
        type: 'multi',
        question: 'Which HTML5 input types are designed to launch specialized soft keyboards on mobile devices? (Select all that apply)',
        options: [
            'tel',
            'email',
            'url',
            'text'
        ],
        correct: [0, 1, 2], // tel, email, url
        explanation: 'Using tel, email, and url triggers matching phone, email, and URL/web keyboards respectively on mobile operating systems, improving user input experience.'
    },
    {
        id: 10,
        type: 'fill',
        question: 'What JavaScript browser API returns a Promise and is commonly used to perform asynchronous HTTP network requests?',
        correct: 'fetch',
        explanation: 'The Fetch API provides an interface for fetching resources asynchronously across the network. It uses Promises to handle responses cleanly.'
    }
];

// ==========================================================================
// 2. Synthesized Web Audio API Engine (No assets required)
// ==========================================================================
class SoundSynth {
    constructor() {
        this.ctx = null;
        this.enabled = true;
    }

    init() {
        if (!this.ctx) {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        }
    }

    toggle() {
        this.enabled = !this.enabled;
        return this.enabled;
    }

    playClick() {
        if (!this.enabled) return;
        this.init();
        try {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            
            osc.type = 'sine';
            osc.frequency.setValueAtTime(400, this.ctx.currentTime); // 400Hz
            osc.frequency.exponentialRampToValueAtTime(150, this.ctx.currentTime + 0.1);
            
            gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.1);
            
            osc.start();
            osc.stop(this.ctx.currentTime + 0.1);
        } catch (e) {
            console.error('Audio synthesis failed:', e);
        }
    }

    playCorrect() {
        if (!this.enabled) return;
        this.init();
        try {
            const now = this.ctx.currentTime;
            
            // Generate a bright chord (C5 followed by E5)
            const osc1 = this.ctx.createOscillator();
            const osc2 = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            
            osc1.connect(gain);
            osc2.connect(gain);
            gain.connect(this.ctx.destination);
            
            osc1.type = 'triangle';
            osc2.type = 'sine';
            
            // C5 = 523.25 Hz
            osc1.frequency.setValueAtTime(523.25, now);
            // E5 = 659.25 Hz
            osc2.frequency.setValueAtTime(523.25, now);
            osc2.frequency.setValueAtTime(659.25, now + 0.08);
            
            gain.gain.setValueAtTime(0.12, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
            
            osc1.start();
            osc2.start();
            osc1.stop(now + 0.45);
            osc2.stop(now + 0.45);
        } catch (e) {
            console.error('Audio synthesis failed:', e);
        }
    }

    playWrong() {
        if (!this.enabled) return;
        this.init();
        try {
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(140, now);
            osc.frequency.linearRampToValueAtTime(90, now + 0.25);
            
            // Lowpass filter to make it sound buzzy but not too harsh
            const filter = this.ctx.createBiquadFilter();
            filter.type = 'lowpass';
            filter.frequency.value = 500;
            osc.disconnect(gain);
            osc.connect(filter);
            filter.connect(gain);
            
            gain.gain.setValueAtTime(0.12, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
            
            osc.start();
            osc.stop(now + 0.28);
        } catch (e) {
            console.error('Audio synthesis failed:', e);
        }
    }

    playVictory() {
        if (!this.enabled) return;
        this.init();
        try {
            const now = this.ctx.currentTime;
            const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50]; // C arpeggio
            
            notes.forEach((freq, idx) => {
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                
                osc.type = 'sine';
                osc.frequency.setValueAtTime(freq, now + idx * 0.08);
                
                gain.gain.setValueAtTime(0, now + idx * 0.08);
                gain.gain.linearRampToValueAtTime(0.08, now + idx * 0.08 + 0.02);
                gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.3);
                
                osc.start(now + idx * 0.08);
                osc.stop(now + idx * 0.08 + 0.3);
            });
        } catch (e) {
            console.error('Audio synthesis failed:', e);
        }
    }
}

const Sound = new SoundSynth();

// ==========================================================================
// 3. Lightweight HTML5 Canvas Confetti Particle System
// ==========================================================================
class ConfettiSystem {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.isActive = false;
        this.colors = ['#00f2fe', '#4facfe', '#9d4edd', '#ff007f', '#00e676', '#ffea00'];
        
        window.addEventListener('resize', () => {
            if (this.isActive) this.resizeCanvas();
        });
    }

    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    start() {
        this.isActive = true;
        this.resizeCanvas();
        this.particles = [];
        for (let i = 0; i < 150; i++) {
            this.particles.push(this.createParticle());
        }
        this.loop();
    }

    stop() {
        this.isActive = false;
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }

    createParticle() {
        return {
            x: Math.random() * this.canvas.width,
            y: Math.random() * this.canvas.height - this.canvas.height,
            r: Math.random() * 6 + 4,
            d: Math.random() * this.canvas.height,
            color: this.colors[Math.floor(Math.random() * this.colors.length)],
            tilt: Math.random() * 10 - 5,
            tiltAngleIncremental: Math.random() * 0.07 + 0.02,
            tiltAngle: 0,
            speed: Math.random() * 3 + 2
        };
    }

    loop() {
        if (!this.isActive) return;
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach((p, idx) => {
            p.tiltAngle += p.tiltAngleIncremental;
            p.y += p.speed;
            p.x += Math.sin(p.tiltAngle) * 0.5;
            p.tilt = Math.sin(p.tiltAngle - idx/3) * 15;
            
            this.ctx.beginPath();
            this.ctx.lineWidth = p.r;
            this.ctx.strokeStyle = p.color;
            this.ctx.moveTo(p.x + p.tilt + p.r / 2, p.y);
            this.ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 2);
            this.ctx.stroke();
            
            // Recycle particle if offscreen
            if (p.y > this.canvas.height) {
                this.particles[idx] = this.createParticle();
                this.particles[idx].y = -20;
            }
        });
        
        requestAnimationFrame(() => this.loop());
    }
}

// ==========================================================================
// 4. Ambient Background Floating Particles
// ==========================================================================
function initBackgroundParticles() {
    const bg = document.getElementById('bg-particles');
    const particleCount = 40;
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'ambient-dot';
        
        const size = Math.random() * 4 + 2;
        const speed = Math.random() * 20 + 20;
        
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: rgba(255, 255, 255, ${Math.random() * 0.15 + 0.05});
            border-radius: 50%;
            top: ${Math.random() * 100}vh;
            left: ${Math.random() * 100}vw;
            pointer-events: none;
            box-shadow: 0 0 10px rgba(0, 242, 254, 0.2);
            animation: floatParticle ${speed}s linear infinite;
        `;
        bg.appendChild(particle);
    }
}

// Dynamic particle keyframe rule injector
const styleEl = document.createElement('style');
styleEl.innerHTML = `
@keyframes floatParticle {
    0% { transform: translateY(0) translateX(0); opacity: 0; }
    10% { opacity: 1; }
    90% { opacity: 1; }
    100% { transform: translateY(-100vh) translateX(50px); opacity: 0; }
}
`;
document.head.appendChild(styleEl);

// ==========================================================================
// 5. Quiz State & Application Controller
// ==========================================================================
const QuizApp = {
    // State
    playerName: '',
    questions: [],
    currentIndex: 0,
    userAnswers: {},     // Maps questionId -> raw answer format
    scores: {},          // Maps questionId -> boolean (correct/wrong)
    timeLogs: {},        // Maps questionId -> number of seconds spent
    timerVal: 20,        // Total time limit per question (seconds)
    timeRemaining: 20,
    timerInterval: null,
    totalQuizTime: 0,
    quizStartTime: null,
    confetti: null,

    // SVG Constant for Ring Timer
    TIMER_PERIMETER: 163.36, // 2 * PI * r = 2 * 3.14159 * 26

    // UI Cache
    screens: {
        start: document.getElementById('start-screen'),
        quiz: document.getElementById('quiz-screen'),
        results: document.getElementById('results-screen')
    },
    
    // Core Init
    init() {
        this.confetti = new ConfettiSystem('confetti-canvas');
        initBackgroundParticles();
        this.bindEvents();
    },

    bindEvents() {
        // Player Start Form
        const playerForm = document.getElementById('player-form');
        playerForm.addEventListener('submit', () => this.handleStartQuiz());

        // Nav Buttons
        document.getElementById('prev-btn').addEventListener('click', () => this.navigatePrev());
        document.getElementById('next-btn').addEventListener('click', () => this.navigateNext());
        document.getElementById('skip-btn').addEventListener('click', () => this.handleSkip());
        document.getElementById('submit-btn').addEventListener('click', () => this.handleSubmitAnswer());
        document.getElementById('restart-quiz-btn').addEventListener('click', () => this.handleRestart());
        
        // Sound Toggle
        const soundToggle = document.getElementById('sound-toggle-btn');
        soundToggle.addEventListener('click', () => {
            const enabled = Sound.toggle();
            Sound.playClick();
            document.getElementById('sound-icon-on').classList.toggle('hidden', !enabled);
            document.getElementById('sound-icon-off').classList.toggle('hidden', enabled);
        });

        // Key Press Navigation support
        document.addEventListener('keydown', (e) => {
            // Enter key submits or moves next if we are in quiz view
            if (this.screens.quiz.classList.contains('active')) {
                if (e.key === 'Enter') {
                    // Check if current question is fill/multi and submit is visible
                    const submitBtn = document.getElementById('submit-btn');
                    if (!submitBtn.classList.contains('hidden')) {
                        this.handleSubmitAnswer();
                    } else {
                        this.navigateNext();
                    }
                }
            }
        });
    },

    // ==========================================================================
    // 6. Navigation and State Modifiers
    // ==========================================================================
    handleStartQuiz() {
        Sound.playClick();
        const nameInput = document.getElementById('player-name');
        this.playerName = nameInput.value.trim() || 'Developer';
        document.getElementById('player-display').textContent = this.playerName;

        // Shuffle questions for randomized order & pick the full array
        this.questions = this.shuffleArray([...QUIZ_QUESTIONS]);
        this.currentIndex = 0;
        this.userAnswers = {};
        this.scores = {};
        this.timeLogs = {};
        this.totalQuizTime = 0;
        this.quizStartTime = Date.now();

        // Switch to Quiz Screen
        this.switchScreen('quiz');
        this.loadQuestion();
    },

    loadQuestion() {
        this.resetTimer();
        const q = this.questions[this.currentIndex];

        // Update progress indicators
        const progressPercentage = ((this.currentIndex) / this.questions.length) * 100;
        document.getElementById('quiz-progress-bar').style.width = `${progressPercentage}%`;
        document.getElementById('question-number-display').textContent = `Question ${this.currentIndex + 1} of ${this.questions.length}`;
        
        // Calc cumulative score dynamically
        let currentPoints = 0;
        Object.values(this.scores).forEach(isCorrect => {
            if (isCorrect) currentPoints += 10; // 10 pts per question
        });
        document.getElementById('score-display').textContent = `Score: ${currentPoints}`;

        // Populate question text
        document.getElementById('question-text').textContent = q.question;

        // Render code snippet if available
        const codeContainer = document.getElementById('code-snippet-container');
        const codeEl = document.getElementById('code-snippet');
        if (q.code) {
            codeContainer.classList.remove('hidden');
            codeEl.textContent = q.code;
        } else {
            codeContainer.classList.add('hidden');
        }

        // Render UI based on Question Type
        const answersContainer = document.getElementById('answers-container');
        const fillContainer = document.getElementById('fill-blank-container');
        
        answersContainer.innerHTML = '';
        fillContainer.classList.add('hidden');
        
        // Clear buttons
        document.getElementById('submit-btn').classList.add('hidden');
        document.getElementById('next-btn').classList.remove('hidden');

        // Check if question is already answered or skipped
        const existingAns = this.userAnswers[q.id];
        const isAnswered = existingAns !== undefined;

        if (q.type === 'single') {
            answersContainer.classList.remove('hidden');
            q.options.forEach((opt, idx) => {
                const button = document.createElement('button');
                button.className = `option-btn ${isAnswered && existingAns === idx ? 'selected' : ''}`;
                button.id = `opt-${idx}`;
                button.innerHTML = `
                    <span class="option-badge">${String.fromCharCode(65 + idx)}</span>
                    <span class="option-label">${this.escapeHTML(opt)}</span>
                `;
                
                // Disable changes if already answered (or allow changing if timer is running)
                if (isAnswered) {
                    button.disabled = true;
                    // Draw correct/wrong feedback on historical answers
                    const isCorrect = this.scores[q.id];
                    if (isCorrect && existingAns === idx) {
                        button.classList.add('correct-glow');
                    } else if (!isCorrect && existingAns === idx) {
                        button.classList.add('wrong-glow');
                    }
                    if (q.correct === idx) {
                        button.classList.add('correct-glow');
                    }
                } else {
                    button.addEventListener('click', () => this.handleSingleChoiceSelect(idx));
                }
                
                answersContainer.appendChild(button);
            });
            
            // If already answered, allow navigating forward. If not, next is blocked until they choose
            document.getElementById('next-btn').disabled = !isAnswered;

        } else if (q.type === 'multi') {
            answersContainer.classList.remove('hidden');
            document.getElementById('next-btn').classList.add('hidden');
            
            // Show Submit button
            const submitBtn = document.getElementById('submit-btn');
            submitBtn.classList.remove('hidden');
            submitBtn.disabled = isAnswered ? true : true; // Disabled initially unless items are checked

            q.options.forEach((opt, idx) => {
                const button = document.createElement('button');
                // Check if index was in the saved array
                const isSelected = isAnswered && existingAns.includes(idx);
                button.className = `option-btn multi ${isSelected ? 'selected' : ''}`;
                button.id = `opt-${idx}`;
                button.innerHTML = `
                    <span class="option-badge">${String.fromCharCode(65 + idx)}</span>
                    <span class="option-label">${this.escapeHTML(opt)}</span>
                `;

                if (isAnswered) {
                    button.disabled = true;
                    // Feedback highlighting
                    const isCorrectChoice = q.correct.includes(idx);
                    if (isSelected && isCorrectChoice) {
                        button.classList.add('correct-glow');
                    } else if (isSelected && !isCorrectChoice) {
                        button.classList.add('wrong-glow');
                    } else if (!isSelected && isCorrectChoice) {
                        // Highlight answer they missed
                        button.classList.add('correct-glow');
                    }
                } else {
                    button.addEventListener('click', () => this.handleMultiChoiceToggle(button, idx));
                }

                answersContainer.appendChild(button);
            });

            if (isAnswered) {
                // If reviewed, let them skip/go next with normal Next button
                submitBtn.classList.add('hidden');
                document.getElementById('next-btn').classList.remove('hidden');
                document.getElementById('next-btn').disabled = false;
            }

        } else if (q.type === 'fill') {
            fillContainer.classList.remove('hidden');
            answersContainer.classList.add('hidden');
            document.getElementById('next-btn').classList.add('hidden');
            
            const submitBtn = document.getElementById('submit-btn');
            submitBtn.classList.remove('hidden');
            
            const input = document.getElementById('fill-blank-input');
            input.value = isAnswered ? existingAns : '';
            input.disabled = isAnswered;
            input.className = ''; // remove glows

            if (isAnswered) {
                submitBtn.classList.add('hidden');
                document.getElementById('next-btn').classList.remove('hidden');
                document.getElementById('next-btn').disabled = false;
                
                // Add validation visual on input box
                const isCorrect = this.scores[q.id];
                input.classList.add(isCorrect ? 'correct-input' : 'wrong-input');
            } else {
                submitBtn.disabled = true;
                input.focus();
                
                // Enable submit button when there is text
                input.oninput = (e) => {
                    submitBtn.disabled = e.target.value.trim().length === 0;
                };
            }
        }

        // Prev Nav button state
        document.getElementById('prev-btn').disabled = this.currentIndex === 0;
        
        // Start ticking
        if (!isAnswered) {
            this.startTimer();
        } else {
            // Lock timer display at finished state
            const timerContainer = document.querySelector('.timer-container');
            timerContainer.classList.remove('warning');
            document.getElementById('timer-countdown').textContent = '✔';
            this.updateTimerRing(100);
        }
    },

    handleSingleChoiceSelect(optionIndex) {
        const q = this.questions[this.currentIndex];
        this.userAnswers[q.id] = optionIndex;
        
        // Stop timer
        this.stopTimer();

        // Lock all choices
        const buttons = document.querySelectorAll('.option-btn');
        buttons.forEach(btn => btn.disabled = true);

        // Highlight selected
        const selectedBtn = document.getElementById(`opt-${optionIndex}`);
        selectedBtn.classList.add('selected');

        // Evaluate
        const isCorrect = optionIndex === q.correct;
        this.scores[q.id] = isCorrect;
        
        // Log time spent
        this.timeLogs[q.id] = this.timerVal - this.timeRemaining;

        if (isCorrect) {
            Sound.playCorrect();
            selectedBtn.classList.add('correct-glow');
        } else {
            Sound.playWrong();
            selectedBtn.classList.add('wrong-glow');
            // Highlight correct one
            document.getElementById(`opt-${q.correct}`).classList.add('correct-glow');
        }

        // Enable navigation and auto advance after 1.5s
        document.getElementById('next-btn').disabled = false;
        setTimeout(() => {
            // Auto advance only if user is still on this same question card
            if (this.currentIndex === this.questions.indexOf(q)) {
                this.navigateNext();
            }
        }, 1500);
    },

    handleMultiChoiceToggle(button, idx) {
        button.classList.toggle('selected');
        
        // Gather selected array
        const selectedButtons = document.querySelectorAll('.option-btn.selected');
        const submitBtn = document.getElementById('submit-btn');
        submitBtn.disabled = selectedButtons.length === 0;
        
        Sound.playClick();
    },

    handleSubmitAnswer() {
        const q = this.questions[this.currentIndex];
        this.stopTimer();
        this.timeLogs[q.id] = this.timerVal - this.timeRemaining;

        if (q.type === 'multi') {
            const selectedButtons = document.querySelectorAll('.option-btn.selected');
            const selectedIndices = Array.from(selectedButtons).map(btn => parseInt(btn.id.split('-')[1]));
            this.userAnswers[q.id] = selectedIndices;

            // Evaluate
            const correctSet = q.correct;
            const isCorrect = selectedIndices.length === correctSet.length && 
                              selectedIndices.every(val => correctSet.includes(val));
            this.scores[q.id] = isCorrect;

            // Highlight items
            const buttons = document.querySelectorAll('.option-btn');
            buttons.forEach(btn => {
                btn.disabled = true;
                const idx = parseInt(btn.id.split('-')[1]);
                const isSelected = selectedIndices.includes(idx);
                const isCorrectChoice = correctSet.includes(idx);

                if (isSelected && isCorrectChoice) {
                    btn.classList.add('correct-glow');
                } else if (isSelected && !isCorrectChoice) {
                    btn.classList.add('wrong-glow');
                } else if (!isSelected && isCorrectChoice) {
                    btn.classList.add('correct-glow');
                }
            });

            if (isCorrect) {
                Sound.playCorrect();
            } else {
                Sound.playWrong();
            }

        } else if (q.type === 'fill') {
            const input = document.getElementById('fill-blank-input');
            const val = input.value.trim();
            this.userAnswers[q.id] = val;
            input.disabled = true;

            const isCorrect = val.toLowerCase() === q.correct.toLowerCase();
            this.scores[q.id] = isCorrect;

            if (isCorrect) {
                Sound.playCorrect();
                input.classList.add('correct-input');
            } else {
                Sound.playWrong();
                input.classList.add('wrong-input');
            }
        }

        // Show Next button and enable it
        document.getElementById('submit-btn').classList.add('hidden');
        const nextBtn = document.getElementById('next-btn');
        nextBtn.classList.remove('hidden');
        nextBtn.disabled = false;

        // Auto-advance
        setTimeout(() => {
            if (this.currentIndex === this.questions.indexOf(q)) {
                this.navigateNext();
            }
        }, 1800);
    },

    handleSkip() {
        Sound.playClick();
        const q = this.questions[this.currentIndex];
        this.stopTimer();

        // Mark as skipped (null answers / incorrect score)
        this.userAnswers[q.id] = null;
        this.scores[q.id] = false; 
        this.timeLogs[q.id] = this.timerVal - this.timeRemaining;

        this.navigateNext();
    },

    navigatePrev() {
        if (this.currentIndex > 0) {
            Sound.playClick();
            this.currentIndex--;
            this.loadQuestion();
        }
    },

    navigateNext() {
        if (this.currentIndex < this.questions.length - 1) {
            Sound.playClick();
            this.currentIndex++;
            this.loadQuestion();
        } else {
            // End of Quiz
            this.evaluateAndShowResults();
        }
    },

    evaluateAndShowResults() {
        this.stopTimer();
        this.totalQuizTime = Math.round((Date.now() - this.quizStartTime) / 1000);
        
        // Count score variables
        let correctCount = 0;
        let totalCount = this.questions.length;
        
        this.questions.forEach(q => {
            if (this.scores[q.id] === true) {
                correctCount++;
            }
        });

        const scorePercent = Math.round((correctCount / totalCount) * 100);

        // Set screen texts
        document.getElementById('congrats-text').textContent = `Outstanding work, ${this.playerName}!`;
        document.getElementById('score-percent').textContent = `${scorePercent}%`;
        document.getElementById('score-raw').textContent = `${correctCount} / ${totalCount}`;
        
        // Set Statistics Grid values
        document.getElementById('stat-accuracy').textContent = `${scorePercent}%`;
        
        // Calculate solved count (excluding skipped / unanswered)
        let solvedCount = 0;
        Object.values(this.userAnswers).forEach(val => {
            if (val !== null && val !== undefined) solvedCount++;
        });
        document.getElementById('stat-solved').textContent = `${solvedCount} / ${totalCount}`;
        document.getElementById('stat-time').textContent = `${this.totalQuizTime}s`;

        // Calculate custom badge rank
        let rank = 'Code Intern';
        let badgeClass = 'badge-glow';
        if (scorePercent >= 90) {
            rank = 'Senior Architect';
            this.confetti.start(); // Start celebrating!
            Sound.playVictory();
        } else if (scorePercent >= 70) {
            rank = 'Full Stack Dev';
            this.confetti.start();
            Sound.playVictory();
        } else if (scorePercent >= 40) {
            rank = 'Junior Dev';
            Sound.playVictory();
        } else {
            rank = 'Code Intern';
        }
        
        const badgeEl = document.getElementById('stat-badge');
        badgeEl.textContent = rank;
        badgeEl.className = `stat-value ${badgeClass}`;

        // SVG Results circle fill math
        const offset = 314.16 * (1 - (scorePercent / 100));
        document.getElementById('score-progress').style.strokeDashoffset = offset;

        // Render detailed breakdown list
        this.renderReviewList();

        // Display results page
        this.switchScreen('results');
    },

    renderReviewList() {
        const listContainer = document.getElementById('review-list');
        listContainer.innerHTML = '';

        this.questions.forEach((q, idx) => {
            const isCorrect = this.scores[q.id];
            const userAns = this.userAnswers[q.id];
            let statusClass = 'incorrect';
            let statusIcon = '✗';
            
            if (isCorrect) {
                statusClass = 'correct';
                statusIcon = '✓';
            } else if (userAns === null || userAns === undefined) {
                statusClass = 'skipped';
                statusIcon = '↷';
            }

            const item = document.createElement('div');
            item.className = `review-item ${statusClass}`;
            
            // Build visual representations of the answers
            let answersDetailsHTML = '';
            if (q.type === 'single') {
                const userChoice = userAns !== null ? q.options[userAns] : 'Skipped';
                const correctChoice = q.options[q.correct];
                
                answersDetailsHTML = `
                    <div class="review-answer-line ${isCorrect ? 'user-correct' : 'user-incorrect'}">
                        <strong>Your Answer:</strong> ${this.escapeHTML(userChoice)} ${isCorrect ? '' : `(${statusIcon})`}
                    </div>
                    ${!isCorrect ? `
                    <div class="review-answer-line correct-ref">
                        <strong>Correct Answer:</strong> ${this.escapeHTML(correctChoice)}
                    </div>` : ''}
                `;
            } else if (q.type === 'multi') {
                let userChoiceText = 'Skipped';
                if (userAns && userAns.length > 0) {
                    userChoiceText = userAns.map(index => q.options[index]).join(', ');
                }
                const correctChoicesText = q.correct.map(index => q.options[index]).join(', ');
                
                answersDetailsHTML = `
                    <div class="review-answer-line ${isCorrect ? 'user-correct' : 'user-incorrect'}">
                        <strong>Your Answers:</strong> ${this.escapeHTML(userChoiceText)}
                    </div>
                    ${!isCorrect ? `
                    <div class="review-answer-line correct-ref">
                        <strong>Correct Set:</strong> ${this.escapeHTML(correctChoicesText)}
                    </div>` : ''}
                `;
            } else if (q.type === 'fill') {
                const userChoice = userAns || 'Skipped';
                
                answersDetailsHTML = `
                    <div class="review-answer-line ${isCorrect ? 'user-correct' : 'user-incorrect'}">
                        <strong>Your Input:</strong> ${this.escapeHTML(userChoice)}
                    </div>
                    ${!isCorrect ? `
                    <div class="review-answer-line correct-ref">
                        <strong>Correct Answer:</strong> ${this.escapeHTML(q.correct)}
                    </div>` : ''}
                `;
            }

            item.innerHTML = `
                <div class="review-q-text">${idx + 1}. ${this.escapeHTML(q.question)}</div>
                <div class="review-answers-compare">
                    ${answersDetailsHTML}
                </div>
                <div style="font-size: 0.85rem; color: var(--text-muted); margin-top: 8px; line-height: 1.4;">
                    <strong>Explanation:</strong> ${this.escapeHTML(q.explanation)}
                </div>
            `;
            
            listContainer.appendChild(item);
        });
    },

    handleRestart() {
        Sound.playClick();
        this.confetti.stop();
        this.switchScreen('start');
        
        // Reset player fields
        document.getElementById('player-name').value = '';
    },

    // ==========================================================================
    // 7. Timer Mechanics
    // ==========================================================================
    startTimer() {
        this.timeRemaining = this.timerVal;
        const countdownEl = document.getElementById('timer-countdown');
        const timerContainer = document.querySelector('.timer-container');
        
        countdownEl.textContent = this.timeRemaining;
        timerContainer.classList.remove('warning');
        this.updateTimerRing(100);

        this.timerInterval = setInterval(() => {
            this.timeRemaining--;
            countdownEl.textContent = this.timeRemaining;

            // Warning color trigger at <= 5s
            if (this.timeRemaining <= 5) {
                timerContainer.classList.add('warning');
            }

            // Update Circle Ring offset
            const fillPercent = (this.timeRemaining / this.timerVal) * 100;
            this.updateTimerRing(fillPercent);

            if (this.timeRemaining <= 0) {
                this.handleTimerExpiration();
            }
        }, 1000);
    },

    stopTimer() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
    },

    resetTimer() {
        this.stopTimer();
        this.timeRemaining = this.timerVal;
    },

    updateTimerRing(percent) {
        const offset = this.TIMER_PERIMETER - (this.TIMER_PERIMETER * (percent / 100));
        document.getElementById('timer-progress').style.strokeDashoffset = offset;
    },

    handleTimerExpiration() {
        this.stopTimer();
        Sound.playWrong();

        const q = this.questions[this.currentIndex];
        
        // Auto mark as incorrect
        this.userAnswers[q.id] = null;
        this.scores[q.id] = false;
        this.timeLogs[q.id] = this.timerVal;

        // Perform feedback visualization depending on type
        if (q.type === 'single') {
            const correctBtn = document.getElementById(`opt-${q.correct}`);
            if (correctBtn) correctBtn.classList.add('correct-glow');
            
            // Lock all options
            document.querySelectorAll('.option-btn').forEach(btn => btn.disabled = true);
        } else if (q.type === 'multi') {
            document.getElementById('submit-btn').classList.add('hidden');
            document.getElementById('next-btn').classList.remove('hidden');
            
            // Highlight the correct ones that were missed
            q.correct.forEach(idx => {
                const btn = document.getElementById(`opt-${idx}`);
                if (btn) btn.classList.add('correct-glow');
            });
            document.querySelectorAll('.option-btn').forEach(btn => btn.disabled = true);
        } else if (q.type === 'fill') {
            document.getElementById('submit-btn').classList.add('hidden');
            document.getElementById('next-btn').classList.remove('hidden');
            
            const input = document.getElementById('fill-blank-input');
            input.disabled = true;
            input.classList.add('wrong-input');
        }

        // Enable next button and auto transition after 2s
        document.getElementById('next-btn').disabled = false;
        setTimeout(() => {
            if (this.currentIndex === this.questions.indexOf(q)) {
                this.navigateNext();
            }
        }, 2000);
    },

    // ==========================================================================
    // 8. Utilities
    // ==========================================================================
    switchScreen(screenKey) {
        Object.values(this.screens).forEach(screen => {
            screen.classList.remove('active');
        });
        this.screens[screenKey].classList.add('active');
    },

    shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    },

    escapeHTML(str) {
        if (typeof str !== 'string') return str;
        return str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }
};

// Initialize app when DOM loaded
document.addEventListener('DOMContentLoaded', () => {
    QuizApp.init();
});
