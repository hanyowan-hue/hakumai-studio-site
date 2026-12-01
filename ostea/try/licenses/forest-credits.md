# FOREST second proposal assets

All runtime assets below are CC0, verified at https://polyhaven.com/license on 2026-10-05. No account, paid assets, NC, ND or editorial-only material. Models/textures are self-hosted; gameplay makes no calls to Poly Haven.

- Forest Ground 06 — Charlotte Baglioni — https://polyhaven.com/a/forest_ground_06 — diffuse 1024px, GL normal/roughness 512px, displacement 256px.
- Forest Leaves 04 — Rob Tuytel — https://polyhaven.com/a/forest_leaves_04 — diffuse 1024px, GL normal/roughness 512px. Irregular peripheral litter mask; centre clear.
- Fern 02 — Rob Tuytel (scanning), Rico Cilliers (modeling) — https://polyhaven.com/a/fern_02 — 2384 and 784 triangle variants; images resized to 512px. Official separate alpha PNG fixes incomplete glTF manifest. alphaMap flipY=false, alphaTest=.5, no alpha blending.
- Rock Moss Set 02 — Kless Gyzen — https://polyhaven.com/a/rock_moss_set_02 — decimated mobile GLB from the verified asset handoff; only one approx. 2000-triangle variant instanced. 2026-11-11: `mobile/rock_moss_field_lod.glb` is a derivative of the same CC0 asset for the riverside stage — rock08, rock12 and rock11 simplified to 480 triangles each (geometry only; the material and textures still come from the mobile GLB). Rebuilt by `node tools/build_field_rocks.mjs`.
- Dry Branches Medium 01 — Rico Cilliers — https://polyhaven.com/a/dry_branches_medium_01 — one branch variant (5254 triangles), 512px images.

Texture maps are sRGB only for base colour. Other maps remain linear. Materials are subdued for peripheral use; staging offsets are removed, models scaled, partly buried, instanced. Original API manifests/checksums are in the task reference/materials folder. Mobile rock handoff and source license are retained alongside the GLB.

These are contemporary generic woodland assets, not evidence of a particular Cretaceous plant community. Leaf litter is a textured 3D ground surface, not freestanding curled leaf meshes. No separate root asset has been sourced. The user reference image is used only for comparison, never rendered as game background.

The 3 original SVG drawings are editorial botanical studies (bipinnate fern, ginkgo-type fan leaf, conifer-type sprig), not species identification evidence. Shapes are original authored paths and use separated LINE/COLOR_BASE/COLOR_ACCENT/DETAIL layers.

## 2026-11-15 追加(Poly Haven、CC0)
- `forest_leaves_02/` — Forest Leaves 02(テクスチャ、2k の diffuse と nor_gl)。https://polyhaven.com/a/forest_leaves_02
- `tree_stump_01/` — Tree Stump 01(glTF 1k)。https://polyhaven.com/a/tree_stump_01
- `dead_tree_trunk_02/` — Dead Tree Trunk 02(glTF 1k)。https://polyhaven.com/a/dead_tree_trunk_02
- `moss_01/` — Moss 01(glTF 1k)。https://polyhaven.com/a/moss_01
いずれも CC0(パブリックドメイン相当、クレジット不要)。改変なし(アプリ側で色調・大きさを調整して表示)。
