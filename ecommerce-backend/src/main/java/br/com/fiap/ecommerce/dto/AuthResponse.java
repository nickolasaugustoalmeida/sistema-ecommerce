package br.com.fiap.ecommerce.dto;

public record AuthResponse(
        Long id,
        String nome,
        String email,
        String telefone
) {
}
