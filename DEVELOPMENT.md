# Development Guide

## Project Structure

```
├── index.html          # Main HTML file with UI
├── script.js           # Physics engine and game logic
├── README.md           # User documentation
└── DEVELOPMENT.md      # This file
```

## How to Run Locally

1. Navigate to the project directory
2. Start a local server:
   ```bash
   python -m http.server 8000
   ```
3. Open http://localhost:8000 in your browser

## Key Components

### HTML (index.html)
- Canvas element for rendering
- Stats display
- Configurable parameters UI
- Reset button
- Responsive design with CSS

### JavaScript (script.js)

#### Main Classes
1. **Projectile** - Represents an emoji with physics properties
   - Position (x, y)
   - Velocity (vx, vy)
   - Gravity, bounce, friction
   - Rotation and rotation speed
   - Random size

2. **Particle** - Visual effects for explosions
   - Shorter lifespan
   - Fade out effect
   - Light gravity

#### Configuration System
- Real-time parameter adjustment
- Min/Max emoji count per explosion
- Emission interval for continuous mode
- Gravity strength

#### Physics Engine
- Gravity simulation
- Velocity calculations
- Boundary collision detection
- Energy loss on bounce

#### Event Handling
- Mouse click for single explosion
- Mouse hold for continuous emission
- Configurable emission interval
- Boundary checking

## Key Features and Fixes

### Continuous Emission Fix
- Fixed issue where holding mouse in one position would stop generating emojis
- Now uses a dedicated position tracking system
- Separate timer management for consistent emission intervals

### Configurable Parameters
- All key parameters are now user-adjustable through the UI
- Real-time updates without page refresh
- Value display for immediate feedback

## Customization Points

### Physics Constants
```javascript
let config = {
    minEmojiCount: 8,
    maxEmojiCount: 20,
    emissionInterval: 250, // milliseconds
    gravity: 0.2
};
```

### Emoji Properties
```javascript
this.radius = 15 + Math.random() * 20;  // Size range (15-35px)
this.bounce = 0.6 + Math.random() * 0.3; // Bounce coefficient
this.friction = 0.98 + Math.random() * 0.019; // Friction
```

### Emoji Selection
Modify the EMOJIS array to:
- Add new emoji types
- Remove existing ones
- Change the probability of certain emojis by adding them multiple times

## Performance Considerations

- Uses requestAnimationFrame for smooth rendering
- Automatically removes off-screen objects
- Configurable emission rate to prevent overload
- Efficient collision detection with canvas boundaries

## Browser Compatibility

- Requires HTML5 Canvas support
- Uses ES6 features (classes, arrow functions, const/let)
- Works in modern browsers (Chrome, Firefox, Safari, Edge)

## Configuration Details

### Min/Max Emoji Count
- Controls how many emojis are generated per explosion
- Min: 1-20 range
- Max: 1-50 range
- Random value selected between min and max for each explosion

### Emission Interval
- Controls how frequently emojis are generated when mouse is held down
- Range: 50-1000 milliseconds
- Default: 250ms (4 explosions per second)

### Gravity
- Controls the strength of downward acceleration
- Range: 0.0-1.0
- Default: 0.2
- Higher values make emojis fall faster