// class LoaderManager {
//     constructor() {
//         this.emojis = ['🎉', '🎊', '✨', '🌟', '💥', '🎈', '🎆', '🚀', '🎯', '⚡'];
//         this.init();
//     }

//     init() {
//         if (this.checkLoaderStatus()) {
//             this.setupLoader();
//         }
//     }

//     checkLoaderStatus() {
//         const skipLoader = new URLSearchParams(window.location.search).get('skip_loader');
        
//         if (skipLoader === 'true') {
//             document.body.classList.add('no-loader');
//             return false;
//         }
//         return true;
//     }

//     skipLoader() {
//         const loaderOverlay = document.getElementById('loader-overlay');
//         const mainContent = document.getElementById('main-content');
        
//         if (loaderOverlay) {
//             loaderOverlay.style.display = 'none';
//         }
//         if (mainContent) {
//             mainContent.style.display = 'block';
//         }
        
//         // Store in localStorage
//         localStorage.setItem('loaderShown', 'true');
//     }

//     createParticles() {
//         const container = document.getElementById('particles-container');
//         if (!container) return;
        
//         for (let i = 0; i < 15; i++) {
//             const particle = document.createElement('div');
//             particle.className = 'particle';
//             particle.style.left = Math.random() * 100 + '%';
//             particle.style.animationDuration = (Math.random() * 4 + 4) + 's';
//             particle.style.animationDelay = Math.random() * 2 + 's';
//             container.appendChild(particle);
//         }
//     }

//     simulateProgress() {
//         const progressBar = document.getElementById('progress-bar');
//         const loadingText = document.getElementById('loading-text');
        
//         if (!progressBar || !loadingText) return;
        
//         let progress = 0;
        
//         const interval = setInterval(() => {
//             progress += Math.random() * 15 + 5;
//             if (progress > 100) progress = 100;
            
//             progressBar.style.width = progress + '%';
//             loadingText.textContent = `LOADING... ${Math.floor(progress)}%`;
            
//             if (progress >= 100) {
//                 clearInterval(interval);
//                 loadingText.textContent = 'READY! 🎉';
//             }
//         }, 200);
//     }

//     setupLoader() {
//         // Set random emoji
//         const emojiElement = document.getElementById('emoji');
//         if (emojiElement) {
//             emojiElement.textContent = this.emojis[Math.floor(Math.random() * this.emojis.length)];
//         }

//         // Create particles and start progress
//         this.createParticles();
//         this.simulateProgress();

//         window.addEventListener('load', () => {
//             setTimeout(() => {
//                 this.startBurstSequence();
//             }, 3000);
//         });
//     }

//     startBurstSequence() {
//         const ball = document.getElementById('ball');
//         const emoji = document.getElementById('emoji');
//         const loaderOverlay = document.getElementById('loader-overlay');
//         const mainContent = document.getElementById('main-content');
//         const sparkles = document.querySelectorAll('.sparkle');

//         if (!ball || !emoji || !loaderOverlay || !mainContent) return;

//         // Add screen shake
//         document.body.classList.add('screen-shake');
//         ball.classList.add('burst');

//         setTimeout(() => document.body.classList.remove('screen-shake'), 600);

//         setTimeout(() => {
//             ball.style.display = 'none';
//             emoji.classList.add('show');
            
//             sparkles.forEach((sparkle, index) => {
//                 setTimeout(() => sparkle.classList.add('show'), index * 150);
//             });

//             setTimeout(() => {
//                 loaderOverlay.style.display = 'none';
//                 mainContent.style.display = 'block';
                
//                 // Store in localStorage
//                 localStorage.setItem('loaderShown', 'true');
//             }, 2500);
//         }, 500);
//     }
// }

// // Initialize loader
// document.addEventListener('DOMContentLoaded', () => {
//     window.loaderManager = new LoaderManager();
// });

// // Make skipLoader available globally
// window.skipLoader = () => {
//     if (window.loaderManager) {
//         window.loaderManager.skipLoader();
//     }
// };



// 2nd One

class LoaderManager {
    constructor() {
        this.emojis = ['🎉', '🎊', '✨', '🌟', '💥', '🎈', '🎆', '🚀', '🎯', '⚡'];
        this.init();
    }

    init() {
        if (this.checkLoaderStatus()) {
            this.setupLoader();
        }
    }

    checkLoaderStatus() {
        // Check if loader is globally disabled
        const loaderEnabled = document.body.dataset.loaderEnabled !== 'false';
        
        if (!loaderEnabled) {
            document.body.classList.add('no-loader');
            return false;
        }
        
        // Only skip if explicitly requested via URL parameter
        const skipLoader = new URLSearchParams(window.location.search).get('skip_loader');
        
        if (skipLoader === 'true') {
            document.body.classList.add('no-loader');
            return false;
        }
        
        // REMOVED: localStorage check - now shows every time
        return true;
    }

