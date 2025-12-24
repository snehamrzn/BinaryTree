#!/bin/bash

echo "Compiling Java files..."
javac Node.java BinarySearchTree.java BSTServer.java

if [ $? -eq 0 ]; then
    echo "Compilation successful!"
    echo "Starting BST Server on port 8080..."
    java BSTServer
else
    echo "Compilation failed!"
    exit 1
fi
