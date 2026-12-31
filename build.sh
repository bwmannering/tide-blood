#!/bin/sh
# Checks, tests or builds Tide (Blood): sh build.sh check | test | lint | build OUT.exe
# It is built among the Blood sources in BLOOD_SRC, which carry tools/ui.patch:
# two frames in flight instead of one, and a wheel that glides.
set -e
cd "$(dirname "$0")"
from="$(cd "${BLOOD_SRC:-../tools/blood-src}" && pwd)"
to="$from/apps/tide"
rm -rf "$to" && mkdir -p "$to"
cp ./*.blood tide.ico "$to/"
sed -i 's/, source: \.Blood//; s/, allow_callbacks: \[[^]]*\]//' "$to/package.blood"
here="$(pwd)"
cd "$to"
case "$1" in
  check) blood check tide --all-errors ;;
  test) blood test tide --timeout 40 ;;
  lint) blood lint tide ;;
  build) case "$2" in ?:*|/*) out="$2" ;; *) out="$here/$2" ;; esac
    mkdir -p "$(dirname "$out")"; blood build tide.main --release -o "$(cygpath -m "$out")"; cp -r "$here/fonts" "$(dirname "$out")/" ;;
esac
