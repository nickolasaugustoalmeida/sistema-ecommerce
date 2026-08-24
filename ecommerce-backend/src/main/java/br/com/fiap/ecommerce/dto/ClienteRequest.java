package br.com.fiap.ecommerce.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ClienteRequest(
        @NotBlank(message = "Nome e obrigatorio")
        @Size(max = 120, message = "Nome deve ter no maximo 120 caracteres")
        String nome,

        @NotBlank(message = "E-mail e obrigatorio")
        @Email(message = "E-mail invalido")
        @Size(max = 120, message = "E-mail deve ter no maximo 120 caracteres")
        String email,

        @NotBlank(message = "Senha e obrigatoria")
        @Size(min = 6, max = 120, message = "Senha deve ter entre 6 e 120 caracteres")
        String senha,

        @NotBlank(message = "Telefone e obrigatorio")
        @Size(max = 20, message = "Telefone deve ter no maximo 20 caracteres")
        String telefone
) {
}
