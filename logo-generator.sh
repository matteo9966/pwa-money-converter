#!/bin/bash

if [[ $# -lt 1 ]];
then 
  echo "usage $0 icon.png"
  exit 0;
fi

npx pwa-asset-generator $1 icons
