package br.com.fiap.ecommerce.dto;

import java.time.LocalDateTime;
import java.util.Map;

public record ErrorResponse(
        LocalDateTime dataHora,
        String mensagem,
        Map<String, String> campos
) {
}
