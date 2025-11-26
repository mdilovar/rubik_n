/**
 * @author Miri Manzarshohi Dilovar
 * Color Management System - Single source of truth for all color data
 */
"use strict";
/*global AXIS*/

var ColorSystem = (function() {
    // Color definitions with all necessary metadata
    var colors = {
        WHITE:  { id: 0, name: 'white',  hex: '#FFFFFF', axis: 'x', position: 0 },
        YELLOW: { id: 1, name: 'yellow', hex: '#FFD500', axis: 'x', position: 1 },
        RED:    { id: 2, name: 'red',    hex: '#8A0413', axis: 'y', position: 0 },
        ORANGE: { id: 3, name: 'orange', hex: '#F84704', axis: 'y', position: 1 },
        BLUE:   { id: 4, name: 'blue',   hex: '#0051BA', axis: 'z', position: 0 },
        GREEN:  { id: 5, name: 'green',  hex: '#009E60', axis: 'z', position: 1 },
        BLACK:  { id: 6, name: 'black',  hex: '#000000', axis: null, position: null }
    };

    // Helper methods
    function byId(id) {
        for (var key in colors) {
            if (colors[key].id === id) return colors[key];
        }
        return null;
    }

    function byName(name) {
        for (var key in colors) {
            if (colors[key].name === name) return colors[key];
        }
        return null;
    }

    function byAxis(axis, position) {
        for (var key in colors) {
            if (colors[key].axis === axis && colors[key].position === position) {
                return colors[key];
            }
        }
        return null;
    }

    function getOrderedColors() {
        var ordered = [];
        for (var key in colors) {
            if (colors[key].id !== 6) { // Exclude BLACK
                ordered.push(colors[key]);
            }
        }
        ordered.sort(function(a, b) { return a.id - b.id; });
        return ordered;
    }

    function getOrderedColorNames() {
        return getOrderedColors().map(function(c) { return c.name; });
    }

    function getColorNames() {
        var names = [];
        for (var key in colors) {
            if (colors[key].id !== 6) { // Exclude BLACK
                names.push(colors[key].name);
            }
        }
        return names;
    }

    function getColorCodes() {
        var codes = {};
        for (var key in colors) {
            codes[colors[key].name] = colors[key].hex;
        }
        return codes;
    }

    function getTextures() {
        var textures = {};
        var orderedColors = getOrderedColors();
        for (var i = 0; i < orderedColors.length; i++) {
            var color = orderedColors[i];
            textures[color.name] = THREE.ImageUtils.loadTexture("../images/colors_512/" + color.name + ".png");
        }
        return textures;
    }

    // Public API
    return {
        // Color constants
        WHITE: colors.WHITE,
        YELLOW: colors.YELLOW,
        RED: colors.RED,
        ORANGE: colors.ORANGE,
        BLUE: colors.BLUE,
        GREEN: colors.GREEN,
        BLACK: colors.BLACK,

        // Helper methods
        byId: byId,
        byName: byName,
        byAxis: byAxis,
        getOrderedColors: getOrderedColors,
        getOrderedColorNames: getOrderedColorNames,
        getColorNames: getColorNames,
        getColorCodes: getColorCodes,
        getTextures: getTextures
    };
})();
