# Binary Search Tree Backend (Java)

## Overview
This is a Java-based REST API server that implements Binary Search Tree operations.

## Files
- `Node.java` - Node class for BST
- `BinarySearchTree.java` - BST implementation with insert, delete, search operations
- `BSTServer.java` - HTTP server with REST API endpoints

## API Endpoints

### Insert a value
- **POST** `/api/insert`
- Body: number (as plain text)
- Returns: `{"success": true, "tree": {...}}`

### Delete a value
- **POST** `/api/delete`
- Body: number (as plain text)
- Returns: `{"success": true, "tree": {...}}`

### Search for a value
- **POST** `/api/search`
- Body: number (as plain text)
- Returns: `{"success": true, "found": true/false}`

### Get current tree
- **GET** `/api/tree`
- Returns: `{"success": true, "tree": {...}}`

### Get traversals
- **GET** `/api/traversal`
- Returns: `{"success": true, "inorder": [...], "preorder": [...], "postorder": [...], "height": n}`

### Clear tree
- **POST** `/api/clear`
- Returns: `{"success": true, "tree": null}`

## How to Run

1. Compile all Java files:
```bash
javac Node.java BinarySearchTree.java BSTServer.java
```

2. Run the server:
```bash
java BSTServer
```

The server will start on `http://localhost:8080`

## Requirements
- Java 8 or higher (for com.sun.net.httpserver)
