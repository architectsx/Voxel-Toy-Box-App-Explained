# Voxel Toy Box - Master Blueprints & Prompts

This document contains the "Architect's Key"—the specific prompts and logic required to rebuild or evolve this application from scratch using Google AI Studio.

---

## 1. The Master Reconstruction Prompt
*Copy and paste the following into a blank AI Studio session to recreate the Voxel Toy Box structure.*

> **Prompt:** "Act as a senior creative technologist. Build a high-performance 3D React application called 'Voxel Toy Box'. 
> 
> **Core Architecture:** 
> - Use **Three.js** with `InstancedMesh` for high-performance voxel rendering (150-1000 blocks).
> - Implement a service-oriented architecture: `VoxelEngine.ts` for 3D logic and `App.tsx` for state.
> - Use **React 19**, **Tailwind CSS**, and **Lucide Icons** for a tactile, playful UI.
> 
> **Key Mechanics:**
> 1. **Dismantle**: Apply random velocities and rotations to voxels to create an 'explosion' effect.
> 2. **Rebuild**: Implement a color-matching algorithm. When a new target model (array of coordinates/colors) is provided, find the closest existing voxel by RGB distance and animate it to the new target.
> 3. **AI Integration**: Use `gemini-3-pro-preview` for Text-to-Voxel generation and `gemini-3-flash-preview` for Image-to-Voxel generation.
> 4. **Interaction**: Implement Raycasting to track the cursor on the floor plane for manual voxel placement.
> 
> **Files Required:** 
> - `types.ts` (AppState, VoxelData), `voxelConstants.ts` (COLORS, CONFIG).
> - `VoxelEngine.ts` (Rendering loop, physics, raycasting).
> - `UIOverlay.tsx` (Tactile HUD with 3D button effects).
> - `App.tsx` (API orchestration and LocalStorage persistence)."

---

## 2. 100 Suggestions for Evolution (Prompt Expert Mode)

### Technical Performance & Rendering (1-20)
1. "Implement a **GPU Particle System** for the dismantle effect to support 10,000+ voxels without CPU lag."
2. "Add **Ambient Occlusion (SSAO)** to the Three.js renderer to make the voxel crevices pop with depth."
3. "Develop a **Voxel Octree** to optimize collision detection when adding blocks manually."
4. "Integrate **Instanced Drawing for multiple geometries**, allowing voxels to be cubes, spheres, or pyramids within the same mesh."
5. "Create a **LOD (Level of Detail) system** that simplifies voxel clusters into single meshes at far distances."
6. "Add a **Mirror Mode** tool that duplicates voxel placements across the X or Z axis in real-time."
7. "Implement **Voxel Snapping** logic that allows blocks to stack on top of each other, not just on the floor."
8. "Develop a **Batch Undo/Redo system** using an action-history stack."
9. "Optimize the **Color Distance Algorithm** using Delta-E (CIELAB) for more human-accurate block matching during rebuilds."
10. "Add **Shadow Mapping cascades** to ensure high-resolution shadows when zoomed in."
11. "Implement **WebWorker-based physics** to keep the UI thread free during heavy dismantling."
12. "Add a **Selection Box tool** to move or delete groups of voxels at once."
13. "Create a **Voxel Painting tool** that allows users to change the color of existing blocks without moving them."
14. "Implement **Greedy Meshing** to export models as optimized .OBJ files for 3D printing."
15. "Add **Bloom post-processing** to specific 'glowing' voxel colors."
16. "Develop a **Blueprint Overlay** that shows a transparent preview of a model before the rebuild completes."
17. "Integrate **Cannon.js or Rapier** for real-world gravity and collision physics."
18. "Create a **Voxel Animation system** where blocks can be assigned to 'bones' for movement."
19. "Add **Frustum Culling** specifically for custom build libraries to save memory."
20. "Implement **Progressive Loading** for large AI-generated models to prevent frame drops."

