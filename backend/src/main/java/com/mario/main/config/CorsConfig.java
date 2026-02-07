package com.mario.main.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class CorsConfig {
	@Bean
	public WebMvcConfigurer corsConfigurer() {
		//WebMvcConfigurer class provides all methods regarding CORS implementation
		return new WebMvcConfigurer() {
		@Override
		public void addCorsMappings(CorsRegistry registry) {
			registry.addMapping("/api/**") //Maps all URLs
			.allowedOrigins("http://localhost:5173") //Allow Clients URL
			.allowedMethods("GET","POST","PUT","DELETE"); //Allows REST methods
		}
		};
	}
}
