# language: pt
# História no Jira: QCISL-1

@QCISL-1
Funcionalidade: Acesso à página do Real Device Cloud
  Como visitante do site da Sauce Labs,
  quero acessar a página do Real Device Cloud a partir da página inicial,
  para conhecer a solução de testes em dispositivos reais.

  @CA01
  Cenário: CA01 - Carregar a página inicial
    Dado que o visitante está com o navegador aberto
    Quando acessa "https://saucelabs.com"
    Então o título da aba contém "Sauce Labs"

  @CA02
  Cenário: CA02 - Acessar o Real Device Cloud pelo rodapé
    Dado que o visitante está na página inicial
    Quando clica no link "Real Device Cloud" no rodapé
    Então a URL contém "/products/real-device-cloud"
    E o título da aba é "Real Device Cloud | Sauce Labs"
