# Emoji Physics Explosion

An interactive web application that creates physics-based emoji explosions with realistic gravity and collision effects.

## Features

- Click anywhere on the canvas to create an explosion of emojis
- Hold down the mouse button to continuously generate emojis at the cursor position
- Realistic physics simulation with gravity, velocity, bouncing, and friction
- Over 200 different emoji types
- Random size, speed, and rotation for each emoji
- Boundary collisions (emojis bounce off the edges of the canvas)
- Particle effects for visual enhancement
- Stats tracking (emojis shot, active physics objects)

## How to Use

1. Open `index.html` in a web browser
2. Click anywhere on the white canvas to create an explosion of emojis
3. Hold down the mouse button to continuously generate emojis at the cursor position
4. Move the cursor while holding the mouse button to create a trail of emojis
5. Use the "Reset" button to clear all active emojis

## Technical Details

- Built with HTML5 Canvas and vanilla JavaScript
- No external dependencies
- Physics engine simulates gravity, velocity, and collisions
- Emojis have random properties (size, speed, rotation)
- Frame rate optimized with requestAnimationFrame
- Continuous emission controlled with a 250ms interval

## File Structure

- `index.html` - Main HTML file with UI and styling
- `script.js` - JavaScript physics engine and game logic

## Physics Simulation

- Gravity: Constant downward acceleration
- Velocity: Initial speed in random directions
- Bounce: Energy loss on collision with boundaries
- Friction: Gradual slowdown over time
- Rotation: Random rotation speed for visual effect

## Emoji Types

The application includes over 200 different emoji types across categories:
- Faces and emotions
- Animals
- Food
- Activities and sports
- Transportation
- Objects
- Symbols

## Customization

You can easily customize:
- Gravity strength (GRAVITY constant in script.js)
- Emission interval (emissionInterval in script.js)
- Emoji size range (radius calculation in Projectile class)
- Bounce and friction coefficients
- Emoji types (EMOJIS array in script.js)