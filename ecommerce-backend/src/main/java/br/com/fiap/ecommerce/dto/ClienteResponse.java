package br.com.fiap.ecommerce.dto;

public record ClienteResponse(
        Long id,
        String nome,
        String email,
        String telefone
) {
}
