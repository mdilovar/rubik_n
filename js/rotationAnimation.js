/**
 * @author Miri Manzarshohi Dilovar
 * RotationAnimation - Handles animation of layer rotations
 */
"use strict";
/*global THREE scene AXIS*/

function RotationAnimation(layerObj, direction, rendersPerMove, callback) {
    this.layerObj = layerObj;
    this.direction = direction; // 0 = clockwise (right-hand rule), 1 = counter-clockwise
    this.rendersPerMove = rendersPerMove;
    this.callback = callback;
    this.currentStep = 0;
    this.inProgress = false;
    this.pivot = new THREE.Object3D();
    this.rotateTo = this.calculateRotation();
}

RotationAnimation.prototype.calculateRotation = function() {
    var rotation = { x: 0, y: 0, z: 0 };
    var rotationSign = (this.direction === 0) ? 1 : -1;
    var angle = rotationSign * Math.PI / 2;

    if (this.layerObj.axis === AXIS.X) {
        rotation.x = angle;
    } else if (this.layerObj.axis === AXIS.Y) {
        rotation.y = angle;
    } else if (this.layerObj.axis === AXIS.Z) {
        rotation.z = angle;
    }

    return rotation;
};

RotationAnimation.prototype.start = function() {
    if (this.inProgress) return;

    this.inProgress = true;
    this.pivot.rotation.set(0, 0, 0);
    this.pivot.updateMatrixWorld();

    // Move cubies to pivot
    for (var i = 0; i < this.layerObj.cubies.length; i++) {
        var cubie = this.layerObj.cubies[i];
        var matrixWorldInverse = new THREE.Matrix4();
        matrixWorldInverse.getInverse(this.pivot.matrixWorld);
        cubie.applyMatrix(matrixWorldInverse);
        scene.remove(cubie);
        this.pivot.add(cubie);
    }

    scene.add(this.pivot);
};

RotationAnimation.prototype.update = function() {
    if (!this.inProgress) {
        this.start();
    }

    // Increment rotation
    this.pivot.rotation.x += this.rotateTo.x / this.rendersPerMove;
    this.pivot.rotation.y += this.rotateTo.y / this.rendersPerMove;
    this.pivot.rotation.z += this.rotateTo.z / this.rendersPerMove;
    this.pivot.updateMatrixWorld();

    this.currentStep++;

    return this.currentStep >= this.rendersPerMove;
};

RotationAnimation.prototype.complete = function() {
    // Finalize rotation to exact angle
    this.pivot.rotation.x = this.rotateTo.x;
    this.pivot.rotation.y = this.rotateTo.y;
    this.pivot.rotation.z = this.rotateTo.z;
    this.pivot.updateMatrixWorld();

    // Move cubies back to scene
    for (var i = 0; i < this.layerObj.cubies.length; i++) {
        var cubie = this.layerObj.cubies[i];
        cubie.applyMatrix(this.pivot.matrixWorld);
        this.pivot.remove(cubie);
        scene.add(cubie);
    }

    if (this.callback) {
        this.callback();
    }
};

RotationAnimation.prototype.isComplete = function() {
    return this.currentStep >= this.rendersPerMove;
};
