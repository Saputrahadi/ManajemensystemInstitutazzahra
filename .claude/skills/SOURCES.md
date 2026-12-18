# Sumber skill pihak ketiga

Disalin apa adanya (sudah dibaca isinya sebelum dipasang). Perbarui dengan menyalin ulang dari sumber.

| Skill | Sumber | Commit |
|---|---|---|
| grill-me, grilling | https://github.com/mattpocock/skills (`skills/productivity/`) — MIT | 61703f8 |
| find-skills | https://github.com/vercel-labs/skills (`skills/find-skills/`) — MIT | 97dc068 |
| replica-* (11 skill) | https://github.com/Jakeschincariol/replica-skill — MIT | 77c9436 |

`grill-me` hanya memanggil `grilling`, jadi keduanya harus ada bersama. File `agents/openai.yaml` (khusus Codex) tidak disalin.

Skrip Python `replica-*` (contrast/listing/imgdiff/parity/sweep/reviews) hanya memakai standard library — tanpa akses jaringan, subprocess, maupun hook (dicek sebelum dipasang). Butuh Python 3.8+.
