package com.icesi.tallerJPA.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class SwaggerConfig {
    @Bean
    public OpenAPI bienestarAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("Bienestar API")
                        .version("1.0")
                        .description("Documentacion APO REST con JWT, DTOs y MapStruct"));
    }
}
