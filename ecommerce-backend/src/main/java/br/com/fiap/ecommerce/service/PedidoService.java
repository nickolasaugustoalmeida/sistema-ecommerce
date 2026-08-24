package br.com.fiap.ecommerce.service;

import br.com.fiap.ecommerce.dto.PedidoRequest;
import br.com.fiap.ecommerce.dto.PedidoResponse;
import br.com.fiap.ecommerce.model.Cliente;
import br.com.fiap.ecommerce.model.Pedido;
import br.com.fiap.ecommerce.model.Produto;
import br.com.fiap.ecommerce.model.StatusPedido;
import br.com.fiap.ecommerce.repository.PedidoRepository;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class PedidoService {

    private final PedidoRepository pedidoRepository;
    private final ClienteService clienteService;
    private final ProdutoService produtoService;

    public PedidoService(PedidoRepository pedidoRepository, ClienteService clienteService, ProdutoService produtoService) {
        this.pedidoRepository = pedidoRepository;
        this.clienteService = clienteService;
        this.produtoService = produtoService;
    }

    @Transactional(readOnly = true)
    public List<PedidoResponse> listar(Long clienteId) {
        List<Pedido> pedidos = clienteId == null
                ? pedidoRepository.findAll()
                : pedidoRepository.findByClienteIdOrderByDataPedidoDesc(clienteId);

        return pedidos.stream().map(this::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public PedidoResponse buscarPorId(Long id) {
        return toResponse(buscarEntidade(id));
    }

    @Transactional
    public PedidoResponse criar(PedidoRequest request) {
        Cliente cliente = clienteService.buscarEntidade(request.clienteId());
        Produto produto = produtoService.buscarEntidade(request.produtoId());
        baixarEstoque(produto, request.quantidade());

        BigDecimal precoUnitario = produto.getPreco();
        BigDecimal valorTotal = calcularTotal(precoUnitario, request.quantidade());
        Pedido pedido = new Pedido(
                request.dataPedido() == null ? LocalDate.now() : request.dataPedido(),
                request.status() == null ? StatusPedido.ABERTO : request.status(),
                request.quantidade(),
                precoUnitario,
                valorTotal,
                cliente,
                produto
        );

        return toResponse(pedidoRepository.save(pedido));
    }

    @Transactional
    public PedidoResponse atualizar(Long id, PedidoRequest request) {
        Pedido pedido = buscarEntidade(id);
        devolverEstoque(pedido);

        Cliente cliente = clienteService.buscarEntidade(request.clienteId());
        Produto produto = produtoService.buscarEntidade(request.produtoId());
        baixarEstoque(produto, request.quantidade());

        pedido.setCliente(cliente);
        pedido.setProduto(produto);
        pedido.setQuantidade(request.quantidade());
        pedido.setPrecoUnitario(produto.getPreco());
        pedido.setValorTotal(calcularTotal(produto.getPreco(), request.quantidade()));
        pedido.setDataPedido(request.dataPedido() == null ? LocalDate.now() : request.dataPedido());
        pedido.setStatus(request.status() == null ? StatusPedido.ABERTO : request.status());

        return toResponse(pedidoRepository.save(pedido));
    }

    @Transactional
    public void remover(Long id) {
        Pedido pedido = buscarEntidade(id);
        devolverEstoque(pedido);
        pedidoRepository.delete(pedido);
    }

    @Transactional(readOnly = true)
    public Pedido buscarEntidade(Long id) {
        return pedidoRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Pedido nao encontrado"));
    }

    private void baixarEstoque(Produto produto, Integer quantidade) {
        if (produto.getEstoque() < quantidade) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Estoque insuficiente para o produto");
        }
        produto.setEstoque(produto.getEstoque() - quantidade);
    }

    private void devolverEstoque(Pedido pedido) {
        Produto produto = pedido.getProduto();
        produto.setEstoque(produto.getEstoque() + pedido.getQuantidade());
    }

    private BigDecimal calcularTotal(BigDecimal precoUnitario, Integer quantidade) {
        return precoUnitario.multiply(BigDecimal.valueOf(quantidade));
    }

    public PedidoResponse toResponse(Pedido pedido) {
        return new PedidoResponse(
                pedido.getId(),
                pedido.getCliente().getId(),
                pedido.getCliente().getNome(),
                pedido.getProduto().getId(),
                pedido.getProduto().getNome(),
                pedido.getQuantidade(),
                pedido.getPrecoUnitario(),
                pedido.getValorTotal(),
                pedido.getDataPedido(),
                pedido.getStatus()
        );
    }
}
