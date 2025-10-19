package com.petpals.petpals.controller;

import com.petpals.petpals.model.Post;
import com.petpals.petpals.model.PostType;
import com.petpals.petpals.model.User;
import com.petpals.petpals.service.PostService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/posts")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class PostController {
    
    private final PostService postService;
    
    @GetMapping
    public ResponseEntity<List<Post>> getAllPosts() {
        return ResponseEntity.ok(postService.getAllPosts());
    }
    
    @GetMapping("/type/{type}")
    public ResponseEntity<List<Post>> getPostsByType(@PathVariable PostType type) {
        return ResponseEntity.ok(postService.getPostsByType(type));
    }
    
    @PostMapping
    public ResponseEntity<Post> createPost(@RequestBody Post post) {
        // Временно создаем тестового пользователя
        User testUser = new User();
        testUser.setId(1L);
        testUser.setUsername("testuser");
        testUser.setEmail("test@test.com");
        testUser.setPassword("password");
        
        Post created = postService.createPost(post, testUser);
        return ResponseEntity.ok(created);
    }
    
    @GetMapping("/search")
    public ResponseEntity<List<Post>> searchPosts(@RequestParam String q) {
        return ResponseEntity.ok(postService.searchPosts(q));
    }
    
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Post>> getUserPosts(@PathVariable Long userId) {
        return ResponseEntity.ok(postService.getUserPosts(userId));
    }
}