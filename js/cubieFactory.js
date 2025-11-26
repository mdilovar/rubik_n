/**
 * @author Miri Manzarshohi Dilovar
 * CubieFactory - Handles creation of individual cubie meshes
 */
"use strict";
/*global THREE ColorSystem CONFIG CubeletType*/

function CubieFactory(cubiesPerAxis, cubieSize) {
    this.cubiesPerAxis = cubiesPerAxis;
    this.cubieSize = cubieSize || CONFIG.CUBIE_SIZE;
    this.useTextures = cubiesPerAxis <= CONFIG.TEXTURE_THRESHOLD;

    // Load textures if needed
    if (this.useTextures) {
        this.textures = ColorSystem.getTextures();
    }
}

CubieFactory.prototype.create = function(x, y, z) {
    var faces = this.generateFaceConfig(x, y, z);
    var materials = this.createMaterials(faces);
    var geometry = new THREE.BoxGeometry(this.cubieSize, this.cubieSize, this.cubieSize);
    var mesh = new THREE.Mesh(geometry, materials);

    mesh.userData.has_color = this.createColorMap(faces);
    mesh.userData.orientation = this.createOrientation();
    mesh.CubeletType = this.determineCubeletType(x, y, z);

    return mesh;
};

CubieFactory.prototype.generateFaceConfig = function(x, y, z) {
    return [
        {
            color: ColorSystem.WHITE,
            visible: x === this.cubiesPerAxis - 1,
            textureKey: 'white'
        },
        {
            color: ColorSystem.YELLOW,
            visible: x === 0,
            textureKey: 'yellow'
        },
        {
            color: ColorSystem.RED,
            visible: y === this.cubiesPerAxis - 1,
            textureKey: 'red'
        },
        {
            color: ColorSystem.ORANGE,
            visible: y === 0,
            textureKey: 'orange'
        },
        {
            color: ColorSystem.BLUE,
            visible: z === this.cubiesPerAxis - 1,
            textureKey: 'blue'
        },
        {
            color: ColorSystem.GREEN,
            visible: z === 0,
            textureKey: 'green'
        }
    ];
};

CubieFactory.prototype.createMaterials = function(faceConfigs) {
    var materials = [];
    for (var i = 0; i < faceConfigs.length; i++) {
        materials.push(this.createFaceMaterial(faceConfigs[i]));
    }
    return new THREE.MeshFaceMaterial(materials);
};

CubieFactory.prototype.createFaceMaterial = function(config) {
    var materialConfig = {
        color: config.visible ? config.color.hex : ColorSystem.BLACK.hex
    };

    if (this.useTextures && config.visible && this.textures) {
        materialConfig.map = this.textures[config.textureKey];
        return new THREE.MeshPhongMaterial(materialConfig);
    }

    return new THREE.MeshBasicMaterial(materialConfig);
};

CubieFactory.prototype.createColorMap = function(faceConfigs) {
    var colorMap = {};
    for (var i = 0; i < faceConfigs.length; i++) {
        colorMap[faceConfigs[i].color.name] = faceConfigs[i].visible;
    }
    return colorMap;
};

CubieFactory.prototype.determineCubeletType = function(x, y, z) {
    var isEdge = function(coord, max) {
        return coord === 0 || coord === max - 1;
    };

    var edgeCount = 0;
    if (isEdge(x, this.cubiesPerAxis)) edgeCount++;
    if (isEdge(y, this.cubiesPerAxis)) edgeCount++;
    if (isEdge(z, this.cubiesPerAxis)) edgeCount++;

    if (edgeCount === 3) return CubeletType.CORNER;
    if (edgeCount === 0) return CubeletType.MIDDLE;
    return CubeletType.EDGE;
};

CubieFactory.prototype.createOrientation = function() {
    return {
        x: [ColorSystem.WHITE.name, ColorSystem.YELLOW.name],
        y: [ColorSystem.RED.name, ColorSystem.ORANGE.name],
        z: [ColorSystem.BLUE.name, ColorSystem.GREEN.name]
    };
};
