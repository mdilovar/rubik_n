/**
 * @author Miri Manzarshohi Dilovar
 * Validation Helpers - Reusable validation functions
 */
"use strict";

var ValidationHelpers = {
    /**
     * Creates a wrapper function that validates the layer is a face layer
     */
    requireFaceLayer: function(fn, methodName) {
        return function() {
            if (!this.isFaceLayer) {
                throw new Error(methodName + ' requires a face layer');
            }
            return fn.apply(this, arguments);
        };
    },

    /**
     * Creates a wrapper function that validates the cube is 3x3x3
     */
    require3x3Cube: function(fn, methodName) {
        return function() {
            if (this.cubiesPerAxis !== 3) {
                throw new Error(methodName + ' only works for 3x3x3 cubes');
            }
            return fn.apply(this, arguments);
        };
    },

    /**
     * Combines multiple validation checks
     */
    withValidation: function(fn, checks, methodName) {
        return function() {
            for (var i = 0; i < checks.length; i++) {
                checks[i].call(this, methodName);
            }
            return fn.apply(this, arguments);
        };
    },

    /**
     * Validation check functions
     */
    checkFaceLayer: function(methodName) {
        if (!this.isFaceLayer) {
            throw new Error(methodName + ' requires a face layer');
        }
    },

    check3x3Cube: function(methodName) {
        if (this.cubiesPerAxis !== 3) {
            throw new Error(methodName + ' only works for 3x3x3 cubes');
        }
    }
};
