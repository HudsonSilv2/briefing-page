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

  audiences: ["Jovens", "Famílias", "Empresas", "Público premium", "Público popular", "Outro"],

  // Itens do briefing, ligados ao preço de referência (1 unidade).
  formExtras: [
    { id: "cartao", label: "Cartão de visita", price: 60 },
    { id: "timbrado", label: "Papel timbrado", price: 60 },
    { id: "manual-b", label: "Manual básico", price: 140 },
    { id: "manual-a", label: "Manual ampliado", price: 250 },
    { id: "cardapio-s", label: "Cardápio simples", price: 220 },
    { id: "cardapio-c", label: "Cardápio completo", price: 380 },
    { id: "flyer", label: "Flyer", price: 90 },
    { id: "banner", label: "Banner ou cartaz", price: 100 },
    { id: "convite", label: "Convite digital", price: 70 },
    { id: "catalogo", label: "Catálogo ou apresentação", price: 350, from: true },
    { id: "etiqueta", label: "Etiqueta ou embalagem", price: 180, from: true },
    { id: "insta", label: "Artes extras para Instagram", price: 40 },
    { id: "carrossel", label: "Carrossel", price: 140 },
    { id: "destaques", label: "Capas de destaques", price: 60 },
    { id: "outro", label: "Outro", price: 0 },
  ],
};
