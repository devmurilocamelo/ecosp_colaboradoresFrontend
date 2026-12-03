# Como contribuir

## Branches

Uma branch por issue do AgilBoard, saindo de `main`:

```text
feature/AGL-14-splash
feature/AGL-17-ecopontos
fix/AGL-19-saldo-negativo
```

## Commits

Mensagem curta, no imperativo, com a issue no começo:

```text
AGL-17: filtra ecopontos por categoria
AGL-13: salva tema no localStorage
```

## Pull Request

1. Atualize sua branch com a `main` antes de abrir o PR.
2. No título, a issue e o que mudou: `AGL-18 · Tabela de histórico responsiva`.
3. Na descrição, marque os itens "A fazer" do arquivo que você concluiu e anexe um print (desktop e 375px).
4. Pelo menos 1 pessoa do time revisa antes do merge.
5. Mova o card no AgilBoard: *A fazer → Em andamento → Em revisão → Concluído*.

## Antes de pedir revisão

- [ ] Nenhuma cor em hex fora de `css/base/tokens.css`
- [ ] Funciona no tema claro e no escuro
- [ ] Funciona em 375px sem rolagem horizontal
- [ ] Navegável só com teclado (Tab, Enter, Esc)
- [ ] Sem erros no console (F12)
