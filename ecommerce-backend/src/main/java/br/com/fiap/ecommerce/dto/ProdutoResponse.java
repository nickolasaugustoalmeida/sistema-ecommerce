package br.com.fiap.ecommerce.dto;

import java.math.BigDecimal;

public record ProdutoResponse(
        Long id,
        String nome,
        String descricao,
        String categoria,
        BigDecimal preco,
        Integer estoque
) {
}
