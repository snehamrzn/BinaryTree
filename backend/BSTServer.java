import com.sun.net.httpserver.*;
import java.io.*;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import java.util.stream.Collectors;

public class BSTServer {
    private static BinarySearchTree bst = new BinarySearchTree();
    private static final int PORT = 8080;

    public static void main(String[] args) throws IOException {
        //Binds to `localhost:8080` (or all interfaces)
        HttpServer server = HttpServer.create(new InetSocketAddress(PORT), 0);
        
        server.createContext("/api/insert", new InsertHandler());
        server.createContext("/api/delete", new DeleteHandler());
        server.createContext("/api/search", new SearchHandler());
        server.createContext("/api/tree", new TreeHandler());
        server.createContext("/api/traversal", new TraversalHandler());
        server.createContext("/api/clear", new ClearHandler());
        
        server.setExecutor(null);
        server.start();
        
        System.out.println("BST Server started on port " + PORT);
    }

    static class InsertHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            addCorsHeaders(exchange);
            
            if ("OPTIONS".equals(exchange.getRequestMethod())) {
                exchange.sendResponseHeaders(200, -1);
                return;
            }

            if ("POST".equals(exchange.getRequestMethod())) {
                String body = new BufferedReader(new InputStreamReader(exchange.getRequestBody()))
                    .lines().collect(Collectors.joining("\n"));
                
                try {
                    int value = Integer.parseInt(body.trim());
                    bst.insert(value);
                    
                    String response = "{\"success\":true,\"tree\":" + bst.toJSON() + "}";
                    sendResponse(exchange, 200, response);
                } catch (NumberFormatException e) {
                    sendResponse(exchange, 400, "{\"success\":false,\"error\":\"Invalid number\"}");
                }
            } else {
                exchange.sendResponseHeaders(405, -1);
            }
        }
    }

    static class DeleteHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            addCorsHeaders(exchange);
            
            if ("OPTIONS".equals(exchange.getRequestMethod())) {
                exchange.sendResponseHeaders(200, -1);
                return;
            }

            if ("POST".equals(exchange.getRequestMethod())) {
                String body = new BufferedReader(new InputStreamReader(exchange.getRequestBody()))
                    .lines().collect(Collectors.joining("\n"));
                
                try {
                    int value = Integer.parseInt(body.trim());
                    bst.delete(value);
                    
                    String response = "{\"success\":true,\"tree\":" + bst.toJSON() + "}";
                    sendResponse(exchange, 200, response);
                } catch (NumberFormatException e) {
                    sendResponse(exchange, 400, "{\"success\":false,\"error\":\"Invalid number\"}");
                }
            } else {
                exchange.sendResponseHeaders(405, -1);
            }
        }
    }

    static class SearchHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            addCorsHeaders(exchange);
            
            if ("OPTIONS".equals(exchange.getRequestMethod())) {
                exchange.sendResponseHeaders(200, -1);
                return;
            }

            if ("POST".equals(exchange.getRequestMethod())) {
                String body = new BufferedReader(new InputStreamReader(exchange.getRequestBody()))
                    .lines().collect(Collectors.joining("\n"));
                
                try {
                    int value = Integer.parseInt(body.trim());
                    boolean found = bst.search(value);
                    
                    String response = "{\"success\":true,\"found\":" + found + "}";
                    sendResponse(exchange, 200, response);
                } catch (NumberFormatException e) {
                    sendResponse(exchange, 400, "{\"success\":false,\"error\":\"Invalid number\"}");
                }
            } else {
                exchange.sendResponseHeaders(405, -1);
            }
        }
    }

    static class TreeHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            addCorsHeaders(exchange);
            
            if ("OPTIONS".equals(exchange.getRequestMethod())) {
                exchange.sendResponseHeaders(200, -1);
                return;
            }

            if ("GET".equals(exchange.getRequestMethod())) {
                String response = "{\"success\":true,\"tree\":" + bst.toJSON() + "}";
                sendResponse(exchange, 200, response);
            } else {
                exchange.sendResponseHeaders(405, -1);
            }
        }
    }

    static class TraversalHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            addCorsHeaders(exchange);
            
            if ("OPTIONS".equals(exchange.getRequestMethod())) {
                exchange.sendResponseHeaders(200, -1);
                return;
            }

            if ("GET".equals(exchange.getRequestMethod())) {
                String inorder = bst.inorderTraversal().toString();
                String preorder = bst.preorderTraversal().toString();
                String postorder = bst.postorderTraversal().toString();
                int height = bst.getHeight();
                
                String response = String.format(
                    "{\"success\":true,\"inorder\":%s,\"preorder\":%s,\"postorder\":%s,\"height\":%d}",
                    inorder, preorder, postorder, height
                );
                sendResponse(exchange, 200, response);
            } else {
                exchange.sendResponseHeaders(405, -1);
            }
        }
    }

    static class ClearHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            addCorsHeaders(exchange);
            
            if ("OPTIONS".equals(exchange.getRequestMethod())) {
                exchange.sendResponseHeaders(200, -1);
                return;
            }

            if ("POST".equals(exchange.getRequestMethod())) {
                bst = new BinarySearchTree();
                String response = "{\"success\":true,\"tree\":null}";
                sendResponse(exchange, 200, response);
            } else {
                exchange.sendResponseHeaders(405, -1);
            }
        }
    }

    private static void addCorsHeaders(HttpExchange exchange) {
        exchange.getResponseHeaders().add("Access-Control-Allow-Origin", "*");
        exchange.getResponseHeaders().add("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
        exchange.getResponseHeaders().add("Access-Control-Allow-Headers", "Content-Type");
    }

    private static void sendResponse(HttpExchange exchange, int statusCode, String response) throws IOException {
        byte[] bytes = response.getBytes(StandardCharsets.UTF_8);
        exchange.getResponseHeaders().add("Content-Type", "application/json");
        exchange.sendResponseHeaders(statusCode, bytes.length);
        OutputStream os = exchange.getResponseBody();
        os.write(bytes);
        os.close();
    }
}
