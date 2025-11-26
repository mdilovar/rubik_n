/**
 * @author Miri Manzarshohi Dilovar
 */
"use strict";
/*
global THREE requestAnimationFrame timer loadGame onCanvasTouchEnd
onCanvasTouchMove onCanvasMouseMove onCanvasMouseDown onCanvasMouseUp onCanvasTouchStart
CONFIG ColorSystem
*/
//global scene variables
var renderer, camera, scene, flashlight, controls, canvas_div, Detector;
var AXIS = {
    X: "x",
    Y: "y",
    Z: "z"
};

// Use ColorSystem for all color data
var color_codes = ColorSystem.getColorCodes();
var textures = ColorSystem.getTextures();
var colors = ColorSystem.getColorNames();
var colors_normal_order = ColorSystem.getOrderedColorNames();

//set cubicle size from CONFIG
var cubieSize = CONFIG.CUBIE_SIZE;
//..and the Cube object
var theCube;

var CubeletType = {
    CORNER: 3,
    EDGE: 2,
    MIDDLE: 1
};

function setup() {
    //setup all the scene objects
    setupScene();
    //load the game
    loadGame();
    //start the animation
    draw();
}

function setupScene() {
    //create the renderer, the camera, and the scene
    if (!Detector.webgl) { //Detector.addGetWebGLMessage();
        console.log('WebGL not supported!!! Falling back to CanvasRenderer.');
        renderer = new THREE.CanvasRenderer({
            antialias: true
        });
    } else {
        renderer = new THREE.WebGLRenderer({
            antialias: true
        });
    }
    //set the starting width and heigh of the scene
    var WIDTH = window.innerWidth,
        HEIGHT = window.innerHeight * CONFIG.CANVAS_HEIGHT_FACTOR;
    //set starting camera attributes from CONFIG
    var VIEW_ANGLE = CONFIG.CAMERA_VIEW_ANGLE,
        ASPECT = WIDTH / HEIGHT,
        NEAR = CONFIG.CAMERA_NEAR,
        FAR = CONFIG.CAMERA_FAR;

    camera = new THREE.PerspectiveCamera(VIEW_ANGLE, ASPECT, NEAR, FAR);
    scene = new THREE.Scene();
    //set the camera starting position
    camera.position.copy(CONFIG.CAMERA_START_POSITION);
    // and the camera to the scene
    scene.add(camera);
    //create a flashlight
    flashlight = new THREE.SpotLight(CONFIG.SPOTLIGHT_COLOR, CONFIG.SPOTLIGHT_INTENSITY);
    //add the flashlight to the camera
    camera.add(flashlight);
    flashlight.position.set(0, 0, 1);
    flashlight.target = camera;
    //start the WebGLRenderer
    renderer.setSize(WIDTH, HEIGHT);
    renderer.setClearColor(CONFIG.SCENE_BG_COLOR);
    // render once just for the bg color
    renderer.render(scene, camera);
    //attach the renderer canvas to the DOM body
    canvas_div = document.getElementById('canvas_div');
    canvas_div.appendChild(renderer.domElement);
    // set up controls
    //controls = new THREE.OrbitControls( camera, renderer.domElement ); // OrbitControls has a natural 'up', TrackballControls doesn't.
    controls = new THREE.TrackballControls(camera, renderer.domElement);
    controls.noPan = true;
    controls.rotateSpeed = CONFIG.TRACKBALL_ROTATE_SPEED;
    //add window resize listener to redraw everything in case of windaw size change
    window.addEventListener('resize', onWindowResize, false);
    renderer.domElement.addEventListener('mousemove', onCanvasMouseMove, false);
    renderer.domElement.addEventListener('mousedown', onCanvasMouseDown, false);
    renderer.domElement.addEventListener('mouseup', onCanvasMouseUp, false);
    renderer.domElement.addEventListener('touchstart', onCanvasTouchStart, false);
    renderer.domElement.addEventListener('touchend', onCanvasTouchEnd, false);
    renderer.domElement.addEventListener('touchmove', onCanvasTouchMove, false);
    // var axisHelper = new THREE.AxisHelper(1000);
    // scene.add( axisHelper );
}

function onWindowResize(e) {
    //update camera and renderer in case of window size change
    renderer.setSize(window.innerWidth, window.innerHeight * CONFIG.CANVAS_HEIGHT_FACTOR);
    camera.aspect = window.innerWidth / (window.innerHeight * CONFIG.CANVAS_HEIGHT_FACTOR);
    camera.updateProjectionMatrix();
}

function draw() {
    //setup animation loop
    //setTimeout( function() {
    //    requestAnimationFrame( draw );
    //}, 1000 / 30 );
    requestAnimationFrame(draw);
    //used by OrbitControls or TrackballControls for camera movement.
    controls.update();
    //render the scene with the camera
    renderer.render(scene, camera);
    //update the cube and the timer
    theCube.update();
    timer.update();
}

setup();
