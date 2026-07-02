# Project Rules

## Project Type

- This is a static Phaser browser game.
- `index.html` is the browser entry point.
- Runtime code is loaded as plain scripts; there is no bundler or package manager.

## Directory Structure

- `src/`: game runtime code.
- `src/embeddedAssets.js`: generated Data URL copies of runtime images for direct `file://` use.
- `src/scenes/`: Phaser scenes.
- `src/systems/`: reusable gameplay systems.
- `tests/`: Node-based regression tests named `*.test.js`.
- `graphics/`: source and optimized game art.
- `js/`: vendored browser libraries.
- `docs/`: design notes and implementation plans.
- `tools/`: project maintenance scripts.
- `output/`: generated inspection or preview output; do not treat it as source.
- `开头动画设计/`: opening-animation documents, references, scripts, and generated assets.

## Naming Rules

- JavaScript classes use `PascalCase`.
- JavaScript functions and variables use `camelCase`.
- Scene files end with `Scene.js`; system files end with `System.js`.
- Tests use the `*.test.js` suffix.
- Keep existing asset filenames stable because source files reference them directly.

## Verification Commands

Run from the project root:

```powershell
Get-ChildItem src -Recurse -Filter *.js | ForEach-Object { node --check $_.FullName }
Get-ChildItem tests -Filter *.test.js | ForEach-Object { node $_.FullName }
python -c "import ast,pathlib; files=list(pathlib.Path('tools').glob('*.py'))+list(pathlib.Path('开头动画设计').glob('*.py')); [ast.parse(p.read_text(encoding='utf-8'), filename=str(p)) for p in files]"
python -m http.server 8000
```

After starting the server, verify `http://localhost:8000/` in a browser and check the browser console.
Also verify direct opening of `index.html`, because `file://` uses embedded runtime assets.

After changing title, settlement, backdrop, player, or boss runtime images, regenerate:

```powershell
python tools\embed_runtime_assets.py
```

## Temporary Files

- Put disposable inspection artifacts in `output/`.
- Do not edit `src/embeddedAssets.js` manually; regenerate it with the project tool.
- Do not commit Python `__pycache__/`, logs, screenshots, or temporary server output.
- Ask before deleting generated or temporary files.

## Red Lines

Ask the user before:

- deleting files, directories, generated assets, or Git history;
- changing `.env`, secrets, tokens, credentials, or CI/CD configuration;
- changing database schemas or migrating data;
- running `git push`, `git rebase`, `git reset --hard`, or force-push;
- installing global dependencies or changing system configuration;
- publishing packages, deploying to production, or making content public.

Never hide errors by disabling tests, swallowing exceptions, or adding bypass flags.
