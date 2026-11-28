# Desk-document art masters (G-14, ChatGPT)

Source PNGs. They are kept out of `public/` so they are not copied into every deploy. The game loads the WebP
derivatives in `public/documents/`:

| Master | Derivative | Notes |
|---|---|---|
| `desk-case-closed.png` | `public/documents/desk-case-closed.webp` | alpha kept |
| `desk-case-open.png` | `public/documents/desk-case-open.webp` | |
| `paper-texture.png` | `public/documents/paper-texture.webp` | |
| `project-folder-closed.png` | `public/documents/project-folder-closed.webp` | alpha kept |
| `project-folder-open.png` | `public/documents/project-folder-open.webp` | RGBA master (1536×1024, `64ea731`); alpha kept |

Re-encode with Pillow: `Image.open(src).save(dst, 'WEBP', quality=86, method=6)`.
