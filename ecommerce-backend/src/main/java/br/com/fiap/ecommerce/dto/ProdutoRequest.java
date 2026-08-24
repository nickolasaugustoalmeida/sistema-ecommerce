package br.com.fiap.ecommerce.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.math.BigDecimal;

public record ProdutoRequest(
        @NotBlank(message = "Nome do produto e obrigatorio")
        @Size(max = 100, message = "Nome deve ter no maximo 100 caracteres")
        String nome,

        @NotBlank(message = "Descricao e obrigatoria")
        @Size(max = 200, message = "Descricao deve ter no maximo 200 caracteres")
        String descricao,

        @NotBlank(message = "Categoria e obrigatoria")
        @Size(max = 80, message = "Categoria deve ter no maximo 80 caracteres")
        String categoria,

        @NotNull(message = "Preco e obrigatorio")
        @DecimalMin(value = "0.01", message = "Preco deve ser maior que zero")
        BigDecimal preco,

        @NotNull(message = "Estoque e obrigatorio")
        @Min(value = 0, message = "Estoque nao pode ser negativo")
        Integer estoque
) {
}
