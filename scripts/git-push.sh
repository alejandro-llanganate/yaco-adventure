#!/usr/bin/env sh
# Push con buffer ampliado (evita HTTP 400 en repos con imágenes)
set -e
git -c http.postBuffer=524288000 \
  -c http.version=HTTP/1.1 \
  push -u origin main "$@"
