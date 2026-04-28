package com.reliefconnect.backend;

import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

import com.reliefconnect.backend.entity.User;
import com.reliefconnect.backend.repository.UserRepository;

@SpringBootApplication
public class ReliefconnectBackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(ReliefconnectBackendApplication.class, args);
	}

	@Bean
	public CommandLineRunner initDatabase(UserRepository userRepository) {
		return args -> {
			if (userRepository.findByEmail("admin@example.com").isEmpty()) {
				User admin = new User();
				admin.setName("Admin");
				admin.setEmail("admin@example.com");
				admin.setPassword("admin123");
				admin.setRole("Admin");
				userRepository.save(admin);
				System.out.println("Default admin user created: admin@example.com / admin123");
			}
		};
	}

}
