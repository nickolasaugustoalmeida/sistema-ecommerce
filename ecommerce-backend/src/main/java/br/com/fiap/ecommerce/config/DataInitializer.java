package br.com.fiap.ecommerce.config;

import br.com.fiap.ecommerce.model.Cliente;
import br.com.fiap.ecommerce.model.Pedido;
import br.com.fiap.ecommerce.model.Produto;
import br.com.fiap.ecommerce.model.StatusPedido;
import br.com.fiap.ecommerce.repository.ClienteRepository;
import br.com.fiap.ecommerce.repository.PedidoRepository;
import br.com.fiap.ecommerce.repository.ProdutoRepository;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.transaction.annotation.Transactional;

@Configuration
public class DataInitializer {

    @Bean
    @Transactional
    CommandLineRunner carregarDadosIniciais(ClienteRepository clienteRepository,
                                            ProdutoRepository produtoRepository,
                                            PedidoRepository pedidoRepository) {
        return args -> {
            Cliente cliente = clienteRepository.findByEmail("cliente@ecommerce.com")
                    .orElseGet(() -> clienteRepository.save(new Cliente(
                            "Cliente Teste",
                            "cliente@ecommerce.com",
                            "123456",
                            "(11) 99999-0000"
                    )));

            List<Produto> produtos = produtoRepository.findAll();
            Produto teclado = produtos.stream()
                    .filter(produto -> produto.getNome().equalsIgnoreCase("Teclado mecanico"))
                    .findFirst()
                    .orElseGet(() -> produtoRepository.save(new Produto(
                            "Teclado mecanico",
                            "Teclado compacto para setup de trabalho",
                            "Informatica",
                            new BigDecimal("249.90"),
                            20
                    )));

            produtoRepository.findAll().stream()
                    .filter(produto -> produto.getNome().equalsIgnoreCase("Mouse sem fio"))
                    .findFirst()
                    .orElseGet(() -> produtoRepository.save(new Produto(
                            "Mouse sem fio",
                            "Mouse ergonomico com bateria recarregavel",
                            "Informatica",
                            new BigDecimal("129.90"),
                            30
                    )));

            if (!pedidoRepository.findByClienteIdOrderByDataPedidoDesc(cliente.getId()).isEmpty()) {
                return;
            }

            teclado.setEstoque(teclado.getEstoque() - 1);
            pedidoRepository.save(new Pedido(
                    LocalDate.now(),
                    StatusPedido.PAGO,
                    1,
                    teclado.getPreco(),
                    teclado.getPreco(),
                    cliente,
                    teclado
            ));
        };
    }
}
