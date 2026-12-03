# Simulado Náutico — Arrais-Amador

Site estático em português, sem dependências externas, sem API ou servidor. Banco autoral de 100 questões comentadas, 12 assuntos, sorteio e embaralhamento, modos prova e estudo, revisão de erros, cronômetro, histórico local, tema escuro e apostila. Não é material oficial. Confirme o programa e critérios vigentes com a Marinha antes da prova.

## Publicar no GitHub Pages
1. Crie um repositório público `Simulado-Nautico` no GitHub.
2. Extraia o ZIP e envie todos os arquivos da pasta para a raiz do repositório (index.html deve estar na raiz).
3. Em Settings > Pages, escolha Deploy from a branch, branch main, pasta / (root), Save.
4. Aguarde a publicação e abra o endereço indicado em Settings > Pages. Normalmente é https://SEU-USUARIO.github.io/Simulado-Nautico/.
5. No iPhone, abra no Safari, toque em Compartilhar > Adicionar à Tela de Início.

## Teste local
Abra index.html diretamente ou execute `python -m http.server 8000` nesta pasta e abra http://localhost:8000. O modo offline e instalação dependem de HTTPS ou localhost e suporte do navegador.

## Manutenção
Edite perguntas.js: cada registro tem id único, topic, q, options, correct (índice iniciado em zero) e explanation. O sistema embaralha as alternativas sem alterar a chave. Ao atualizar arquivos, altere a versão do CACHE em sw.js para atualizar a cópia offline. O histórico é local, limitado aos 100 últimos resultados, não sincroniza dispositivos e pode ser apagado pelo navegador. O cronômetro continua enquanto a prova estiver pausada no menu; tempo expirado é corrigido ao retomar. As figuras aparecem na correção de questões selecionadas. A apostila é a versão anterior, incluída sem alterações. O banco foi adaptado do simulado anterior, sem auditoria normativa externa integral. O gabarito fica acessível no código por ser ferramenta de estudo.
