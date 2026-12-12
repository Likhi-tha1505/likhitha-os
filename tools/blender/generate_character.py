"""
Generate, rig and export the Mini Likhitha Blender character.

Run:
  blender --background --python tools/blender/generate_character.py

Reference image:
  frontend/public/assets/images/profile/likhitha-profile.jpg
"""

import bpy
import math
from mathutils import Vector
from pathlib import Path


ROOT = Path(__file__).resolve().parents[2]
OUTPUT = ROOT / "frontend" / "public" / "assets" / "character" / "mini-likhitha.glb"
OUTPUT.parent.mkdir(parents=True, exist_ok=True)


def clear_scene():
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)
    for collection in (bpy.data.meshes, bpy.data.curves, bpy.data.armatures):
        pass


def material(name, color, metallic=0.0, roughness=0.5):
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = (*color, 1)
    mat.use_nodes = True
    principled = mat.node_tree.nodes.get("Principled BSDF")
    if principled:
        principled.inputs["Base Color"].default_value = (*color, 1)
        principled.inputs["Metallic"].default_value = metallic
        principled.inputs["Roughness"].default_value = roughness
    return mat


def add_uv(name, location, scale, mat, segments=32, rings=16):
    bpy.ops.mesh.primitive_uv_sphere_add(
        segments=segments,
        ring_count=rings,
        radius=1,
        location=location,
    )
    obj = bpy.context.object
    obj.name = name
    obj.scale = scale
    obj.data.materials.append(mat)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    return obj


def add_cube(name, location, scale, mat, rotation=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1, location=location, rotation=rotation)
    obj = bpy.context.object
    obj.name = name
    obj.scale = scale
    obj.data.materials.append(mat)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    bevel = obj.modifiers.new("Edge softness", "BEVEL")
    bevel.width = 0.04
    bevel.segments = 2
    obj.modifiers.new("Weighted normals", "WEIGHTED_NORMAL")
    return obj


def parent_with_armature(meshes, armature):
    for mesh in meshes:
        mesh.parent = armature
        for bone in armature.data.bones:
            vg = mesh.vertex_groups.new(name=bone.name)
            vg.add(range(len(mesh.data.vertices)), 1.0, "REPLACE")


clear_scene()

navy = material("Midnight Navy", (0.031, 0.031, 0.09), 0.12, 0.44)
purple = material("Cosmic Purple", (0.329, 0.149, 0.659), 0.18, 0.42)
violet = material("Electric Violet", (0.545, 0.360, 0.965), 0.10, 0.38)
lavender = material("Lavender Skin", (0.769, 0.708, 0.991), 0.05, 0.50)
blue = material("Electric Blue", (0.376, 0.647, 0.980), 0.30, 0.28)
hair = material("Dark Hair", (0.035, 0.035, 0.14), 0.05, 0.58)
white = material("Soft White", (0.961, 0.953, 1.0), 0.05, 0.22)

meshes = []

meshes.append(add_uv("Head", (0, 2.65, 0), (0.50, 0.56, 0.48), lavender))
meshes.append(add_uv("Hair_Back", (0, 2.82, -0.18), (0.56, 0.58, 0.52), hair))
meshes.append(add_uv("Helmet", (0, 2.82, 0.02), (0.76, 0.72, 0.72), navy))
meshes.append(add_uv("Visor", (0, 2.72, 0.48), (0.58, 0.42, 0.10), white))

for side in (-1, 1):
    meshes.append(add_uv(
        f"Eye_{'Left' if side < 0 else 'Right'}",
        (side * 0.14, 2.68, 0.60),
        (0.055, 0.055, 0.035),
        hair,
        segments=16,
        rings=8,
    ))

meshes.append(add_uv("Torso", (0, 1.55, 0), (0.62, 0.72, 0.43), navy))
meshes.append(add_cube("Chest_Panel", (0, 1.72, 0.48), (0.38, 0.24, 0.10), purple))
meshes.append(add_uv("Chest_Light", (0.12, 1.72, 0.60), (0.055, 0.055, 0.055), blue, 16, 8))

for side in (-1, 1):
    meshes.append(add_uv(
        f"Upper_Arm_{'Left' if side < 0 else 'Right'}",
        (side * 0.82, 1.55, 0),
        (0.18, 0.55, 0.18),
        navy,
    ))
    meshes.append(add_uv(
        f"Glove_{'Left' if side < 0 else 'Right'}",
        (side * 1.02, 0.92, 0),
        (0.20, 0.20, 0.20),
        violet,
    ))
    meshes.append(add_uv(
        f"Leg_{'Left' if side < 0 else 'Right'}",
        (side * 0.28, 0.38, 0),
        (0.24, 0.58, 0.24),
        navy,
    ))
    meshes.append(add_cube(
        f"Boot_{'Left' if side < 0 else 'Right'}",
        (side * 0.28, -0.18, 0.12),
        (0.42, 0.22, 0.66),
        purple,
    ))

