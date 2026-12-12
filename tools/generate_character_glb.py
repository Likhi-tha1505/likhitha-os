from pathlib import Path

import numpy as np
import trimesh


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "frontend" / "public" / "assets" / "character" / "mini-likhitha.glb"
OUTPUT.parent.mkdir(parents=True, exist_ok=True)


def material(name: str, color: tuple[int, int, int, int]):
    return trimesh.visual.material.PBRMaterial(
        name=name,
        baseColorFactor=np.array(color, dtype=np.uint8),
        metallicFactor=0.12,
        roughnessFactor=0.48,
    )


def transform(mesh: trimesh.Trimesh, location=(0, 0, 0)):
    mesh.apply_translation(location)
    return mesh


navy = material("Midnight Navy Suit", (8, 8, 23, 255))
purple = material("Cosmic Purple Armor", (84, 38, 168, 255))
violet = material("Electric Violet Trim", (139, 92, 246, 255))
lavender = material("Lavender Face", (196, 181, 253, 255))
blue = material("Electric Blue Light", (96, 165, 250, 255))
white = material("Soft White Glass", (245, 243, 255, 255))
hair = material("Dark Wavy Hair", (18, 18, 36, 255))

scene = trimesh.Scene()

body = transform(trimesh.creation.icosphere(subdivisions=3, radius=0.62), (0, 1.55, 0))
body.visual = trimesh.visual.TextureVisuals(material=navy)
scene.add_geometry(body, geom_name="Suit_Torso")

helmet = transform(trimesh.creation.icosphere(subdivisions=3, radius=0.72), (0, 2.68, 0))
helmet.visual = trimesh.visual.TextureVisuals(material=navy)
scene.add_geometry(helmet, geom_name="Helmet_Shell")

visor = transform(trimesh.creation.icosphere(subdivisions=3, radius=0.57), (0, 2.72, 0.22))
visor.visual = trimesh.visual.TextureVisuals(material=white)
scene.add_geometry(visor, geom_name="Transparent_Visor")

face = transform(trimesh.creation.icosphere(subdivisions=2, radius=0.42), (0, 2.58, 0.42))
face.visual = trimesh.visual.TextureVisuals(material=lavender)
scene.add_geometry(face, geom_name="Stylized_Face")

hair_back = transform(trimesh.creation.icosphere(subdivisions=2, radius=0.46), (0, 2.82, -0.18))
hair_back.visual = trimesh.visual.TextureVisuals(material=hair)
scene.add_geometry(hair_back, geom_name="Hair_Back")

for side in (-1, 1):
    eye = transform(
        trimesh.creation.icosphere(subdivisions=1, radius=0.055),
        (side * 0.13, 2.62, 0.81),
    )
    eye.visual = trimesh.visual.TextureVisuals(material=hair)
    scene.add_geometry(eye, geom_name=f"Eye_{'Left' if side < 0 else 'Right'}")

for side in (-1, 1):
    arm = transform(trimesh.creation.capsule(radius=0.16, height=1.0), (side * 0.82, 1.55, 0))
    arm.visual = trimesh.visual.TextureVisuals(material=navy)
    scene.add_geometry(arm, geom_name=f"Arm_{'Left' if side < 0 else 'Right'}")

    glove = transform(trimesh.creation.icosphere(subdivisions=2, radius=0.19), (side * 1.02, 0.98, 0))
    glove.visual = trimesh.visual.TextureVisuals(material=violet)
    scene.add_geometry(glove, geom_name=f"Glove_{'Left' if side < 0 else 'Right'}")

for side in (-1, 1):
    leg = transform(trimesh.creation.capsule(radius=0.22, height=1.15), (side * 0.28, 0.38, 0))
    leg.visual = trimesh.visual.TextureVisuals(material=navy)
    scene.add_geometry(leg, geom_name=f"Leg_{'Left' if side < 0 else 'Right'}")

    boot = transform(trimesh.creation.box(extents=(0.48, 0.24, 0.68)), (side * 0.28, -0.28, 0.12))
    boot.visual = trimesh.visual.TextureVisuals(material=purple)
    scene.add_geometry(boot, geom_name=f"Boot_{'Left' if side < 0 else 'Right'}")

chest = transform(trimesh.creation.box(extents=(0.48, 0.28, 0.12)), (0, 1.72, 0.58))
chest.visual = trimesh.visual.TextureVisuals(material=violet)
scene.add_geometry(chest, geom_name="Chest_Control_Panel")

chest_light = transform(trimesh.creation.icosphere(subdivisions=1, radius=0.06), (0.12, 1.72, 0.66))
chest_light.visual = trimesh.visual.TextureVisuals(material=blue)
scene.add_geometry(chest_light, geom_name="Chest_Control_Light")

backpack = transform(trimesh.creation.box(extents=(0.9, 0.95, 0.38)), (0, 1.58, -0.62))
backpack.visual = trimesh.visual.TextureVisuals(material=purple)
scene.add_geometry(backpack, geom_name="Life_Support_Pack")

scene.export(OUTPUT, file_type="glb")
print(f"Exported {OUTPUT} ({OUTPUT.stat().st_size} bytes)")
