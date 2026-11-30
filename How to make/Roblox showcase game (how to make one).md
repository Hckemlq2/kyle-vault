---
name: "roblox-showcase-game"
description: "Use when building or changing a Roblox game in the user's Roblox Studio: one key per prompt, a character that walks forward by himself, 9:16 framing, anime VFX and fight cutscenes."
---

# Roblox showcase game (OvrserDev format)

The user records these games as 9:16 vertical videos. Every game follows the same format; only the content changes. Each new game should play differently from the last one, so never copy the previous game's design.

## 1. Format (always)
- **One number key per prompt** (1, 2, 3, ...). The keys run in order, and pressing a later key runs any steps that were skipped.
- **Prompts are short imperative sentences**, like "Turn me into Killua." / "Make a simple map." / "Make the lighting 1000x cooler." They should not be one-word commands or long sentences. The last key is usually "Make everything 1000x cooler."
- **The character walks forward by himself the whole time.** This is real movement: Humanoid:Move each frame, not walking in place. When he stops (during a skill or at the end of the arena), play the **idle animation**, not the walk. **F** toggles auto-walk (stopped = WASD works). **R** resets everything.
- **Fixed camera behind the player.** It follows smoothly and is not free-look. Cutscenes swap in their own shots.
- **Frame everything for the 9:16 centre column.** Subjects must sit inside the middle strip of the screen. A side-on shot of two fighters needs real distance; prefer over-the-shoulder and along-the-axis shots. No letterbox black bars.
- Use the green stud baseplate (the checker one they like) until the map key replaces the ground.
- Add the **Admin Panel only after the game is fully built**, never at the start.

## 2. Look rules
- UI text: Enum.Font.Cartoon with a thin dark UIStroke (about 2 thick).
- Lighting not too bright and no Bloom. Turn off Bloom/DepthOfField at start.
- NPCs look like real Roblox avatars (catalog clothes, hair, accessories); use real textured models.
- Faces: the player and NPCs use the user's drawn cartoon faces, unless the user supplies a model with its own face.
- Animations must look polished, never stiff hand-posed limbs. Use real KeyframeSequences, for example the toolbox battlegrounds pack (M1 1-4, Uppercut, Downslam, dashes) and a hand-made idle.
- **Always use the user's own walk and run animations** from ReplicatedStorage.Anims (BestWalkAnimR6 -> Walk3, BestRunAnimR6 -> Run1). They are R6, so keep the player R6.

## 3. Assets
- **Check first for anything the user added** (Workspace, ReplicatedStorage, ServerStorage), such as character models, auras, VFX packs and maps, and build with those. If the user's character model is R15, copy its look (shirt, pants, skin, face, hair, glow pieces welded to the head) onto the R6 character so the R6 walk/run still work.
- Use ForgeGUI for models/sounds only when the user says so for that game. Rigged creature models from ForgeGUI are fragile, so prefer the user's own models.
- **Scan every inserted toolbox model for scripts** (GetDescendants, LuaSourceContainer), including scripts hidden inside Pose objects in animation packs. Delete anything malicious.
- Toolbox decal IDs often fail to load. Use InsertService:LoadAsset(id) to read the real image ID from the Decal inside.

## 4. VFX rules
- Build effects from the user's VFX pack (copy what you need into ReplicatedStorage.PackFX). The user's added auras (e.g. a lightning cloak) go on the character's limbs.
- **Lightning means pure lightning:** lightning flipbooks, big strikes from the sky, crackling arcs. The user rejected:
  - plastic Neon balls or bubbles as explosions
  - blue-recoloured smoke or fire auras
  - big solid-blue water blobs
  - the whole screen tinted blue
- Additive effects blow out to white in daylight. Keep emit counts low, avoid stacking many flash effects, and keep screen flashes light (about 0.3).
- Good beats: impact frames (black/white ColorCorrection for 1-3 frames), short hit-stops, camera shake and FOV kick, afterimage ghosts, speed lines.

## 5. Fight cutscenes
- Aim for **about 20 seconds**, with real animations and several distinct beats. For example: face-off (over-shoulder, reverse, close-up), a signature enemy power, the hero breaking it, auto-dodge afterimages, fist clashes with shockwaves, a catch-and-counter, a multi-hit barrage, an uppercut, an air combo, a final slam, then a hero shot.
- Each beat gets a camera shot that fits the action and stays inside the 9:16 column. No black bars.
- After the cutscene, give the camera back to the fixed camera and keep the character walking.

## 6. Technical lessons (Roblox Studio MCP)
- **Set Motor6D.Transform / Bone.Transform in RunService.PreSimulation.** In RenderStepped, Roblox's animation step overwrites them and the character looks stiff or broken.
- Disable the Animate script and stop the Animator's tracks every frame when driving poses yourself.
- When a server script builds the character (CharacterAutoLoads = false), call **HumanoidRootPart:SetNetworkOwner(player)** right after parenting it. Otherwise the player can't move or be teleported for the first few seconds.
- Disable the ControlModule (PlayerModule:GetControls():Disable()) while auto-walking; enable it again for manual mode.
- Never require game ModuleScripts from execute_luau, because it creates a second copy of the module. Drive tests through a script attribute (e.g. script:SetAttribute("Do", "3")).
- After every script edit, compile-check with loadstring(source) in Edit mode.
- Write scripts with 2-space indents, not tabs (tabs get mangled in multi_edit JSON).
- To judge VFX, freeze particles (TimeScale = 0) or use pause markers, then screenshot. One-frame captures are misleading otherwise.
- The user may be pressing keys in the same Play session while you test. If results look impossible (walking backwards, steps already done), ask them to keep hands off for a couple of minutes.

## 7. Finishing
- Play every key through in Play mode, check the console for warnings, and screenshot the key moments.
- Tell the user the list of prompts (one per key) plus F/R. Remind them to press Ctrl+S in Studio to save.