#!/bin/sh
# Prepara las voces para tools/audio.py. Uso: sh tools/voces.sh <carpeta>  (unos 600 MB)
set -e
D=${1:?Indica una carpeta fuera del repositorio}; mkdir -p "$D"
pip install kokoro-onnx lameenc piper-tts numpy onnxruntime
K=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
P=https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models
for f in kokoro-v1.0.onnx voices-v1.0.bin; do [ -s "$D/$f" ] || curl -fL -o "$D/$f" "$K/$f"; done
for v in alba vctk; do n=vits-piper-en_GB-$v-medium
 [ -d "$D/x_$n" ] || { curl -fL -o "$D/$n.tar.bz2" "$P/$n.tar.bz2"; mkdir "$D/x_$n"; tar xjf "$D/$n.tar.bz2" -C "$D/x_$n"; rm "$D/$n.tar.bz2"; }
done
echo "Voces listas en $D"
