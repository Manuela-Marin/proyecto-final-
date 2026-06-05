package com.icesi.tallerJPA.security;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.userdetails.UserDetails;


import org.springframework.stereotype.Service;


import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.function.Function;

@Service
public class JwtService {

    @Value("${app.security.secretkey}")
    private String secretKey;

    @Value("${app.security.expirationMinutes}")
    private int expirationMinutes;

    public String generateToken(UserDetails userDetails) {
        Date now = new Date();
        Date expiryDate = new Date(now.getTime() + expirationMinutes * 60L * 1000L);


        return Jwts.builder()
                .setClaims(createClaims(userDetails))
            .setSubject(userDetails.getUsername())
                .setIssuedAt(now)
                .setExpiration(expiryDate)
                .signWith(Keys.hmacShaKeyFor(secretKey.getBytes()))
                .compact();



    }

    public Map<String, Object> createClaims(UserDetails userDetails) {
        Map<String, Object> claims = new HashMap<>();
        claims.put("email", userDetails.getUsername());
        claims.put("authorities",
                userDetails.getAuthorities()
                        .stream()
                        .map(authority -> authority.getAuthority())
                        .toList());
        return claims;
    }


    public Claims extractAllClaims(String token) {
        try{
            Claims claims = Jwts.parserBuilder()
                    .setSigningKey(Keys.hmacShaKeyFor(secretKey.getBytes()))
                    .build()
                    .parseClaimsJws(token)
                    .getBody();
            return claims;
        } catch (ExpiredJwtException e) {
            System.out.println("Token expirado: " + e.getMessage());
            throw e;
        } catch (UnsupportedJwtException e) {
            System.out.println("Token no soportado: " + e.getMessage());
            throw e;
        } catch (MalformedJwtException e) {
            System.out.println("Token mal formado: " + e.getMessage());
            throw e;
        } catch (SignatureException e) {
            System.out.println("Firma JWT inválida: " + e.getMessage());
            throw e;
        } catch (IllegalArgumentException e) {
            System.out.println("Token vacío o nulo: " + e.getMessage());
            throw e;
        }
    }

}
