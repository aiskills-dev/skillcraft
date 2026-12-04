#!/bin/sh
# Render every example. Usage: scripts/render_all.sh [--audio-dir-prefix DIR]
for d in examples/*/; do python3 make.py "$d" --theme lime; done