### AI & Generative Intelligence (21-40)
21. "Add a **System Instruction** to Gemini to ensure generated models are always 'watertight' and connected."
22. "Implement **Iterative Refinement**: Let users select a part of the model and prompt Gemini to 'add wings' or 'make it taller'."
23. "Develop a **Style Transfer Tool**: Prompt Gemini to rebuild the current model in the style of 'Cyberpunk' or 'Ancient Greece'."
24. "Use **Gemini Audio-to-Voxel**: Stream microphone input to build shapes based on sound frequency or voice descriptions."
25. "Integrate a **Voxel Critic AI** that suggests aesthetic improvements to the user's current build."
26. "Implement **Procedural Landscape Generation**: Ask Gemini to build a biome (forest, desert) around the current sculpture."
27. "Create an **AI Color Palette Generator** that suggests 5 complementary colors based on the current prompt."
28. "Add **Auto-Naming**: Have Gemini analyze the voxel coordinates and suggest a creative name for the saved model."
29. "Develop a **Multi-Stage Build**: Gemini generates a 'skeleton' first, then 'skin' voxels for more complex structures."
30. "Implement **Voxel Reasoning**: Ask Gemini why it chose certain colors or shapes to explain the artistic intent."
31. "Use **Search Grounding** to build voxels based on current real-world events or trending architecture."
32. "Create a **Context-Aware Rebuild**: The AI considers the *previous* model's theme when morphing into the *new* one."
33. "Integrate **Prompt Autocomplete** using a smaller Gemini-nano model for instant suggestions."
34. "Implement **Voxel Compression AI**: Use Gemini to find the 'minimalist' version of a complex model."
35. "Add **Negative Prompts**: Allow users to say 'A dragon, but NO green voxels'."
36. "Create a **Story Mode**: Gemini tells a story while building characters and scenes out of voxels sequentially."
37. "Integrate **Google Maps Grounding**: Prompt Gemini to build a voxel version of a specific landmark based on its real location."
38. "Implement **Material Detection**: Gemini Vision identifies if a photo contains wood/metal and assigns those voxel types."
39. "Add **Voxel Logic Engines**: Prompt Gemini to generate 'functional' voxel circuits (simple logic gates)."
40. "Use **Few-Shot Prompting** in the backend to ensure high-quality, complex voxel architectures every time."

### UX, UI & Accessibility (41-60)
41. "Implement **Screen Reader Support** for the 3D scene, describing the model's complexity and color distribution."
42. "Add **Keyboard-Only Building**: Navigate the 3D grid and place voxels using WASD and Spacebar."
43. "Create a **High-Contrast Theme** specifically for the voxel blocks and UI buttons."
44. "Implement **Haptic Feedback** (for mobile) when a voxel 'snaps' into place during a rebuild."
45. "Add **Dynamic UI Scaling** based on the number of voxels currently in the scene."
46. "Create a **First-Person View**: Allow users to 'walk' inside their voxel creations."
47. "Implement **Touch Gestures** for 'flicking' voxels during the dismantle phase."
48. "Add a **Color Blind Mode** that applies subtle patterns or symbols to voxels of different colors."
49. "Create a **Zen Mode UI**: Hide all HUD elements and use only gesture-based building with relaxing music."
50. "Implement **Contextual Tooltips** that appear only when the user is struggling to place a block."
51. "Add **Multi-Language Support** for all AI prompts and UI labels."
52. "Create a **Voxel Inspector**: Click a block to see its exact X,Y,Z and Hex color code."
53. "Implement **Safe-Zone warnings** when a model is being built too far from the camera's focus."
54. "Add a **Model Tree View**: A sidebar listing all parts of a model for easy individual manipulation."
55. "Integrate **Variable Auto-Rotation**: Adjust rotation speed based on the model's 'busyness'."
56. "Create a **Photo Mode**: A dedicated UI for taking high-res screenshots with depth-of-field sliders."
57. "Implement **Dark/Light Mode** that changes the 3D skybox and floor reflections."
58. "Add **Build Progress Bars** for long-running AI generation tasks."
59. "Create **Tutorial Overlays** that guide new users through their first 'Break and Rebuild'."
60. "Implement **Adjustable UI Tactility**: Let users change how much the buttons 'sink' when clicked."