    skipLoader() {
        const loaderOverlay = document.getElementById('loader-overlay');
        const mainContent = document.getElementById('main-content');
        
        if (loaderOverlay) {
            loaderOverlay.style.display = 'none';
        }
        if (mainContent) {
            mainContent.style.display = 'block';
        }
        
        // Don't store in localStorage - removed persistence
        console.log('Loader skipped for this page load only');
    }

    // Add method to permanently disable loader
    disableLoaderPermanently() {
        // Make AJAX request to Django to disable loader globally
        fetch('/disable-loader/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRFToken': this.getCsrfToken()
            },
            body: JSON.stringify({ action: 'disable_loader' })
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                alert('Loader has been disabled permanently. Refresh the page to see the effect.');
                // Store in localStorage as backup
                localStorage.setItem('loaderPermanentlyDisabled', 'true');
            }
        })
        .catch(error => {
            console.error('Error disabling loader:', error);
            // Fallback to localStorage only
            localStorage.setItem('loaderPermanentlyDisabled', 'true');
            alert('Loader disabled locally. To disable globally, please contact administrator.');
        });
    }

    // Add method to re-enable loader
    enableLoaderPermanently() {
        fetch('/enable-loader/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRFToken': this.getCsrfToken()
            },
            body: JSON.stringify({ action: 'enable_loader' })
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                alert('Loader has been enabled permanently. Refresh the page to see the effect.');
                localStorage.removeItem('loaderPermanentlyDisabled');
            }
        })
        .catch(error => {
            console.error('Error enabling loader:', error);
        });
    }

    getCsrfToken() {
        return document.querySelector('[name=csrfmiddlewaretoken]')?.value || 
               document.querySelector('meta[name="csrf-token"]')?.content || '';
    }

    createParticles() {
        const container = document.getElementById('particles-container');
        if (!container) return;
        
        for (let i = 0; i < 15; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDuration = (Math.random() * 4 + 4) + 's';
            particle.style.animationDelay = Math.random() * 2 + 's';
            container.appendChild(particle);
        }
    }

    simulateProgress() {
        const progressBar = document.getElementById('progress-bar');
        const loadingText = document.getElementById('loading-text');
        
        if (!progressBar || !loadingText) return;
        
        let progress = 0;
        
        const interval = setInterval(() => {
            progress += Math.random() * 15 + 5;
            if (progress > 100) progress = 100;
            
            progressBar.style.width = progress + '%';
            loadingText.textContent = `LOADING... ${Math.floor(progress)}%`;
            
            if (progress >= 100) {
                clearInterval(interval);
                loadingText.textContent = 'READY! 🎉';
            }
        }, 200);
    }

    setupLoader() {
        // Set random emoji
        const emojiElement = document.getElementById('emoji');
        if (emojiElement) {
            emojiElement.textContent = this.emojis[Math.floor(Math.random() * this.emojis.length)];
        }

        // Create particles and start progress
        this.createParticles();
        this.simulateProgress();

        window.addEventListener('load', () => {
            setTimeout(() => {
                this.startBurstSequence();
            }, 3000);
        });
    }

    startBurstSequence() {
        const ball = document.getElementById('ball');
        const emoji = document.getElementById('emoji');
        const loaderOverlay = document.getElementById('loader-overlay');
        const mainContent = document.getElementById('main-content');
        const sparkles = document.querySelectorAll('.sparkle');

        if (!ball || !emoji || !loaderOverlay || !mainContent) return;

        // Add screen shake
        document.body.classList.add('screen-shake');
        ball.classList.add('burst');

        setTimeout(() => document.body.classList.remove('screen-shake'), 600);

        setTimeout(() => {
            ball.style.display = 'none';
            emoji.classList.add('show');
            
            sparkles.forEach((sparkle, index) => {
                setTimeout(() => sparkle.classList.add('show'), index * 150);
            });

            setTimeout(() => {
                loaderOverlay.style.display = 'none';
                mainContent.style.display = 'block';
                
                // REMOVED: localStorage persistence - shows every time now
                console.log('Loader completed - will show again on next reload');
            }, 2500);
        }, 500);
    }
}

// Initialize loader
document.addEventListener('DOMContentLoaded', () => {
    window.loaderManager = new LoaderManager();
});

// Make functions available globally
window.skipLoader = () => {
    if (window.loaderManager) {
        window.loaderManager.skipLoader();
    }
};

window.disableLoaderPermanently = () => {
    if (window.loaderManager) {
        if (confirm('Are you sure you want to disable the loader permanently? This will affect all future visits.')) {
            window.loaderManager.disableLoaderPermanently();
        }
    }
};

window.enableLoaderPermanently = () => {
    if (window.loaderManager) {
        window.loaderManager.enableLoaderPermanently();
    }
};
