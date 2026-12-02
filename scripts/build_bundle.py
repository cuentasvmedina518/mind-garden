#!/usr/bin/env python3
"""Concatena los módulos ES de js/ en js/bundle.js compatible con file:// y http://."""

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ORDER = [
    "js/svg-plants.js",
    "js/ui.js",
    "js/supabase-sync.js",
    "js/store.js",
    "js/timer.js",
    "js/views/garden.js",
    "js/views/experiment-panel.js",
    "js/views/seeds.js",
    "js/views/greenhouse.js",
    "js/views/herbarium.js",
    "js/views/evolution.js",
    "js/views/settings-modal.js",
    "js/app.js",
]

IMPORT_RE = re.compile(r"^\s*import\s+[\s\S]*?from\s+['\"][^'\"]+['\"]\s*;\s*\n?", re.MULTILINE)
EXPORT_KW_RE = re.compile(r"^export\s+(?=(async\s+function|const|let|var|function|class)\b)", re.MULTILINE)


def strip_module_syntax(source: str) -> str:
    cleaned = IMPORT_RE.sub("", source)
    cleaned = EXPORT_KW_RE.sub("", cleaned)
    return cleaned.strip()


def main() -> None:
    parts = [
        "// Archivo autogenerado desde js/*.js para compatibilidad directa con file:// y servidores estáticos",
        "(function () {",
        "  'use strict';",
    ]
    for rel in ORDER:
        path = ROOT / rel
        content = strip_module_syntax(path.read_text(encoding="utf-8"))
        parts.append(f"\n  // === {rel} ===\n{content}\n")
    parts.append("})();\n")

    out = ROOT / "js/bundle.js"
    out.write_text("\n".join(parts), encoding="utf-8")
    print(f"Generated {out} ({out.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
