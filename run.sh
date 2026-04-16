#!/bin/bash
echo "Compiling SnapGrade..."
find src -name "*.java" > sources.txt
javac -d out -sourcepath src @sources.txt
if [ $? -eq 0 ]; then
    echo "Running SnapGrade..."
    java -cp out Main
else
    echo "Compilation failed."
fi
