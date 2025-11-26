/**
 * @author Miri Manzarshohi Dilovar
 * Configuration Constants - Single source of truth for all configuration values
 */
"use strict";

var CONFIG = {
    // Cube rendering
    CUBIE_SIZE: 200,

    // Cube size constraints
    DEFAULT_CUBE_SIZE: 3,
    MIN_CUBE_SIZE: 2,
    MAX_CUBE_SIZE: 10,

    // Performance settings
    TEXTURE_THRESHOLD: 5,  // Use textures for cubes <= this size

    // Animation settings
    DEFAULT_RENDERS_PER_MOVE: 26,
    FAST_RENDERS_PER_MOVE: 10,

    // Scrambling
    SCRAMBLE_MULTIPLIER: 5,  // Number of random moves = cube_size * this

    // Camera settings
    CAMERA_VIEW_ANGLE: 45,
    CAMERA_NEAR: 0.1,
    CAMERA_FAR: 20000,
    CAMERA_MIN_DISTANCE_FACTOR: 2.5,
    CAMERA_MAX_DISTANCE_OFFSET_FACTOR: 2.5,
    CAMERA_START_POSITION: { x: 1000, y: 1000, z: 1000 },

    // Scene settings
    SCENE_BG_COLOR: 0xf0f0f0,
    SPOTLIGHT_COLOR: 0xffffff,
    SPOTLIGHT_INTENSITY: 1.5,

    // Controls
    TRACKBALL_ROTATE_SPEED: 5,

    // Window
    CANVAS_HEIGHT_FACTOR: 0.80  // Canvas takes 80% of window height
};
