#!/bin/sh
# build dist/ and drop what the page does not load
cd "$(dirname "$0")/.." && node_modules/.bin/tsc --noEmit && node_modules/.bin/vite build --logLevel warn && rm -rf dist/check dist/source/views dist/source/views-adjusted && node -e '
const fs=require("fs"),d="dist/stacks/",m=JSON.parse(fs.readFileSync(d+"stacks.json"));
for(const n of Object.keys(m))if(/^(bld-|turret-)/.test(n)){delete m[n];fs.unlinkSync(d+n+".png")}
fs.writeFileSync(d+"stacks.json",JSON.stringify(m))'
