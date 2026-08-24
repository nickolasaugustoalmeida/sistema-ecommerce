package br.com.fiap.ecommerce.dto;

import br.com.fiap.ecommerce.model.StatusPedido;
import java.math.BigDecimal;
import java.time.LocalDate;

public record PedidoResponse(
        Long id,
        Long clienteId,
        String clienteNome,
        Long produtoId,
        String produtoNome,
        Integer quantidade,
        BigDecimal precoUnitario,
        BigDecimal valorTotal,
        LocalDate dataPedido,
        StatusPedido status
) {
}
