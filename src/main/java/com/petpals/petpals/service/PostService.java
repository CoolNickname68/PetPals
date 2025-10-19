package com.petpals.petpals.service;

import com.petpals.petpals.model.Post;
import com.petpals.petpals.model.PostType;
import com.petpals.petpals.model.User;
import com.petpals.petpals.repository.PostRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class PostService {
    
    private final PostRepository postRepository;
    
    public List<Post> getAllPosts() {
        return postRepository.findAllByOrderByCreatedAtDesc();
    }
    
    public List<Post> getPostsByType(PostType type) {
        return postRepository.findByTypeOrderByCreatedAtDesc(type);
    }
    
    public Post createPost(Post post, User author) {
        post.setAuthor(author);
        return postRepository.save(post);
    }
    
    public Optional<Post> getPostById(Long id) {
        return postRepository.findById(id);
    }
    
    public List<Post> searchPosts(String query) {
        return postRepository.searchPosts(query);
    }
    
    public List<Post> getUserPosts(Long userId) {
        return postRepository.findByAuthorIdOrderByCreatedAtDesc(userId);
    }
}