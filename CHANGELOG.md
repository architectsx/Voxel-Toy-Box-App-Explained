
# CHANGELOG

All notable changes to the **Voxel Toy Box** project are documented here.

## [1.0.0] - Initial Template
- Core "Eagle" model with `InstancedMesh`.
- Dismantle (physics-based explosion) and Rebuild (linear interpolation to target) logic.
- Basic UI with hardcoded presets.

## [1.1.0] - Enhanced Navigation
- **OrbitControls Implementation**: Added the ability to zoom, pan, and rotate.
- **Damping**: Smooth camera movements.
- **Constraint Limits**: Prevented the camera from going beneath the floor or zooming infinitely.

## [1.2.0] - Creative Interaction
- **Raycast Placement**: Added a `ghostVoxel` preview following the mouse cursor.
- **Manual Addition**: A "Plus" button that allows users to place individual blocks on the floor.

## [1.3.0] - Multimodal Vision
- **Image Import Modal**: Added camera access and file upload support.
- **Gemini Vision Integration**: Users can snap a photo or upload an image, which Gemini translates into a 3D voxel structure.
- **Permissions**: Updated `metadata.json` to include `camera`.

## [1.4.0] - Persistence & Refinement
- **Local Storage**: Implemented saving and loading of custom builds.
- **Creation Management**: Added the ability to name creations and delete them from the library.
- **UI Polish**: Tactile buttons with 3D "click" offsets and enhanced dropdown menus.

## [1.5.0] - Visualization Options
- **Wireframe Mode**: Added a utility toggle to switch between solid and wireframe voxel rendering.
- **State Persistence**: Ensuring wireframe settings persist even when swapping models.
