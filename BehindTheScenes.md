# Behind the Scenes: Voxel Toy Box

## The History
Voxel Toy Box is inspired by the experimental "Generative Voxel" demos pioneered by the Google AI Studio team and the Google DeepMind researchers exploring 3D spatial reasoning. Originally designed as a "Voxel Sculptor" template, the core concept was to demonstrate how a Large Language Model (LLM) could perceive 3D coordinates ($x, y, z$) and colors to represent complex physical structures.

The original template provided a foundational "Dismantle" and "Rebuild" mechanic—a technical showcase of `THREE.InstancedMesh` performance. It allowed users to take a set of blocks and "re-target" them into new shapes using a color-matching algorithm.

## Technical Foundations
1.  **Performance via Instancing**: Standard Three.js `Mesh` objects are heavy. This app uses `InstancedMesh`, allowing it to render thousands of voxels in a single draw call.
2.  **Color Matching Logic**: When rebuilding, the app doesn't just spawn new blocks. It calculates the Euclidean distance between the RGB values of existing blocks and the target model's requirements, "flying" the closest existing block to the new target position.
3.  **Generative Intelligence**: The app leverages Gemini's reasoning capabilities to turn natural language prompts ("A red dragon") into valid JSON coordinate sets.

## Credits & Public Sources
The architecture follows patterns established in Google's public Generative AI examples.
- **Reference**: [Google AI Studio Samples](https://github.com/google-gemini/ai-studio-samples)
- **Authors**: Developed by senior engineers at Google and the developer community to showcase 3D multimodal capabilities.
