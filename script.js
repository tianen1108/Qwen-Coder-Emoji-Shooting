// script.js - Emoji Physics Explosion (Fixed and Configurable)

// Canvas setup
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Configuration elements
const minEmojiCountElement = document.getElementById('minEmojiCount');
const maxEmojiCountElement = document.getElementById('maxEmojiCount');
const emissionIntervalElement = document.getElementById('emissionInterval');
const gravityElement = document.getElementById('gravity');

// Game state
let emojisShot = 0;
let physicsObjects = 0;
let isMouseDown = false;
let lastEmissionTime = 0;
let lastEmissionPos = { x: 0, y: 0 };

// Default configuration
let config = {
    minEmojiCount: 8,
    maxEmojiCount: 20,
    emissionInterval: 250, // milliseconds
    gravity: 0.2
};

// Physics constants
let GRAVITY = config.gravity;

// Arrays to hold game objects
let projectiles = [];
let particles = [];

// Extended Emoji options with more variety
const EMOJIS = [
    // Faces
    '😀', '😂', '🥰', '😎', '🤩', '😍', '🤗', '🤑', '🤠', '🥳', 
    '😇', '🥸', '😜', '🤪', '🥺', '😡', '🤯', '🥶', '😱', '👻',
    '😈', '👽', '🤖', '👾', '💩', '👏', '👍', '👎', '👌', '✌️',
    
    // Animals
    '🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯',
    '🦁', '🐮', '🐷', '🐸', '🐵', '🐔', '🐧', '🐦', '🐤', '🦆',
    '🦅', '🦉', '🦇', '🐺', '🐗', '🐴', '🦄', '🐝', '🐛', '🦋',
    
    // Food
    '🍇', '🍉', '🍊', '🍋', '🍌', '🍍', '🥭', '🍎', '🍏', '🍐',
    '🍑', '🍒', '🍓', '🥝', '🍅', '🥥', '🥑', '🍆', '🥔', '🥕',
    '🌽', '🌶', '🥒', '🥬', '🥦', '🧄', '🧅', '🍄', '🥜', '🌰',
    '🍞', '🥐', '🥖', '🥨', '🥯', '🥞', '🧇', '🧀', '🍖', '🍗',
    '🥩', '🥓', '🍔', '🍟', '🍕', '🌭', '🥪', '🌮', '🌯', '🥙',
    
    // Activities
    '⚽', '🏀', '🏈', '⚾', '🥎', '🎾', '🏐', '🏉', '🥏', '🎱',
    '🏓', '🏸', '🥅', '🏒', '🏑', '🥍', '🏏', '🎿', '🛷', '🥌',
    '🎯', '🪀', '🪁', '🎮', '🎲', '🧩', '♟', '🎭', '🎨', '🧵',
    
    // Travel
    '🚗', '🚕', '🚙', '🚌', '🚎', '🏎', '🚓', '🚑', '🚒', '🚐',
    '🚚', '🚛', '🚜', '🛴', '🚲', '🛵', '🏍', '🚨', '✈️', '🚀',
    '🛸', '🚁', '⛵', '🚤', '⛴', '🚢', '🚂', '🚝', '🚞', '🚊',
    
    // Objects
    '⌚', '📱', '📲', '💻', '⌨️', '🖥', '🖨', '🖱', '🖲', '💽',
    '💾', '💿', '📀', '🧮', '📞', '📷', '📸', '📺', '📻', '🎙',
    '🎚', '🎛', '🧭', '⏱', '⏲', '⏰', '🕰', '⌛', '⏳', '📡',
    '🔋', '🔌', '💡', '🔦', '🕯', '🪔', '🧯', '🛢', '💸', '💵',
    '💴', '💶', '💷', '💰', '💳', '💎', '⚖️', '🔧', '🔨', '⚒',
    
    // Symbols
    '❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '🤎', '💔',
    '❣️', '💕', '💞', '💓', '💗', '💖', '💘', '💝', '💟', '☮️',
    '✝️', '☪️', '🕉', '☸️', '✡️', '🔯', '🕎', '☯️', '☦️', '🛐',
    '⚛️', '🔥', '💥', '✨', '⭐', '🌟', '💫', '🎊', '🎉', '🧨',
    '🎈', '🏆', '🥇', '🥈', '🥉', '⚽', '⚾', '🏀', '🏈', '🎾',
    '🎯', '🎮', '🎲', '♟', '🎭', '🎨', '🎬', '🎤', '🎧', '🎼',
    '🎹', '🥁', '🎷', '🎺', '🎸', '🪕', '🎻', '🎯', '🎮', '🎲'
];

// DOM Elements
const emojisShotElement = document.getElementById('emojisShot');
const physicsObjectsElement = document.getElementById('physicsObjects');
const resetBtn = document.getElementById('resetBtn');

// Update stats display
function updateStats() {
    emojisShotElement.textContent = emojisShot;
    physicsObjectsElement.textContent = projectiles.length + particles.length;
}

// Get mouse position relative to canvas
function getMousePos(e) {
    const rect = canvas.getBoundingClientRect();
    return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
    };
}

// Update configuration from UI
function updateConfig() {
    config.minEmojiCount = parseInt(minEmojiCountElement.value);
    config.maxEmojiCount = parseInt(maxEmojiCountElement.value);
    config.emissionInterval = parseInt(emissionIntervalElement.value);
    config.gravity = parseFloat(gravityElement.value);
    GRAVITY = config.gravity;
    
    // Update displayed values
    document.getElementById('minEmojiCountValue').textContent = config.minEmojiCount;
    document.getElementById('maxEmojiCountValue').textContent = config.maxEmojiCount;
    document.getElementById('emissionIntervalValue').textContent = config.emissionInterval;
    document.getElementById('gravityValue').textContent = config.gravity;
}

