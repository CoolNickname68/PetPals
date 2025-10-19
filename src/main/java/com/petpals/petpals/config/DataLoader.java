package com.petpals.petpals.config;

import com.petpals.petpals.model.User;
import com.petpals.petpals.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataLoader implements CommandLineRunner {

    private final UserRepository userRepository;

    @Override
    public void run(String... args) throws Exception {
        // Создаем тестового пользователя если его нет
        if (userRepository.findByUsername("testuser").isEmpty()) {
            User testUser = User.builder()
                .username("testuser")
                .email("test@test.com")
                .password("password")
                .build();
            userRepository.save(testUser);
            System.out.println("Создан тестовый пользователь: testuser");
        }
    }
}