meshes.append(add_cube("Life_Support_Pack", (0, 1.58, -0.62), (0.72, 0.58, 0.30), purple))

bpy.ops.object.armature_add(enter_editmode=True, location=(0, 0.7, 0))
armature = bpy.context.object
armature.name = "Mini_Likhitha_Rig"
edit_bones = armature.data.edit_bones
root = edit_bones[0]
root.name = "Root"
root.head = Vector((0, -0.25, 0))
root.tail = Vector((0, 0.45, 0))

pelvis = edit_bones.new("Pelvis")
pelvis.head = Vector((0, 0.45, 0))
pelvis.tail = Vector((0, 1.15, 0))
pelvis.parent = root

spine = edit_bones.new("Spine")
spine.head = Vector((0, 1.15, 0))
spine.tail = Vector((0, 2.15, 0))
spine.parent = pelvis

head = edit_bones.new("Head")
head.head = Vector((0, 2.15, 0))
head.tail = Vector((0, 2.85, 0))
head.parent = spine

for side_name, sign in (("Left", -1), ("Right", 1)):
    arm_bone = edit_bones.new(f"Arm_{side_name}")
    arm_bone.head = Vector((sign * 0.55, 1.85, 0))
    arm_bone.tail = Vector((sign * 1.02, 0.92, 0))
    arm_bone.parent = spine

    leg_bone = edit_bones.new(f"Leg_{side_name}")
    leg_bone.head = Vector((sign * 0.28, 0.45, 0))
    leg_bone.tail = Vector((sign * 0.28, -0.35, 0))
    leg_bone.parent = pelvis

bpy.ops.object.mode_set(mode="OBJECT")

parent_with_armature(meshes, armature)

action_names = ("Idle_Float", "Wave", "Point", "Think", "Explain", "Fly", "Portal_Enter", "Celebrate", "Return")
for action_name in action_names:
    bpy.context.scene.frame_start = 1
    bpy.context.scene.frame_end = 24
    bpy.context.scene.frame_set(1)

    armature.animation_data_create()
    armature.animation_data.action = bpy.data.actions.new(action_name)
    bpy.ops.object.mode_set(mode="POSE")

    if action_name in ("Idle_Float", "Fly"):
        root_bone = armature.pose.bones["Root"]
        root_bone.location = (0, 0.12 if action_name == "Idle_Float" else 0.35, 0)
        root_bone.keyframe_insert("location", frame=1)
        root_bone.location = (0, -0.12 if action_name == "Idle_Float" else -0.35, 0)
        root_bone.keyframe_insert("location", frame=24)
    elif action_name == "Wave":
        armature.pose.bones["Arm_Right"].rotation_euler = (0, 0, math.radians(-55))
        armature.pose.bones["Arm_Right"].keyframe_insert("rotation_euler", frame=1)
        armature.pose.bones["Arm_Right"].rotation_euler = (0, 0, math.radians(-95))
        armature.pose.bones["Arm_Right"].keyframe_insert("rotation_euler", frame=24)
    elif action_name == "Point":
        armature.pose.bones["Arm_Right"].rotation_euler = (math.radians(-80), 0, 0)
        armature.pose.bones["Arm_Right"].keyframe_insert("rotation_euler", frame=1)
        armature.pose.bones["Arm_Right"].keyframe_insert("rotation_euler", frame=24)
    elif action_name == "Think":
        armature.pose.bones["Head"].rotation_euler = (0, 0, math.radians(-12))
        armature.pose.bones["Head"].keyframe_insert("rotation_euler", frame=1)
        armature.pose.bones["Head"].keyframe_insert("rotation_euler", frame=24)
    elif action_name == "Celebrate":
        for bone_name in ("Arm_Left", "Arm_Right"):
            armature.pose.bones[bone_name].rotation_euler = (0, 0, math.radians(55))
            armature.pose.bones[bone_name].keyframe_insert("rotation_euler", frame=1)
            armature.pose.bones[bone_name].keyframe_insert("rotation_euler", frame=24)

    bpy.ops.object.mode_set(mode="OBJECT")
    armature.animation_data.action = None

bpy.ops.export_scene.gltf(
    filepath=str(OUTPUT),
    export_format="GLB",
    export_animations=True,
    export_skins=True,
    export_yup=True,
)

print(f"Exported {OUTPUT}")
