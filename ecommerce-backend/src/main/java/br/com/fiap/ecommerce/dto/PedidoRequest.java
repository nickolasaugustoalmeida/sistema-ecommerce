package br.com.fiap.ecommerce.dto;

import br.com.fiap.ecommerce.model.StatusPedido;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;

public record PedidoRequest(
        @NotNull(message = "Cliente e obrigatorio")
        Long clienteId,

        @NotNull(message = "Produto e obrigatorio")
        Long produtoId,

        @NotNull(message = "Quantidade e obrigatoria")
        @Min(value = 1, message = "Quantidade deve ser maior que zero")
        Integer quantidade,

        LocalDate dataPedido,

        StatusPedido status
) {
}
