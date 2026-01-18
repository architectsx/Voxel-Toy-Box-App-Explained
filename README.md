# Voxel Toy Box

A creative sandbox where you can build, dismantle, and rebuild sculptures using a persistent set of voxel blocks. Powered by **Gemini 3 Pro** for text-based creation and **Gemini 3 Flash** for vision-based scanning.

## How to Use
1.  **Explore**: Use your mouse to rotate (left-click), pan (right-click), and zoom (scroll).
2.  **Build**:
    - **Prompt Build**: Describe anything, and Gemini will generate a voxel model for you.
    - **Image Build**: Take a photo of a real-world object to see it turned into voxels.
    - **Add Voxel**: Click the "Add" button to place a block exactly where your cursor is on the floor.
3.  **Dismantle**: Hit the "BREAK" button to see the model explode into physics-simulated rubble.
4.  **Rebuild**: While the blocks are scattered, select a new target shape. Watch as the blocks "find their place" in the new structure.
5.  **Save**: Use the Save button in the builds menu to keep your creations in your browser's local storage.

## Historical Diff Explanation
The evolution of the project follows a logical path from a static viewer to an interactive sandbox:
```bash
# DIFF: Version 1.0 vs Current
- [MOD] Camera: Static Perspective -> OrbitControls (Panning/Zooming enabled)
- [ADD] Raycasting: Added Cursor tracking for precise block placement
- [ADD] Multimodal: Added Image-to-3D pipeline via Gemini Vision
- [ADD] Persistence: Added LocalStorage hooks to prevent data loss on refresh
- [MOD] UI: Simple buttons -> 3D Tactile components with nested dropdowns
```

## Internal Architecture
This application utilizes a decoupled architecture where the **React UI** sends high-level commands to a **VoxelEngine** service. The engine handles all WebGL heavy lifting, ensuring the UI remains responsive even when thousands of physics objects are calculating positions.

For a full technical breakdown, refer to [APPCODE.md](./APPCODE.md).
