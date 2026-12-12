# LIKHITHA.OS --- Asset Manifest

**Purpose:** Track all images, 3D models, textures, fonts, icons, audio
and downloadable files used by the portfolio.

## 1. Asset storage conventions

Store public web assets under `frontend/public/assets/` and reference
them with root-relative URLs, not developer-machine paths.

Suggested structure:

``` text
frontend/
└── public/
    └── assets/
        ├── character/
        │   ├── mini-likhitha.glb
        │   ├── mini-likhitha-preview.webp
        │   ├── mini-likhitha-fallback.png
        │   └── animations/
        ├── images/
        │   ├── profile/
        │   ├── projects/
        │   └── achievements/
        ├── textures/
        ├── icons/
        ├── fonts/
        └── audio/
```

## 2. Mini Likhitha character

  Field                    Value
  ------------------------ -----------------------------------------
  Character name           Mini Likhitha
  Style                    Personalized low-poly 3D game character
  Theme                    Cosmic Purple astronaut suit
  Preferred model format   GLB (`.glb`)
  Preview image            `character/mini-likhitha-preview.webp`
  Static fallback          `character/mini-likhitha-fallback.png`
  Model path               `character/mini-likhitha.glb`
  Source/creator           TODO: record generator/artist and terms
  Owner approval           Pending asset delivery and review
  Animations               TODO: inventory clips included in model

Suggested animation names (only use if actually present in the delivered
model): - `Idle_Float` - `Wave` - `Point` - `Think` - `Explain` -
`Fly` - `Portal_Enter` - `Celebrate` - `Return`

### Existing owner-provided media

| Asset | Project-relative path | Format / dimensions | Size | Status |
|---|---|---|---:|---|
| Character reference | `frontend/assets/models/reference/likhitha-reference.jpg.jpeg` | JPEG; 1161x1354 | 131467 bytes | User-provided candidate; owner approval and final public path pending |
| Character reference copy | `frontend/assets/models/reference/WhatsApp Image 2026-12-09 at 1.32.20 PM.jpeg` | JPEG; 1161x1354 | 131467 bytes | User-provided candidate; owner approval and final public path pending |
| Resume placeholder | `frontend/assets/models/documents/resume.pdf.txt` | Text placeholder, not PDF | 2106 bytes | Not publication-ready; replace with verified resume PDF |

## 3. Asset register

  ------------------------------------------------------------------------------------------------------------------------------
  Asset          Project-relative path                                           Format         Purpose           Status
  -------------- --------------------------------------------------------------- -------------- ----------------- --------------
  Mini Likhitha  `frontend/public/assets/character/mini-likhitha.glb`            GLB            Interactive 3D    Pending
  model                                                                                         guide             

  Character      `frontend/public/assets/character/mini-likhitha-preview.webp`   WebP           Preview/loading   Pending
  preview                                                                                       UI                

  Character      `frontend/public/assets/character/mini-likhitha-fallback.png`   PNG            Static fallback   Pending
  fallback                                                                                                        

  Profile photo  `frontend/public/assets/images/profile/profile.webp`            WebP           Landing/About     Pending

  Resume         `frontend/public/assets/documents/resume.pdf`                   PDF            Recruiter         Pending
                                                                                                download          

  Project        `frontend/public/assets/images/projects/`                       WebP/PNG       Project details   Pending
  screenshots                                                                                                     
  ------------------------------------------------------------------------------------------------------------------------------

Add a row for every asset added to the project.

### Phase 4 asset status

| Asset | Project-relative path | Format / dimensions | Size | Status |
|---|---|---|---:|---|
| Profile photo | `frontend/public/assets/images/profile/likhitha-profile.jpg` | JPEG; 1161x1354 | 131467 bytes | User-provided; owner approval for publication pending |
| Resume | `frontend/public/assets/documents/resume.pdf` | PDF | TBD | Not available; resume route intentionally displays a pending-publication state |

### Phase 7 character status

| Asset | Project-relative path | Format / dimensions | Size | Status |
|---|---|---|---:|---|
| Mini Likhitha interim GLB | `frontend/public/assets/character/mini-likhitha.glb` | GLB | 211036 bytes | Generated procedurally; unrigged interim asset, not owner-approved personalized final |
| Character preview | `frontend/public/assets/character/mini-likhitha-preview.webp` | WebP; 768x768 | TBD | Interim generated preview |
| Character fallback | `frontend/public/assets/character/mini-likhitha-fallback.png` | PNG; 768x768 | TBD | Interim generated fallback |

The Blender source workflow is at `tools/blender/generate_character.py`. It
defines the intended rig and nine action names, but final owner-approved
appearance, Blender export, skinning verification and animation playback remain
pending until Blender is available and the reference portrait is approved.

## 4. GLB delivery checklist

-   Model opens in a glTF/GLB viewer.
-   Face and appearance are approved by the owner.
-   Materials and textures are embedded or their dependencies are
    included.
-   Scale, origin and orientation are documented.
-   Animation clips are listed and tested.
-   File size is measured and optimized.
-   No unnecessary hidden meshes or unused textures.
-   Licence/ownership and permitted use are recorded.
-   Static fallback is available.
-   The deployed URL is tested from a device other than the development
    computer.

## 5. Hosting and deployment

-   Small/medium assets may be committed to the repository if repository
    limits and deployment provider allow.
-   For large models or textures, evaluate Git LFS or public object
    storage/CDN.
-   Never use a local filesystem path as a production asset URL.
-   Do not put private credentials or private source files in the public
    assets directory.
-   Record the final production URL after deployment.

## 6. Asset entry template

-   Name:
-   Path:
-   Format / dimensions:
-   File size:
-   Purpose:
-   Creator / source:
-   Licence / permission:
-   Owner approval:
-   Optimization:
-   Production URL:
