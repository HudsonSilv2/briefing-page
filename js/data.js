/* Tabela de valores — "Rascunho V2". Altere preços e textos só neste arquivo. */
window.DATA = {
  packages: [
    {
      id: "logo", name: "Logotipo", price: 200, revisions: 2,
      items: [
        "Briefing e logotipo principal",
        "Versão colorida e monocromática",
        "Adaptação para foto de perfil",
        "1 mockup",
        "Arquivos finais PNG, JPG, PDF e editável",
      ],
    },
    {
      id: "logo-var", name: "Logotipo + variações", price: 280, revisions: 2,
      items: [
        "Tudo do Logotipo",
        "Versões horizontal e vertical",
        "Símbolo isolado",
        "Versões preto, branco e negativa",
        "Capa para Facebook",
        "2 mockups",
      ],
    },
    {
      id: "basica", name: "Identidade Básica", price: 420, revisions: 3,
      items: [
        "Logotipo e variações",
        "Paleta de cores com códigos",
        "Tipografia",
        "Elementos gráficos básicos",
        "Folha-resumo da identidade",
        "Cartão de visita e assinatura de e-mail",
        "Capa para Facebook e 2 artes para Instagram",
        "3 mockups",
      ],
    },
    {
      id: "intermediaria", name: "Identidade Intermediária", price: 600, revisions: 3,
      items: [
        "Tudo da Identidade Básica",
        "Padrões gráficos exclusivos",
        "Kit com 5 ícones",
        "Manual de marca básico",
        "Papel timbrado",
        "5 capas de destaques",
        "5 artes para Instagram no total",
        "1 flyer e 4 mockups",
      ],
    },
    {
      id: "completa", name: "Identidade Completa", price: 900, revisions: 4,
      items: [
        "Tudo da Identidade Intermediária",
        "Manual de marca ampliado",
        "10 artes para Instagram",
        "1 carrossel de até 6 slides",
        "3 modelos de post reutilizáveis",
        "1 banner ou cartaz",
        "6 mockups",
      ],
    },
  ],

  // Materiais avulsos. "from" = preço inicial, o valor final depende do trabalho.
  extras: [
    { label: "Cartão de visita, frente e verso", price: 60 },
    { label: "Papel timbrado", price: 60 },
    { label: "Assinatura de e-mail", price: 40 },
    { label: "Manual básico, até 8 páginas", price: 140 },
    { label: "Manual ampliado, até 16 páginas", price: 250 },
    { label: "Mockup extra", price: 40 },
    { label: "Ícone personalizado (kit com 5: R$ 180)", price: 50 },
    { label: "Padrão exclusivo", price: 100 },
    { label: "Flyer (frente e verso: R$ 140)", price: 90 },
    { label: "Banner ou cartaz", price: 100 },
    { label: "Convite digital", price: 70 },
    { label: "Cardápio simples, até 2 páginas e 30 itens", price: 220 },
    { label: "Cardápio completo, até 4 páginas e 60 itens", price: 380 },
    { label: "Catálogo ou apresentação comercial, até 8 páginas", price: 350, from: true },
    { label: "Etiqueta ou embalagem simples", price: 180, from: true },
  ],

  social: [
    { label: "1 arte para Instagram", price: 40 },
    { label: "Pacote com 5 artes", price: 140 },
    { label: "Pacote com 10 artes", price: 250 },
    { label: "Pacote com 15 artes", price: 350 },
    { label: "Story", price: 40 },
    { label: "Carrossel, até 6 slides", price: 140 },
    { label: "Slide extra de carrossel", price: 25 },
    { label: "Capa para Facebook", price: 50 },
    { label: "5 capas de destaques", price: 60 },
    { label: "Adaptação do logo para perfil", price: 40 },
    { label: "3 modelos de post reutilizáveis", price: 180 },
  ],

  rules: [
    "Prazo mínimo de 7 dias. Intermediária: 10 a 14 dias. Completa: 14 a 21 dias.",
    "Pagamento em duas partes: 50% para começar e 50% na aprovação final, antes de entregar os arquivos finais e editáveis.",
    "As artes de redes sociais são feitas com textos e imagens enviados por você. Não inclui redação, fotografia, publicação nem gestão de perfil.",
    "Manuais avulsos não incluem a criação da identidade.",
    "Não incluem: impressão, registro de marca, compra de fontes e imagens pagas, produção de textos e fotos.",
    "O orçamento final é fechado depois do briefing. Quantidades extras seguem os preços de página adicional e redes sociais.",
  ],

  // Itens do briefing, ligados ao preço de referência (1 unidade). quote = sob consulta.
  formExtras: [
    { id: "cartao", label: "Cartão de visita", price: 60 },
    { id: "timbrado", label: "Papel timbrado", price: 60 },
    { id: "manual-b", label: "Manual básico", price: 140 },
    { id: "manual-a", label: "Manual ampliado", price: 250 },
    { id: "cardapio-s", label: "Cardápio simples", price: 220 },
    { id: "cardapio-c", label: "Cardápio completo", price: 380 },
    { id: "flyer", label: "Flyer", price: 90 },
    { id: "banner", label: "Banner / cartaz", price: 100 },
    { id: "convite", label: "Convite digital", price: 70 },
    { id: "catalogo", label: "Catálogo / apresentação", price: 350, from: true },
    { id: "etiqueta", label: "Etiqueta / embalagem", price: 180, from: true },
    { id: "documento", label: "Documento / proposta", price: 0, quote: true },
    { id: "icones", label: "Ícones personalizados", price: 50 },
    { id: "mockups", label: "Mockups extras", price: 40 },
    { id: "perfil", label: "Foto de perfil", price: 40 },
    { id: "capa-fb", label: "Capa para Facebook", price: 50 },
    { id: "outro", label: "Outro", price: 0, quote: true },
  ],

  thanks: "Obrigado por preencher! Com essas respostas eu consigo montar a proposta certa para você, sem achismos. Se preferir, pode enviar referências e arquivos junto com este formulário.",

  // Estrutura do formulário. type: text | textarea | date | single | multi | confirm
  sections: [
    {
      title: "Sobre você e o que você quer contratar",
      cards: [
        { title: "Sobre você e o seu negócio", fields: [
          { k: "nome", label: "Seu nome", type: "text", req: true, auto: "name" },
          { k: "marca", label: "Nome da empresa ou marca (grafia exata)", type: "text", req: true },
          { k: "ramo", label: "Ramo de atuação", type: "text" },
          { k: "cidade", label: "Cidade (atende online?)", type: "text", auto: "address-level2" },
          { k: "contato", label: "WhatsApp ou e-mail", type: "text", req: true },
          { k: "site", label: "Site (se tiver)", type: "text" },
          { k: "oferta", label: "O que você vende ou oferece?", type: "textarea" },
          { k: "publico", label: "Quem é o seu público principal? (pode marcar mais de um)", type: "multi",
            options: ["Jovens", "Famílias", "Empresas", "Público premium", "Público popular", "Outro"] },
          { k: "diferencial", label: "Qual é o diferencial do seu negócio? Como quer ser lembrado(a)?", type: "textarea" },
        ] },
        { title: "O que você quer contratar?", special: "package" },
        { title: "Serviços adicionais ou quantidades extras (opcional)", special: "extras", fields: [
          { k: "detalhes", label: "Detalhes ou quantidades dos itens adicionais", type: "textarea",
            placeholder: "Ex.: cardápio de 3 páginas, 2 mockups extras" },
        ] },
      ],
    },
    {
      title: "Situação atual e estilo desejado",
      cards: [
        { title: "Situação atual da marca", fields: [
          { k: "logo_atual", label: "Você já tem um logotipo?", type: "single",
            options: ["Não, é do zero", "Sim, quero redesenhar", "Sim, quero manter e evoluir"] },
          { k: "arquivos", label: "Se já tem, você possui os arquivos?", type: "single",
            options: ["Tenho o editável", "Só tenho imagem (PNG/JPG)", "Não tenho os arquivos", "Não se aplica"] },
          { k: "uso", label: "Onde a marca será usada? (pode marcar vários)", type: "multi",
            options: ["Uso digital", "Fachada / placa", "Embalagem", "Cardápio", "Uniforme", "Veículo", "Site", "Materiais impressos", "Documentos", "Outro"] },
        ] },
        { title: "Estilo desejado", fields: [
          { k: "sensacoes", label: "Que sensações a marca deve passar? (marque até 4)", type: "multi", max: 4,
            options: ["Moderna", "Minimalista", "Elegante", "Divertida", "Artesanal", "Tecnológica", "Luxo / premium", "Acolhedora", "Ousada", "Clássica", "Natural", "Urbana"] },
          { k: "tipo_logo", label: "Tipo de logotipo que você imagina", type: "single",
            options: ["Só o nome", "Nome + símbolo", "Monograma / iniciais", "Mascote", "Emblema", "Sem preferência"] },
          { k: "tipografia", label: "Estilo de letra (tipografia)", type: "single",
            options: ["Moderna, sem serifa", "Clássica, com serifa", "Manuscrita", "Forte / impactante", "Delicada", "Sem preferência"] },
          { k: "cores_gosta", label: "Cores que você gosta", type: "text" },
          { k: "cores_evitar", label: "Cores que quer evitar", type: "text" },
          { k: "referencias", label: "Referências: links, perfis ou marcas que você admira, e o que gosta nelas", type: "textarea" },
          { k: "nao_quer", label: "O que você NÃO quer de jeito nenhum na sua marca?", type: "textarea" },
        ] },
      ],
    },
    {
      title: "Conteúdo, prazo e processo",
      cards: [
        { title: "Conteúdo e materiais", fields: [
          { k: "nome_logo", label: "Nome exato que vai no logotipo", type: "text" },
          { k: "slogan", label: "Slogan (se tiver)", type: "text" },
          { k: "pronto", label: "O que você já tem pronto para enviar?", type: "multi",
            options: ["Textos", "Contatos p/ os materiais", "Fotos / imagens próprias", "Itens e preços do cardápio", "Logo atual", "Ainda vou preparar"] },
          { k: "infos", label: "Informações que devem aparecer nos materiais (endereço, telefone, e-mail etc.)", type: "textarea" },
        ] },
        { title: "Prazo e processo", fields: [
          { k: "entrega", label: "Data desejada de entrega", type: "date" },
          { k: "evento", label: "Existe evento ou lançamento? Qual data?", type: "text" },
          { k: "aprova", label: "Quem aprova o projeto?", type: "single",
            options: ["Só eu", "Eu e sócios/família", "Outra pessoa"] },
          { k: "canal", label: "Melhor canal para conversar", type: "text" },
          { k: "horario", label: "Melhor horário para retorno", type: "text" },
          { k: "ciencia", label: "Ciência sobre o processo (marque todos para confirmar)", type: "confirm",
            options: ["Prazo mínimo de 7 dias", "Pagamento 50/50", "Editável após o pagamento final", "Rodadas de ajustes conforme o pacote", "Impressão não inclusa", "Sem artes/posts/stories"] },
          { k: "mais", label: "Algo mais que seja importante eu saber sobre o seu projeto?", type: "textarea" },
        ] },
      ],
    },
  ],
};
