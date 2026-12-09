#!/bin/bash
f=$1; o=$2; p=$3; t=$4
u=$(python3 /home/claude/tg/uu.py "$f")
r=$(python3 -c "print($p*$u)")
pdftocairo -png -singlefile ${t:+-transp} -r $r "$f" "$o"