// Projectile class
class Projectile {
    constructor(x, y, vx, vy, emoji) {
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.vy = vy;
        this.emoji = emoji;
        // 更合理的大小范围 (15-35像素)
        this.radius = 15 + Math.random() * 20;
        this.gravity = GRAVITY;
        this.bounce = 0.6 + Math.random() * 0.3; // Random bounce
        this.friction = 0.98 + Math.random() * 0.019; // Random friction
        this.active = true;
        this.rotation = Math.random() * Math.PI * 2; // Random start rotation
        this.rotationSpeed = (Math.random() - 0.5) * 0.2; // Random rotation speed
    }
    
    update() {
        // Apply gravity
        this.vy += this.gravity;
        
        // Apply velocity
        this.x += this.vx;
        this.y += this.vy;
        
        // Apply friction
        this.vx *= this.friction;
        this.vy *= this.friction;
        
        // Update rotation
        this.rotation += this.rotationSpeed;
        
        // Wall collisions (left and right)
        if (this.x - this.radius < 0) {
            this.x = this.radius;
            this.vx = -this.vx * this.bounce;
        } else if (this.x + this.radius > canvas.width) {
            this.x = canvas.width - this.radius;
            this.vx = -this.vx * this.bounce;
        }
        
        // Top boundary collision
        if (this.y - this.radius < 0) {
            this.y = this.radius;
            this.vy = -this.vy * this.bounce;
        }
        
        // Deactivate if out of bounds (bottom)
        if (this.y > canvas.height + 100) {
            this.active = false;
        }
    }
    
    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.font = `${this.radius * 2}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(this.emoji, 0, 0);
        ctx.restore();
    }
}

// Particle class (for effects)
class Particle {
    constructor(x, y, vx, vy, emoji) {
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.vy = vy;
        this.emoji = emoji;
        this.radius = 5 + Math.random() * 10;
        this.life = 20 + Math.floor(Math.random() * 20); // frames to live
        this.active = true;
    }
    
    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vy += 0.1; // light gravity
        this.life--;
        
        if (this.life <= 0) {
            this.active = false;
        }
    }
    
    draw() {
        ctx.globalAlpha = this.life / 40; // fade out
        ctx.font = `${this.radius}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(this.emoji, this.x, this.y);
        ctx.globalAlpha = 1.0;
    }
}

// Create explosion of emojis at position
function createEmojiExplosion(x, y) {
    // 控制emoji数量在合理范围
    const emojiCount = config.minEmojiCount + Math.floor(Math.random() * (config.maxEmojiCount - config.minEmojiCount + 1));
    
    for (let i = 0; i < emojiCount; i++) {
        const angle = Math.random() * Math.PI * 2; // Random angle
        // 调整速度范围使其更合理
        const speed = 1 + Math.random() * 6;
        const vx = Math.cos(angle) * speed;
        const vy = Math.sin(angle) * speed;
        
        projectiles.push(new Projectile(
            x,
            y,
            vx,
            vy,
            EMOJIS[Math.floor(Math.random() * EMOJIS.length)]
        ));
    }
    
    // Create initial explosion particles
    for (let i = 0; i < 15; i++) {
        particles.push(new Particle(
            x,
            y,
            (Math.random() - 0.5) * 10,
            (Math.random() - 0.5) * 10,
            '💥'
        ));
    }
    
    emojisShot += emojiCount;
    updateStats();
}

// Handle continuous emission when mouse is held down
function handleContinuousEmission() {
    if (!isMouseDown) return;
    
    const currentTime = Date.now();
    if (currentTime - lastEmissionTime >= config.emissionInterval) {
        // Check if position is within canvas bounds
        if (lastEmissionPos.x >= 0 && lastEmissionPos.x <= canvas.width && 
            lastEmissionPos.y >= 0 && lastEmissionPos.y <= canvas.height) {
            createEmojiExplosion(lastEmissionPos.x, lastEmissionPos.y);
            lastEmissionTime = currentTime;
        }
    }
}

// Main game loop
function gameLoop() {
    // Handle continuous emission
    handleContinuousEmission();
    
    // Clear canvas (白色背景)
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Update and draw projectiles
    for (let i = projectiles.length - 1; i >= 0; i--) {
        projectiles[i].update();
        projectiles[i].draw();
        
        if (!projectiles[i].active) {
            projectiles.splice(i, 1);
        }
    }
    
    // Update and draw particles
    for (let i = particles.length - 1; i >= 0; i--) {
        particles[i].update();
        particles[i].draw();
        
        if (!particles[i].active) {
            particles.splice(i, 1);
        }
    }
    
    // Update stats
    updateStats();
    
    // Continue the loop
    requestAnimationFrame(gameLoop);
}

// Event listeners
canvas.addEventListener('mousedown', (e) => {
    isMouseDown = true;
    const pos = getMousePos(e);
    lastEmissionPos = pos;
    createEmojiExplosion(pos.x, pos.y);
    lastEmissionTime = Date.now();
});

canvas.addEventListener('mousemove', (e) => {
    if (isMouseDown) {
        lastEmissionPos = getMousePos(e);
    }
});

canvas.addEventListener('mouseup', () => {
    isMouseDown = false;
});

canvas.addEventListener('mouseleave', () => {
    isMouseDown = false;
});

// Configuration event listeners
minEmojiCountElement.addEventListener('input', updateConfig);
maxEmojiCountElement.addEventListener('input', updateConfig);
emissionIntervalElement.addEventListener('input', updateConfig);
gravityElement.addEventListener('input', updateConfig);

resetBtn.addEventListener('click', () => {
    projectiles = [];
    particles = [];
    emojisShot = 0;
    updateStats();
});

// Initialize
updateConfig();
updateStats();
gameLoop();