### Integration & Tools (61-80)
61. "Add a **Google Drive Export**: Save and sync your .voxel files across devices automatically."
62. "Integrate **Google Photos**: Directly pick a reference image from your library for the Vision Build."
63. "Implement **QR Code Sharing**: Generate a code that, when scanned, opens the app with the specific model loaded."
64. "Create a **Multiplayer Lobby**: Use WebRTC to allow two users to build and dismantle together in real-time."
65. "Add **Slack/Discord Integration**: A webhook that posts a screenshot of every new 'Masterpiece' build."
66. "Integrate **WebXR**: One-click button to view your voxel model in AR using a phone camera."
67. "Implement **Export to Minecraft**: Convert the JSON structure into a .mcfunction file."
68. "Create a **Voxel API**: Allow external websites to embed a 'Voxel Toy Box' viewer via iframe."
69. "Add **IPFS Support**: Save models to the decentralized web for permanent storage."
70. "Integrate **Three.js Editor** compat: Export the scene as a standard Three.js JSON object."
71. "Develop a **Custom Google Search Tool**: The app searches for '3D reference images' to help the AI."
72. "Implement **Firebase Auth**: Save creations to a user profile rather than just local storage."
73. "Add **Twitch Integration**: Let viewers vote on which model to rebuild into next."
74. "Integrate **WebMIDI**: Control voxel dismantling and rebuilding using a MIDI keyboard."
75. "Create a **Unity/Unreal Plugin**: Import Voxel Toy Box models directly into professional game engines."
76. "Implement **Native Share API**: Use the browser's native sharing dialog for mobile devices."
77. "Add **Google Calendar Sync**: Set a 'Creative Hour' reminder with a pre-selected build prompt."
78. "Integrate **OpenSea/NFT support**: (Aesthetic only) Mint a screenshot and metadata as a souvenir."
79. "Develop a **PWA (Progressive Web App)**: Allow offline building and standalone installation."
80. "Implement **Chrome Extension**: A 'Voxel Clip' tool that lets you grab colors from any website for your palette."

### Gamification & Interaction (81-100)
81. "Implement **Gravity Wells**: Drag a 'magnet' tool to pull scattered voxels toward a point."
82. "Add a **Voxel Physics Playground**: Create ramps and balls for the voxels to interact with."
83. "Create **Daily Challenges**: 'Today's Theme: Underwater. Best build wins a virtual badge'."
84. "Implement **Leveling System**: Earn 'Voxel Experience' for every build, unlocking new voxel shapes."
85. "Add **Destruction Streaks**: Bonus points for dismantling models in quick succession."
86. "Create a **Creativity Heatmap**: See which parts of the 3D space you use the most."
87. "Implement **Voxel Golf**: A mini-game where you must 'hit' scattered voxels into a target zone."
88. "Add **Particle Trails**: Voxels leave colorful trails as they fly to their new positions during rebuild."
89. "Create a **Virtual Gallery**: A 3D room where you can walk around and see all your saved models on pedestals."
90. "Implement **Timed Rebuilds**: Can you prompt the AI to fix a 'Broken' model before a timer runs out?"
91. "Add **Sound Effects (SFX)**: Satisfying 'clicks' for placement and 'crashes' for dismantling."
92. "Create a **Voxel Weather System**: Snow voxels that accumulate on top of your models."
93. "Implement **Hidden Secrets**: Gemini occasionally adds a 'secret block' inside complex models."
94. "Add **Physics Modifiers**: Change gravity to 'Moon' or 'Jupiter' for different dismantling behaviors."
95. "Create a **Voxel Garden**: Voxels that 'grow' and change color slowly over time."
96. "Implement **Competitive Rebuilding**: Two AI models race to complete the same prompt using the same blocks."
97. "Add **Emoji Voxels**: Replace standard blocks with small 3D emojis."
98. "Create a **Snapshot Timeline**: A slider that lets you scrub back and forth through every change you made."
99. "Implement **Voxel Fire**: A 'fire' tool that slowly dismantles models block by block with orange glows."
100. "Develop a **Master Architect AI Personality**: A chatbot that talks to you while you build, giving tips and lore."

---

## 3. Developer Insights: Adding Tools
To add a **Native App Feature Tool** (e.g., Google Search or Maps):
- Update the `App.tsx` API call to include `tools: [{googleSearch: {}}]`.
- Extract `groundingChunks` from the response to show sources.
- **Custom Tool Insight**: You can develop a 'Color Picker Tool' by sending a screenshot of the 3D scene *back* to Gemini with a request to identify the 'most used colors'.

---
*Generated by the Voxel Toy Box Engineering Team*
