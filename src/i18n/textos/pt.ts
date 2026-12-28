// Textos en portugués de Portugal (no de Brasil). Mismas claves que el catalán (lo comprueba pruebas/textos.test.ts). Traducción de Claude, pendiente de una lectura nativa (diseño §3).
import { AGENDA } from '../../datos/agenda';
import type { Textos } from './ca';

export const pt: Textos = {
  meta: {
    marca: 'Synentor',
    lema: 'A sua empresa, ligada.',
    descripcion:
      'Consultoria de IA e vendas com software próprio feito em Andorra: Synentor Suite ERP-CRM multiempresa, MUV e trabalhos de IA por medida.',
  },
  nav: {
    inicio: 'Início',
    servicios: 'Serviços',
    facturacion: 'Faturação',
    precios: 'Preços',
    contacto: 'Contacto',
    demo: 'Peça uma demonstração',
    entrar: 'Entrar',
    idioma: 'Idioma',
    menu: 'Menu',
    saltar: 'Ir para o conteúdo',
  },
  franjaIdioma: {
    idioma: 'português',
    texto: 'Quer ver esta página em {idioma}?',
    aceptar: 'Sim, mudar',
    cerrar: 'Não, obrigado',
  },
  pie: {
    empresa: 'Empresa',
    legal: 'Legal',
    avisoLegal: 'Aviso legal',
    privacidad: 'Privacidade',
    cookies: 'Cookies',
    estadisticas: 'Estatísticas de visitas sem cookies (Cloudflare Web Analytics).',
    linkedin: 'Synentor no LinkedIn (abre num novo separador)',
  },
  cookiesAviso: {
    titulo: 'Cookies',
    aviso: '{empresas} usam cookies para {finalidades}. Só são ativados se os aceitar. Pode recusá-los ou escolher, e mudar de ideias quando quiser com o botão dos cookies. Os dados podem sair de Andorra e da União Europeia.',
    y: ' e ',
    politica: 'Política de cookies',
    aceptar: 'Aceitar todos',
    rechazar: 'Recusar todos',
    configurar: 'Personalizar',
    guardar: 'Guardar a minha escolha',
    siempre: 'Sempre ativos',
    flotante: 'Definições de cookies',
    necesarias: { nombre: 'Necessários', texto: 'A língua que escolhe (cookie «lang», 1 ano), a sua escolha sobre os cookies («synentor_consentimiento», 12 meses) e a verificação antirrobôs do formulário de contacto (Cloudflare). Não podem ser desativados.' },
    estadisticas: { nombre: 'Estatísticas', texto: 'Que páginas são visitadas e como se navega, para melhorar o site. O Clarity grava a sessão com o que se escreve ocultado.', finalidad: 'medir as visitas' },
    publicidad: { nombre: 'Publicidade', texto: 'Para mostrar anúncios da Synentor a quem já visitou o site e saber se funcionam.', finalidad: 'mostrar-lhe anúncios da Synentor noutros sites' },
    herramientas: {
      ga4: 'Google Analytics (Google): cookies «_ga», até 13 meses.',
      clarity: 'Microsoft Clarity (Microsoft): cookie «_clck», 1 ano, e «_clsk», 1 dia.',
      metaPixel: 'Pixel da Meta (Meta Platforms): cookie «_fbp», 90 dias, e os da Meta no seu domínio.',
      linkedin: 'LinkedIn Insight Tag (LinkedIn): cookies do LinkedIn no seu domínio, até 1 ano.',
    },
  },
  estados: {
    disponible: 'Disponível',
    inminente: 'Em desenvolvimento iminente',
    a_medida: 'Por medida',
    inminenteLargo: 'Em desenvolvimento iminente e adaptação por medida ao cliente',
  },
  inicio: {
    titulo: 'Consultoria de IA e ERP-CRM em Andorra, Espanha e Europa',
    descripcion:
      'ERP-CRM multiempresa feito em Andorra, MUV e consultoria de IA e vendas para Andorra, Espanha e Europa. Veja o que está disponível no seu país, módulo a módulo.',
    portada: {
      antetitulo: 'Consultoria de IA e vendas · Software próprio feito em Andorra',
      titulo: 'A sua empresa, ligada.',
      subtitulo:
        'Contabilidade, salários, compras, vendas e tramitações num só lugar. Com uma IA que faz o trabalho repetitivo e uma consultoria que o acompanha.',
      botonDemo: 'Peça uma demonstração',
      botonPrecio: 'Calcule o seu preço',
      nota: 'A partir de {base} por mês por empresa · {usuario} por utilizador · sem impostos',
      animacion: { pausa: 'Pausar a animação', reanuda: 'Retomar a animação' },
      nodos: { compras: 'Compras', ventas: 'Vendas e CRM', rrhh: 'RH', contabilidad: 'Contabilidade', bancos: 'Bancos', muv: 'MUV' },
    },
    problema: {
      titulo: 'Demasiados programas. Demasiadas folhas de cálculo. Demasiado trabalho repetido.',
      puntos: [
        'Faturas que alguém tem de digitar uma a uma.',
        'Salários e CASS que dependem de uma só pessoa.',
        'Bancos que só batem certo no fim do mês.',
        'Leis que mudam no BOPA sem que você saiba.',
      ],
      cierre: 'A Synentor põe tudo no mesmo sítio e faz por si o trabalho que se repete.',
    },
    pilares: {
      titulo: 'Três formas de fazer crescer a sua empresa',
      suite: {
        titulo: 'Synentor Suite ERP-CRM',
        texto:
          'A gestão completa da empresa, feita para Andorra: contabilidade com o plano andorrano, tesouraria, compras, vendas e CRM, recursos humanos, fiscal e jurídico.',
      },
      muv: {
        titulo: 'MUV',
        texto:
          'O cérebro operativo da empresa: mapas de conhecimento, tarefas com responsáveis, datas e dependências, e uma IA privada que funciona no seu escritório.',
      },
      consultoria: {
        titulo: 'Consultoria de IA e vendas',
        texto: 'Diagnóstico, formação, assistentes e automatizações. E trabalhos de IA por medida, conforme o seu orçamento.',
      },
      mas: 'Descubra',
    },
    ciberseguridad: {
      etiqueta: 'Disponível em breve',
      titulo: 'Cibersegurança, dentro do seu programa',
      texto: 'Palavras-passe divulgadas, acessos estranhos, simulacros de correios falsos e incidentes com os seus prazos legais. E criptografia pós-quântica, em desenvolvimento.',
      mas: 'Veja o que ganha',
    },
    rrhh: {
      titulo: 'Recursos humanos de Andorra, a sério.',
      texto:
        'Ficha, contratos, inscrição na CASS, salário e IRPF andorrano, férias, horários, registo de ponto com portal do colaborador e acertos finais. Tudo ligado à contabilidade.',
      puntos: [
        'Os documentos das pessoas são lidos por uma IA que funciona nas suas instalações.',
        'Leitura dos documentos de identificação para preencher a ficha em segundos.',
        'Cada alteração fica registada.',
      ],
      espana:
        'Em Espanha: salários e leitura de convenções coletivas do registo oficial (REGCON e BOE), em desenvolvimento iminente e adaptação por medida ao cliente.',
      dato:
        'Na oficina onde nasceu, no segundo mês quase 8 em cada 10 pessoas que trabalharam o mês inteiro já registavam o ponto no portal do colaborador.',
      cifra: {
        etiqueta: 'registavam o ponto no portal do colaborador',
        texto: '{fichan} das {total} pessoas que trabalharam o mês inteiro ({mes}), na oficina onde nasceu a Synentor.',
        fuente: 'Dado medido: contagem na base de dados do programa, sem dados de pessoas.',
      },
    },
    multiempresa: {
      titulo: 'Muitas empresas. Uma só instalação.',
      texto:
        'Cada empresa, isolada das outras, com os seus utilizadores e permissões. Ideal para grupos e gabinetes de contabilidade: muda de empresa num instante.',
      puntos: ['Paga por empresa e por utilizador, não por cada pessoa do quadro de pessoal.', '{usuario} por utilizador por mês, desde o primeiro.', 'Empresa adicional: {empresaAdicional} por mês.'],
    },
    ia: {
      titulo: 'A sua IA, em sua casa.',
      texto:
        'As faturas dos fornecedores e os documentos das pessoas são lidos por uma IA que funciona num equipamento da sua empresa. Esses documentos não saem para a nuvem.',
    },
    compras: {
      titulo: 'As faturas leem-se sozinhas.',
      texto:
        'Envie-as por correio eletrónico ou deixe-as numa pasta: a Synentor lê-as, regista o fornecedor se for preciso e prepara o rascunho para que só tenha de o rever.',
      pasos: ['Fatura por correio eletrónico', 'A IA lê-a', 'Rascunho para rever', 'Contabilizada'],
    },
    bancos: {
      titulo: 'Qualquer banco, reconciliado.',
      texto: 'Norma 43, OFX, MT940, CAMT.053, CSV ou Excel: a Synentor lê o extrato e propõe-lhe a reconciliação.',
      pasos: ['Extrato do banco', 'Movimentos lidos', 'Reconciliação proposta', 'Confirma-a você'],
    },
    juridico: {
      titulo: 'A lei andorrana, vigiada.',
      texto:
        'Vigilância do BOPA, tramitações oficiais com os respetivos prazos, assembleias de sócios e prevenção do branqueamento de capitais para entidades obrigadas.',
    },
    historia: {
      titulo: 'Nasce dentro de uma empresa real.',
      texto:
        'A Synentor não é uma maqueta: nasceu a gerir todos os dias uma empresa andorrana, uma oficina com lojas. Cada ecrã foi feito a resolver um problema verdadeiro.',
      fundador: {
        titulo: '37 anos de experiência na banca.',
        texto: 'O fundador da Synentor trabalhou 37 anos no setor bancário. Hoje põe essa experiência ao serviço da sua empresa.',
      },
    },
    precio: {
      titulo: 'Um preço claro, sem surpresas.',
      texto: 'Escolha os módulos de que precisa e veja o total na hora. Os que andam juntos juntam-se sozinhos.',
      boton: 'Calcule o seu preço',
    },
    final: {
      titulo: 'Falemos da sua empresa.',
      texto: 'Mostramos-lhe a Synentor com casos como o seu e dizemos-lhe, sem compromisso, por onde começaríamos.',
      boton: 'Peça uma demonstração',
    },
  },
  contacto: {
    titulo: 'Contacto: peça uma demonstração · Synentor',
    descripcion: 'Escreva-nos e respondemos num dia útil, de segunda a sexta-feira, das 9:00 às 18:00. Estamos em Escaldes-Engordany (Andorra).',
    encabezado: 'Falemos.',
    entrada: 'Conte-nos do que precisa. Respondemos num dia útil, de segunda a sexta-feira, das 9:00 às 18:00 (hora de Andorra).',
    datos: 'Dados de contacto',
    correo: 'Correio eletrónico',
    telefono: 'Telefone',
    direccion: 'Morada',
    horario: 'Horário',
    horarioTexto: 'De segunda a sexta-feira, das 9:00 às 18:00 (hora de Andorra)',
    despues: {
      titulo: 'O que acontece depois',
      pasos: [
        'Recebemos a sua mensagem no correio eletrónico da empresa.',
        'Respondemos num dia útil.',
        'Se quiser, preparamos-lhe uma proposta por escrito.',
      ],
    },
    formulario: {
      titulo: 'Envie-nos uma mensagem',
      nombre: 'Nome',
      correo: 'Correio eletrónico',
      empresa: 'Empresa',
      telefono: 'Telefone',
      asunto: 'Assunto',
      asuntos: {
        informacion: 'Informação geral',
        demostracion: 'Pedir uma demonstração',
        facturacion: 'Synentor Facturación: informações ou demonstração',
        pedido: 'Pedido de encomenda',
        centralita: 'Central telefónica com IA para consultórios',
        precios: 'Preços e orçamento',
        consultoria: 'Consultoria de IA e vendas',
        muv: 'MUV',
        web: 'Design de páginas web',
        gestorias: 'Pacote para gabinetes de contabilidade e gestão',
        otro: 'Outros',
      },
      mensaje: 'Mensagem',
      consentimiento: 'Li a {politica} e aceito que utilizem estes dados para me responder.',
      politica: 'política de privacidade',
      obligatorio: 'obrigatório',
      enviar: 'Enviar a mensagem',
      enviando: 'A enviar…',
      contador: '{n} de {max}',
      ok: 'Enviado. Responderemos num dia útil.',
      errores: {
        datos: 'Reveja os campos assinalados: falta algum dado ou não é válido.',
        robot: 'Não conseguimos verificar que não é um robô. Tente novamente.',
        envio: 'Não foi possível enviar neste momento.',
        red: 'Sem ligação.',
      },
      alternativa: 'Escreva-nos diretamente para {correo}.',
      sinJs: 'Se o formulário não funcionar, escreva-nos para {correo}.',
    },
  },
  servicios: {
    titulo: 'ERP-CRM, IA e sites em Andorra, Espanha e Europa · Synentor',
    descripcion:
      'Synentor Suite ERP-CRM módulo a módulo e o que está disponível em Andorra, Espanha e Europa. MUV, consultoria de IA e vendas, energia, migrações e sites.',
    encabezado: 'Software de gestão, IA e sites, sem letras pequenas.',
    entrada:
      'Software próprio e consultoria. Em cada módulo dizemos-lhe se funciona hoje no seu país, se está em desenvolvimento iminente ou se se adapta por medida.',
    columnas: { andorra: 'Andorra', espana: 'Espanha', otros: 'Portugal, França, Itália e Alemanha' },
    suite: {
      titulo: 'Synentor Suite ERP-CRM',
      texto: 'A gestão da empresa num só lugar. Paga por empresa e pelos módulos que utilizar.',
      requiere: 'Requer {modulo}',
      idiomaPrograma:
        'Os ecrãs do programa estão em castelhano e catalão. Outros idiomas, em desenvolvimento iminente e adaptação por medida ao cliente.',
    },
    modulos: {
      base: {
        nombre: 'Synentor Base',
        texto:
          'O motor multiempresa: utilizadores e permissões, cópias de segurança, IA local, entrada única de documentos, dados mestres, ficha da empresa e livro de atos, contabilidade com o plano andorrano, tesouraria e reconciliação bancária, painel de controlo e relatórios.',
      },
      compras: {
        nombre: 'Compras inteligentes',
        texto:
          'As faturas dos fornecedores chegam por correio eletrónico ou numa pasta e leem-se sozinhas: registo do fornecedor se for preciso e rascunho para rever.',
      },
      ventas_crm: {
        nombre: 'Vendas e CRM',
        texto: 'Clientes, projetos, contactos, mapa comercial e registo de faturas emitidas com o IGI.',
      },
      rrhh: {
        nombre: 'Recursos humanos e salários',
        texto:
          'Ficha, contratos, inscrição na CASS, salário e IRPF andorrano, férias, horários, registo de ponto, portal do colaborador e acertos finais.',
      },
      fiscal: { nombre: 'Fiscal', texto: 'IGI, imposto sobre as sociedades, declarações e impressos da DTF. Funciona só com a Base; com Compras e Vendas, o IGI é conferido com as faturas.' },
      juridico: {
        nombre: 'Jurídico e tramitações',
        texto: 'Vigilância do BOPA, tramitações oficiais com os respetivos prazos, processos e assembleias de sócios. O livro de atos societários faz parte da Base.',
      },
      pbc: {
        nombre: 'Prevenção do branqueamento',
        texto: 'O dossiê de cada cliente para as entidades obrigadas: questionários, modelo de risco, decisões e comunicações à UIFAND.',
      },
      productos: { nombre: 'Produtos, fichas de custo e stock', texto: 'Produtos, receitas com o respetivo custo e stock.' },
      costes: {
        nombre: 'Controlo de custos de compra',
        texto: 'Comparador de preços por fornecedor e artigo, controlo da encomenda e avisos de subidas. Com receitas, o custo de cada uma; com o TPV, consumo teórico e margem por peça.',
      },
      tpv: {
        nombre: 'TPV e caixa',
        texto: 'As vendas do TPV HIOPOS e da caixa CashDro, todos os dias na contabilidade. CashDro, numa só empresa por instalação.',
      },
      electrica: {
        nombre: 'C. Eléctrica',
        texto:
          'Para consultores de energia: processos, clientes, pontos de fornecimento e CUPS, faturas com o respetivo PDF, contratos e vencimentos, comparação com o seu catálogo de tarifas, relatório e proposta em PDF, acompanhamento da poupança e portal do cliente. Mercado elétrico espanhol, tarifas até 3 períodos.',
      },
    },
    costes: {
      titulo: 'Controlo de custos de compra',
      texto: 'Cada fatura e cada guia de remessa que chegam a Compras transformam-se em informação para comprar melhor. {precio} por mês, como complemento de Compras.',
      puntos: [
        'Comparador de preços: cada linha é convertida em preço por quilo, litro ou unidade e, por artigo, vê qual o fornecedor mais barato e quanto teria poupado. Cada valor abre a respetiva fatura original.',
        'Cesto de compras: prepara encomendas em rascunho para o fornecedor mais barato.',
        'Histórico dos preços pagos, ofertas de tabelas de preços dos fornecedores e preços suspeitos.',
        'Descontos de cada fornecedor e controlo da encomenda: o que foi encomendado, recebido e faturado, face ao preço prometido.',
        'Avisos no painel de controlo quando um fornecedor aumenta o preço de um artigo em 8% ou mais, quando paga a um fornecedor mais do que a outro pelo mesmo artigo ou quando uma fatura ultrapassa o preço da encomenda.',
      ],
      condicionesTitulo: 'Com receitas e TPV',
      condiciones: [
        'Com receitas (módulo Produtos): o custo atualizado de cada receita com os últimos preços pagos.',
        'Com receitas e o TPV ligado (hoje, HIOPOS): o consumo teórico face ao que foi comprado e a margem por peça.',
      ],
      nota: 'Cada descrição do fornecedor é associada uma única vez ao respetivo artigo. Os avisos aparecem no painel de controlo; não chegam por correio eletrónico.',
      enlace: 'Adicione-o na calculadora',
    },
    gestorias: {
      titulo: 'Pacote Gabinetes de contabilidade e gestão',
      estado: 'Disponível em Andorra; noutros países, por medida',
      texto: 'Para gabinetes que tratam da contabilidade, dos impostos e dos salários das empresas dos seus clientes, tudo numa só instalação.',
      precio: '{precio} por mês',
      puntos: [
        'Inclui Contabilidade, Compras com leitura de faturas, Vendas, Fiscal e Salários.',
        '{empresas} empresas cliente incluídas.',
        'Empresa cliente adicional: {empresa} por mês, até {max} empresas.',
        'Salários: {nomina} por pessoa e por mês.',
        'Cada utilizador do gabinete: {usuario} por mês.',
        'Com mais de {max} empresas, mediante proposta.',
      ],
      ejemplo: 'Exemplo: {empresasEj} empresas, {personasEj} pessoas e {usuariosEj} utilizadores, {totalEj} por mês.',
      condiciones: 'Apenas para gabinetes profissionais que tratam das empresas dos seus clientes. Para Andorra; noutros países, por medida. Sem impostos, pagamento anual.',
      boton: 'Peça uma proposta',
    },
    muv: {
      titulo: 'MUV',
      texto:
        'O cérebro operativo da empresa: mapas de conhecimento, tarefas com responsáveis, datas e dependências, e uma IA privada que funciona no seu escritório.',
      plazos:
        'Calcula prazos processuais e administrativos de Espanha e de Andorra com os respetivos calendários oficiais e converte-os em tarefas do mapa. Se a norma admitir duas leituras, mostra as duas e adota a data que ocorrer primeiro, e avisa se o calendário do ano ainda não tiver sido publicado.',
      familyOffices:
        'Também para family offices: o mapa de cada família num só lugar, com o seu património, as suas sociedades, os seus documentos, as suas decisões e o que vence. Traz cinco modelos de partida: mapa patrimonial, governação familiar e sucessão, operação de investimento, obrigações e vencimentos, e integração de uma nova família. Não avalia carteiras nem se liga a bancos.',
      precio: 'Licença por utilizador por mês, com pagamento anual, desde o primeiro utilizador: do 1.º ao {hasta1}.º, {precio1}; do {desde2}.º ao {hasta2}.º, {precio2}; do {desde3}.º ao {hasta3}.º, {precio3}. Com mais de {max} utilizadores, por medida.',
      equipos: 'Equipamentos recomendados (pagamento único, preço indicativo): Básico, a partir de {basico}: não corre a IA que redige. Completo, a partir de {completo}: tem placa gráfica e corre toda a IA. O preço final vai no orçamento, com o do fornecedor do dia: a memória e as placas gráficas estão a subir.',
      enDesarrollo: 'Ainda não tem aplicação móvel: em desenvolvimento.',
    },
    consultoria: {
      titulo: 'Consultoria de IA e vendas',
      texto:
        'Somos uma consultoria de IA e de vendas. Diagnóstico, formação, assistentes, automatizações e trabalhos de IA por medida, conforme o seu orçamento.',
      categorias: {
        estrategia: 'Estratégia e diagnóstico',
        formacion: 'Formação',
        asistentes: 'Assistentes e atendimento ao cliente',
        automatizacion: 'Automatização de processos',
        documentos: 'Documentos e conhecimento',
        datos: 'Dados, análise e previsão',
        medida: 'Desenvolvimento por medida',
        cumplimiento: 'Conformidade e governação',
        soporte: 'Suporte e manutenção',
      },
      desde: 'a partir de {precio}',
      cuota: 'e a partir de {cuota} por mês',
      nota: 'Preços para uma microempresa, sem impostos (catálogo de {fecha}). Para empresas maiores, conforme a proposta.',
      medida: 'Trabalhos de IA por medida: fazemos-lhe o orçamento.',
    },
    energia: {
      titulo: 'Energia',
      texto: 'Ajudamo-lo a pagar menos pela eletricidade e a saber onde se gasta cada quilowatt.',
      particulares: {
        titulo: 'Estudo de fatura para particulares',
        texto: 'Revemos a sua fatura e a potência contratada por {precio}. Devolvemos-lhe o valor se não encontrarmos uma poupança de, pelo menos, {precio} por ano.',
      },
      empresas: {
        titulo: 'Empresas (Espanha)',
        texto:
          '{precio} por ponto de fornecimento, ou à comissão de êxito: {porcentaje} da poupança comprovada dos primeiros 12 meses. Sem poupança, não cobramos. Tarifas de 6 períodos, hospitais e promotoras: por medida.',
      },
      comisiones: 'Hoje não recebemos nenhuma comissão de nenhuma comercializadora: recomendamos-lhe o que lhe convém a si.',
      monitorizacion: {
        titulo: 'Monitorização com Home Assistant e Grafana',
        texto: 'Medimos o consumo de cada quadro elétrico e vê-o num painel. Os dados ficam num equipamento no seu edifício.',
        vivienda: 'Habitação ou pequeno negócio (1 quadro)',
        pyme: 'PME ou comércio (até 6 quadros)',
        edificio: 'Edifício, hotel ou promotora',
        granConsumidor: 'Hospital ou grande consumidor',
        instalacionDesde: 'Instalação a partir de {precio}',
        instalacionMedida: 'Instalação por medida',
        cuota: '{precio} por mês',
        cuotaDesde: 'a partir de {precio} por mês',
        incluye: 'A instalação inclui os medidores desses pontos. A mensalidade inclui manutenção, cópias, atualizações e um relatório mensal.',
      },
      programa: 'É consultor de energia? Veja a C. Eléctrica, na Suite.',
    },
    migracion: {
      titulo: 'Migração e convivência',
      texto: 'Trazemos os seus dados do programa anterior. Só lhe prometemos o que hoje se importa de verdade.',
      arranque: {
        nombre: 'Arranque',
        texto: 'Fornecedores, colaboradores, produtos e contactos a partir de CSV ou Excel; extratos de qualquer banco (Norma 43, Excel, OFX, QIF, MT940, CAMT.053).',
        precio: '{precio}',
      },
      contabilidad: {
        nombre: 'Contabilidade anterior (Andorra)',
        texto: 'Diário, razões e balancetes, verificados e incorporados; demonstrações do 805-B; livro de faturas emitidas; faturas de fornecedores em PDF.',
        precio: '{precio} o primeiro exercício e {adicional} cada um adicional',
      },
      personal: {
        nombre: 'Pessoal (Andorra)',
        texto: 'Histórico de salários, contribuições da CASS, férias e horas.',
        precio: '{precio} até {personas} pessoas',
      },
      aMedida:
        'O resto (clientes, cobranças e pagamentos pendentes, stock inicial, imobilizado, ligação direta a outros programas): por medida.',
      garantia:
        'Garantia: se a migração contratada não estiver a funcionar em {dias} dias desde que nos dá todos os seus dados, o primeiro mês de quota é grátis.',
      convivencia: {
        titulo: 'Convivência com o seu programa',
        texto:
          'Se quiser continuar com o seu programa durante algum tempo, carregamos todos os meses o que ele exporta: {puesta} de arranque e {cuota} por mês, até {cargas} cargas por mês. Uma ligação direta, por medida.',
      },
    },
    portal: {
      titulo: 'Portal do colaborador',
      texto: 'Recibos de vencimento, documentos, férias, pedidos, registo de ponto, perfil e certificados, a partir de qualquer navegador.',
      dato:
        'Na oficina onde nasceu, no segundo mês quase 8 em cada 10 pessoas que trabalharam o mês inteiro já registavam o ponto no portal. Sem papel e sem nenhum registo de ponto manual.',
      precio:
        'Em separado, sem o resto do programa: {cuota} por mês até {personas} pessoas, {adicional} por cada pessoa adicional e {implantacion} de implementação.',
      incluido: 'Com Recursos humanos, já vem incluído.',
    },
    webs: {
      titulo: 'Páginas web',
      texto: 'Sites rápidos, em vários idiomas, com um formulário que envia a sério e estatísticas sem cookies. Este mesmo site foi feito assim.',
      esencial: { nombre: 'Web Essencial', texto: 'Uma página de apresentação, em 1 ou 2 idiomas.' },
      profesional: { nombre: 'Web Profissional', texto: 'Até 6 páginas, 3 idiomas e posicionamento básico.' },
      premium: {
        nombre: 'Web Premium',
        texto: 'Até 12 páginas, até 7 idiomas, design de marca e uma calculadora ou configurador por medida.',
      },
      desde: 'a partir de {precio}',
      tienda: 'Loja online: por medida, conforme orçamento.',
      extras: 'Página adicional, {pagina}; idioma adicional, {idioma} (a revisão nativa, à parte).',
      mantenimiento: 'Manutenção: {basico} por mês (1 hora de alterações) ou {plus} por mês (3 horas e relatório mensal de visitas).',
    },
    ciberseguridad: {
      etiqueta: 'Disponível em breve',
      titulo: 'Cibersegurança: Synentor Escudo',
      texto: 'A segurança da sua empresa, dentro do mesmo programa com que a gere. Que equipamentos e contas tem, o que falha e o que fazer, explicado em palavras simples.',
      ventajasTitulo: 'O que ganha',
      ventajas: [
        { titulo: 'Nada para instalar nos equipamentos', texto: 'Aproveita o que o Synentor já sabe: contas, autenticação de dois fatores, acessos e cópias de segurança. O resto regista-o num inventário simples.' },
        { titulo: 'Palavras-passe divulgadas', texto: 'Verifique se uma palavra-passe apareceu em fugas conhecidas sem a enviar: a palavra-passe não sai do seu navegador.' },
        { titulo: 'Acessos estranhos', texto: 'Um aviso quando alguém entra no Synentor a partir de uma rede ou de um aparelho novos, ou fora do horário.' },
        { titulo: 'Uma equipa que não cai no engano', texto: 'Simulacros de correios falsos e um curso para quem clicar na ligação. Os resultados são mostrados em conjunto.' },
        { titulo: 'Incidentes com os prazos à vista', texto: 'Guia passo a passo e contagem decrescente dos avisos à autoridade: 24 horas, 72 horas e um mês, segundo a lei andorrana (Llei 22/2022) e a diretiva europeia NIS2.' },
        { titulo: 'Provas para quem as pedir', texto: 'Um PDF com o que cumpre e o que falta, para a sua seguradora ou os seus clientes. O que não se sabe aparece como «sem dados», nunca como bom.' },
      ],
      nota: 'Não substitui o antivírus, e o PDF não é um certificado.',
      boton: 'Avisem-me quando estiver disponível',
      poscuantica: {
        etiqueta: 'Em desenvolvimento',
        titulo: 'Criptografia pós-quântica: protegidos também amanhã.',
        texto: 'Os computadores quânticos poderão quebrar parte da cifra que hoje toda a gente usa. A criptografia pós-quântica usa algoritmos pensados para lhes resistir, e estamos a prepará-la para o módulo de Cibersegurança.',
        puntos: [
          { titulo: 'Porquê agora', texto: 'O que hoje se rouba cifrado pode ser guardado e decifrado daqui a uns anos. Esperar que o problema chegue é chegar tarde.' },
          { titulo: 'Com normas públicas', texto: 'Partimos dos algoritmos que o NIST, o instituto de normas dos Estados Unidos, publicou em 2024 (FIPS 203 e FIPS 204). Nada de cifras inventadas.' },
          { titulo: 'Primeiro, o que tem de durar', texto: 'A prioridade é a informação que deve continuar protegida daqui a muitos anos: contratos, recibos de vencimento e livros contabilísticos.' },
        ],
        nota: 'O Synentor ainda não a inclui. Diremos aqui quando funcionar.',
      },
    },
    centralita: {
      titulo: 'Central telefónica com IA para consultórios',
      etiqueta: 'Brevemente',
      texto:
        'Uma central telefónica que atende as chamadas dos pacientes 24 horas por dia: marcações, cancelamentos e alterações de consulta, lista de espera e lembretes. Diz sempre ao paciente que está a falar com uma IA. Para consultórios médicos e clínicas dentárias de Andorra e Espanha.',
      boton: 'Quero mais informação',
    },
    implantacion: {
      titulo: 'Implementação e suporte',
      texto: 'Instalamos, configuramos, carregamos os dados e formamos a sua equipa: {jornada} por dia de trabalho; a Suite, a partir de {minimo} dias.',
      soporte: 'Suporte por correio eletrónico e telefone, de segunda a sexta-feira, das 9:00 às 18:00 (hora de Andorra), com resposta num dia útil. Com a Suite, {horas} horas de suporte por mês incluídas (não acumulam); cada hora a mais, {hora} sem impostos.',
    },
  },
  facturacion: {
    titulo: 'Programa de faturação para Andorra com IGI · Synentor',
    descripcion:
      'Faturação online para trabalhadores independentes, PME e empresas de Andorra: faturas com IGI, orçamentos, recebimentos, compras, bancos e relatórios.',
    antetitulo: 'Synentor Facturación',
    encabezado: 'Faturar em Andorra, sem complicações.',
    entrada:
      'Um programa de faturação online, feito para o IGI e o NRT: faturas, orçamentos, recebimentos, compras, bancos e relatórios, a partir de qualquer navegador.',
    solicitar: 'Pedir informações ou uma demonstração',
    entrar: 'Entrar',
    entrarNota: 'Se já é cliente, entre em {url}.',
    sinDemo: 'A demonstração somos nós que a fazemos: não há uma demo aberta ao público.',
    paraQuien: {
      titulo: 'Para quem é',
      perfiles: [
        { t: 'Independentes', p: 'Faturas e recebimentos em ordem, e o IGI do trimestre pronto para o seu contabilista, sem folhas de cálculo.' },
        { t: 'PME', p: 'Cada pessoa com o seu utilizador e as suas permissões, compras e despesas, bancos e remessas de débitos diretos.' },
        { t: 'Empresas', p: 'Utilizadores ilimitados, várias séries e modelos, e contabilidade, inventário ou fatura eletrónica quando precisar.' },
      ],
      nota: 'Hoje é para empresas e profissionais de Andorra: IGI, NRT e a DTF. Para Espanha, ainda não.',
    },
    funciones: {
      titulo: 'O que faz',
      grupos: [
        {
          t: 'Vendas',
          p: [
            'Faturas, orçamentos, encomendas e guias de remessa, e a passagem de uns para outros.',
            'Faturas recorrentes que se fazem sozinhas.',
            'Faturas retificativas, recebimentos e vencimentos.',
            'Marcar várias faturas como recebidas de uma vez, na data de vencimento ou na data que escolher.',
            'PDF com o seu logótipo, as suas cores e o seu modelo.',
            'Envio por e-mail a partir da sua própria conta (Microsoft 365, Gmail ou outro servidor de e-mail).',
            'Uma ligação privada para o seu cliente ver e descarregar a fatura.',
          ],
        },
        {
          t: 'Compras',
          p: ['Compras e despesas com os documentos anexos.', 'Ordens de compra aos fornecedores.', 'Salários com a CASS.'],
        },
        {
          t: 'IGI',
          p: [
            'IGI liquidado e suportado de cada trimestre, para preparar o modelo 900.',
            'IGI calculado linha a linha ou sobre o total.',
            'A entrega na DTF é feita por si ou pelo seu contabilista.',
          ],
        },
        {
          t: 'Bancos',
          p: [
            'Contas bancárias e caixa.',
            'Importa o extrato do banco (CSV) e concilia cada movimento com o seu recebimento ou pagamento.',
            'Remessas de débitos diretos num ficheiro SEPA.',
          ],
        },
        {
          t: 'Gestão',
          p: [
            'Um início com os seus números-chave em cartões: cada número abre o seu detalhe e um «i» explica de onde vem.',
            'Gráficos no ecrã Análise: escolhe o tipo e o período, compara anos e exporta-os em PNG, PDF ou Excel.',
            'Contactos e produtos, com etiquetas, campos próprios e tabelas de preços por cliente.',
            'Séries e numeração, com o número seguinte editável.',
            'Mais de 30 relatórios (vendas por cliente, produto ou paróquia, recebimentos, compras e impostos), em CSV ou Excel.',
            'Uma pesquisa em todo o programa.',
          ],
        },
        {
          t: 'Equipa e segurança',
          p: [
            'Utilizadores com permissões e convites por ligação.',
            'Autenticação de dois fatores e entrar com o Google.',
            'Acesso com data de fim para pessoal temporário.',
            'Registo da atividade.',
          ],
        },
      ],
      idiomas: 'Menus em catalão, castelhano, inglês, francês e português.',
      importar: 'Se vem do FacturaDirecta, importamos o seu histórico.',
    },
    capturas: {
      titulo: 'Assim se vê',
      nota: 'Capturas da demonstração, com uma empresa e dados inventados.',
      lista: [
        { alt: 'Ecrã inicial com cartões de receitas, despesas e lucro, números-chave e gráficos', pie: 'Início: os seus números-chave em cartões; cada um abre o seu detalhe.' },
        { alt: 'Lista de faturas com uma fatura ditada em preparação', pie: 'Faturas, com uma fatura ditada (módulo Faturar por voz).' },
        { alt: 'Comparação das receitas de três anos, mês a mês, num gráfico de linhas', pie: 'Comparação entre anos (módulo Relatórios avançados).' },
        { alt: 'Lista de clientes em risco ou perdidos, com o motivo provável e o acompanhamento', pie: 'Clientes em risco ou perdidos segundo o seu ritmo de compra (módulo Recuperar clientes).' },
        { alt: 'Editor de uma campanha com uma oferta com código e os botões para redigir com IA e traduzir', pie: 'Uma campanha com oferta, redigida com IA e traduzida (módulo Campanhas).' },
        { alt: 'Resumo do IGI liquidado e suportado de um trimestre', pie: 'O IGI do trimestre, para preparar o modelo 900.' },
        { alt: 'Assistente de IA local a responder sobre os melhores clientes', pie: 'O assistente de IA privada responde sobre os seus números (módulos de IA).' },
        { alt: 'Remessa de débitos diretos pronta para gerar o ficheiro SEPA', pie: 'Remessas: os débitos diretos, num ficheiro SEPA.' },
      ],
    },
    datos: {
      titulo: 'Os seus dados, no servidor da Synentor',
      puntos: [
        'O programa funciona no servidor próprio da Synentor, nos Pirenéus, dentro da União Europeia.',
        'Cada empresa vê apenas os seus dados, e nós não entramos neles sem a sua autorização.',
        'Cópias de segurança cifradas, ligação cifrada e autenticação de dois fatores.',
      ],
      mas: 'Mais detalhes na {privacidad}.',
      privacidad: 'política de privacidade',
    },
    tarifa: {
      titulo: 'Tarifa',
      entrada: 'Preço por empresa e por mês, sem IGI. Pagamento mensal ou anual.',
      planes: {
        autonomo: { nombre: 'Independente', usuarios: '1 utilizador' },
        pyme: { nombre: 'PME', usuarios: '3 utilizadores' },
        empresa: { nombre: 'Empresa', usuarios: 'Utilizadores ilimitados' },
      },
      recomendado: 'Recomendado',
      alMes: '{precio} por mês',
      alAnio: 'ou {precio} por ano com pagamento anual',
      usuarioAdicional: 'Utilizador adicional nos planos Independente e PME: {precio} por mês.',
      incluyeTitulo: 'Todos os planos incluem',
      incluye: [
        'Todas as funções de faturação desta página.',
        'O alojamento no servidor da Synentor e as cópias de segurança.',
        'As atualizações e o suporte.',
      ],
      packs: {
        titulo: 'Packs de módulos',
        gestion: { nombre: 'Pack Gestão', texto: 'Todos os módulos de gestão.' },
        ia: { nombre: 'Pack IA privada', texto: 'Todos os módulos de IA privada.' },
        todo: { nombre: 'Tudo incluído', texto: 'Todos os módulos, também Campanhas de marketing, Vendas online, Projetos e horas e TPV de balcão.' },
        porSeparado: 'Em separado: {precio} por mês.',
        nota: 'Os packs somam-se ao plano. Os módulos em preparação entram no seu pack quando estiverem prontos, sem custo adicional.',
      },
      modulos: {
        titulo: 'Módulos',
        grupos: { gestion: 'Gestão', ia: 'IA privada', todo: 'Vendas, projetos e marketing' },
        modulo: 'Módulo',
        precio: 'Preço',
        preparacion: 'Em preparação',
        requiereVoz: 'Requer o módulo Voz.',
        lista: {
          inventario: { nombre: 'Inventário', texto: 'Existências por armazém, entradas e saídas com as compras e as vendas, transferências e valorização.' },
          contabilidad: { nombre: 'Contabilidade', texto: 'Lançamentos automáticos de faturas, compras, recebimentos e salários, plano de contas editável e livros.' },
          corregir: { nombre: 'Corrigir faturas', texto: 'Corrige uma fatura já emitida e o programa faz a retificativa pela diferença, com o histórico.' },
          recobro: { nombre: 'Cobrança automática', texto: 'Lembretes por e-mail das faturas vencidas.' },
          anomalias: { nombre: 'Detetor de anomalias', texto: 'Avisa de compras repetidas, valores fora do normal, falhas na numeração ou um IGI diferente do habitual.' },
          facturaElectronica: { nombre: 'Fatura eletrónica', texto: 'PDF assinado para o portal de faturas do Govern e formato UBL para a rede Peppol. {incluidas} faturas por mês incluídas; {precio} por cada uma a mais.' },
          informesAvanzados: { nombre: 'Relatórios avançados', texto: 'Comparação de até 4 anos, classificação ABC, clientes em risco, coortes, sazonalidade e painel de indicadores em PDF.' },
          recuperarClientes: { nombre: 'Recuperar clientes', texto: 'Deteta os clientes em risco ou perdidos segundo o ritmo de compra de cada um, com um motivo provável tirado dos seus dados, o acompanhamento, um e-mail que revê antes de enviar e os euros recuperados.' },
          archivoDocumentos: { nombre: 'Arquivo de documentos', texto: 'Guarde na ficha de cada cliente orçamentos, contratos e outros documentos em PDF ou imagem sem limite de espaço. Sem o módulo, 100 MB por empresa.' },
          asistente: { nombre: 'Assistente do programa', texto: 'Explica-lhe como fazer cada coisa no programa.' },
          agenteDatos: { nombre: 'Agente de dados', texto: 'Responde a perguntas sobre os seus números, só lendo: nunca altera nada.' },
          agenteNormativo: { nombre: 'Agente normativo de Andorra', texto: 'Lê o BOPA todos os dias e avisa do que afeta a sua faturação; uma alteração só se aplica se a aprovar.' },
          coordinador: { nombre: 'Coordenador de agentes', texto: 'Passa cada pergunta ao agente certo.' },
          voz: { nombre: 'Voz', texto: 'Fala com o programa e ouve as suas respostas.' },
          facturarPorVoz: { nombre: 'Faturar por voz', texto: 'Dita a fatura e o programa prepara um rascunho para rever.' },
          escaner: { nombre: 'Digitalizador de compras', texto: 'Lê as faturas dos fornecedores e os talões e propõe a compra, com as suas verificações.' },
          resumenDiario: { nombre: 'Resumo diário por voz', texto: 'Todos os dias, um resumo falado de recebimentos, pagamentos e avisos.' },
          analisisClientes: { nombre: 'Análise IA de clientes', texto: 'O programa calcula os números de cada cliente (evolução, o que compra, como paga e o seu risco) e a IA privada interpreta-os.' },
          campanas: { nombre: 'Campanhas de marketing', texto: 'E-mails aos seus clientes a partir da sua própria conta, com a anulação da subscrição e os consentimentos. Ofertas com código e reserva, calendário anual de Andorra e textos redigidos com IA e traduzidos para 5 idiomas. Sem limite da Synentor: são enviados em lotes de acordo com os limites do seu fornecedor de e-mail.' },
          ventasEnLinea: { nombre: 'Vendas online', texto: 'Os seus clientes pagam com cartão a partir da ligação de cada fatura, com o TPA virtual do seu banco (Redsys), e o recebimento fica registado automaticamente. As encomendas pagas da sua loja Shopify chegam como rascunhos de venda. As comissões do banco são à parte.' },
          proyectos: { nombre: 'Projetos e horas', texto: 'Projetos com cliente e orçamento de horas. Cada pessoa regista as suas horas, à mão ou com o cronómetro; as pendentes passam a fatura num clique e cada projeto mostra o faturado, os gastos e a margem. Preço fixo com todos os utilizadores.' },
          tpv: { nombre: 'TPV de balcão', texto: 'Venda ao balcão a partir do navegador, com leitor de códigos de barras: dinheiro, cartão (no terminal do seu banco) ou misto, talão e fecho de caixa com a diferença. Cada venda é uma fatura simplificada. Inclui uma caixa; cada caixa a mais, {cajaExtra} por mês.' },
        },
        notaIa:
          'A IA privada funciona em equipamentos da Synentor, não em serviços de IA na nuvem. Se em algum momento não estiver disponível, o programa continua a funcionar sem ela e avisa-o.',
      },
      condiciones: {
        titulo: 'Condições',
        puntos: [
          'Pagamento mensal: o preço da tarifa, todos os meses. Pagamento anual: {meses} mensalidades adiantadas ({gratis} meses grátis).',
          'Permanência mínima: {permanenciaMensual} meses com pagamento mensal e {permanenciaAnual} meses com pagamento anual.',
          'Renovação automática. Para cancelar, aviso {preavisoMensual} dias antes do fim do mês (pagamento mensal) ou {preavisoAnual} dias antes do vencimento (pagamento anual).',
          'Subir de plano ou acrescentar módulos, quando quiser; descer ou retirar, na renovação seguinte.',
          'Uma vez por ano, o preço é atualizado com o IPC de Andorra, no máximo {tope}, e avisamos {aviso} dias antes.',
          'No fim, pode descarregar os seus dados. Para conservar as faturas, modo arquivo só de consulta: {archivo} por mês.',
          'Pausa sazonal (pagamento mensal): de 1 a 6 meses por ano, só de consulta e com a numeração intacta, por {pausa} por mês.',
          'Período de teste de 30 dias: ativamo-lo nós se nos pedir.',
          'Só para empresas e profissionais.',
        ],
      },
      servicios: {
        titulo: 'Serviços',
        puesta: 'Arranque (opcional): {precio}, pagamento único.',
        desarrollo: 'Desenvolvimento à medida: {precio} por hora.',
      },
      nota: 'Preços sem IGI ({igi}). O que vale é o contrato que assinarmos consigo.',
    },
    cierre: {
      titulo: 'Vemos juntos?',
      texto: 'Conte-nos como fatura hoje e mostramos-lhe o programa com dados de teste.',
    },
  },
  precios: {
    titulo: 'Preços do ERP-CRM e do MUV em Andorra, Espanha e Europa',
    descripcion: 'Escolha o país, os módulos e as pessoas e calcule na hora o preço da Synentor Suite ERP-CRM e do MUV. Sem impostos e, em Andorra, também com o IGI.',
    encabezado: 'Calcule o preço do seu software de gestão.',
    entrada: 'Escolha o país, os módulos e as pessoas. O total aparece na hora, sem impostos; em Andorra, também com o IGI.',
    configurador: {
      pais: 'País',
      paises: { AD: 'Andorra', ES: 'Espanha', PT: 'Portugal', FR: 'França', IT: 'Itália', DE: 'Alemanha', BE: 'Bélgica', LU: 'Luxemburgo', CH: 'Suíça', UE: 'Outro país da UE', OTRO: 'Fora da UE e da Suíça' },
      modalidad: 'Onde o quer',
      modalidadA: 'Instalado na sua empresa',
      modalidadB: 'Alojado pela Synentor em Andorra (+{precio} por mês)',
      pago: 'Pagamento',
      anual: 'Anual',
      mensual: 'Mensal (+{porcentaje})',
      suite: 'Synentor Suite ERP-CRM',
      paquete: 'Pacote Synentor Completo',
      paqueteTexto: 'Base, Compras, Vendas e CRM, Fiscal e MUV: {precio} por mês mais {usuario} por utilizador, com um mínimo de {usuarios}.',
      paqueteTitulo: 'Pacote',
      sinPaquete: 'Sem pacote: módulos à escolha',
      paqueteGestion: 'Pacote Gestão',
      paqueteGestionTexto: 'Base, Compras, Vendas e CRM e Fiscal, sem MUV: {precio} por mês mais {usuario} por utilizador, com um mínimo de {usuarios}.',
      paqueteMicro: 'Pacote Micro',
      paqueteMicroTexto: 'Base e Fiscal, para trabalhadores independentes e microempresas: {precio} por mês mais {usuario} por utilizador.',
      paqueteObrador: 'Pacote Obrador',
      paqueteObradorTexto: 'Base, Compras, Produtos, TPV e Recursos humanos: {precio} por mês mais {usuario} por utilizador, com um mínimo de {usuarios}; com o controlo de custos, {conCostes}.',
      conObrador: 'Com o pacote Obrador',
      usuarios: 'Utilizadores do programa',
      usuariosMinimo: 'Mínimo {n} utilizadores com este pacote.',
      empresa: 'Empresa {n}',
      principal: 'Empresa principal',
      personas: 'Pessoas no quadro',
      tiendas: 'Lojas com POS',
      anadirEmpresa: 'Adicionar uma empresa',
      quitarEmpresa: 'Remover esta empresa',
      menos: 'Menos',
      mas: 'Mais',
      verResumen: 'Ver o orçamento',
      alMes: 'por mês',
      muvUsuarios: 'Utilizadores do MUV',
      anadidoPor: 'Adicionado: é exigido por outro módulo',
      incluidoPaquete: 'Incluído no pacote',
      estados: { disponible: 'Disponível', inminente: 'Em desenvolvimento iminente', a_medida: 'Por medida' },
      lineas: {
        base: 'Synentor Base',
        paquete: 'Pacote Synentor Completo',
        'empresa-adicional': 'Empresa adicional',
        personas: 'Pessoas no quadro (Recursos humanos)',
        'usuarios-adicionales': 'Utilizadores',
        'paquete-usuarios': 'Utilizadores do pacote (ERP-CRM e MUV)',
        'paquete-gestion': 'Pacote Gestão',
        'paquete-micro': 'Pacote Micro',
        'paquete-obrador': 'Pacote Obrador',
        'paquete-obrador-costes': 'Pacote Obrador com controlo de custos',
        'tpv-tiendas': 'Lojas adicionais do POS',
        'modalidad-b': 'Alojamento pela Synentor',
        'muv-usuarios': 'MUV',
        'recargo-mensual': 'Pagamento mensal',
        'ajuste-pais': 'Ajuste por país',
      },
      resumen: 'O seu orçamento',
      cuota: 'Mensalidade',
      sinImpuestos: 'sem impostos',
      igi: 'IGI ({porcentaje})',
      total: 'Total por mês',
      implantacion: 'Implementação, a partir de {precio} (pagamento único)',
      avisos: {
        'impuestos-no-incluidos': 'Impostos não incluídos (IVA, TVA ou MwSt., conforme o país).',
        'cashdro-una-empresa': 'O CashDro funciona numa só empresa por instalação.',
        'volumen-empresas': 'Com mais de {max} empresas, tarifa por volume: fazemos-lhe a proposta.',
        'modalidad-b-inminente': 'O alojamento pela Synentor está em desenvolvimento iminente.',
        'muv-a-medida': 'Com mais de {max} utilizadores do MUV, por medida.',
        'requiere-adaptacion': 'Algum módulo não está disponível hoje no seu país: em desenvolvimento iminente ou por medida.',
        'pais-propuesta': 'Fora da UE e da Suíça, fazemos-lhe a proposta com o contrato e o imposto do seu país.',
      },
      botonDemo: 'Peça uma demonstração',
      botonPropuesta: 'Peça a sua proposta',
      botonPedido: 'Enviar a minha seleção',
      pedidoNota: 'Sem pagamento no site: respondemos com a proposta e o contrato por escrito.',
      reiniciar: 'Recomeçar',
      pedidoAsunto: 'Pedido de encomenda a partir da calculadora',
      sinJs: 'A calculadora precisa de JavaScript. Veja as tabelas abaixo ou escreva-nos.',
    },
    pago: {
      titulo: 'Pague com cartão',
      boton: 'Pague com cartão: {importe}',
      primeroAnual: 'Agora paga a quota anual: {importe}.',
      primeroMensual: 'Agora paga a quota do primeiro mês: {importe}.',
      conIgi: 'Com o IGI andorrano incluído.',
      sinImpuesto: 'Sem imposto: apenas empresas com número de IVA (autoliquidação).',
      implantacion: 'A implementação não se paga aqui: vai com o orçamento.',
      noPagable: 'Esta seleção precisa de uma proposta: não pode ser paga no site.',
      datos: 'Dados da empresa que paga',
      empresa: 'Denominação social',
      nrt: 'NRT da empresa',
      nifIva: 'Número de IVA intracomunitário, com o prefixo do país (por exemplo, PT)',
      correo: 'E-mail para a fatura',
      cuotas: 'As quotas seguintes',
      cuotaTarjeta: 'Com o mesmo cartão, em cada vencimento',
      cuotaSepa: 'Débito direto SEPA (enviamos-lhe o mandato)',
      cuotaTransferencia: 'Transferência bancária',
      condiciones: 'Li as condições desta página e o aviso legal.',
      seguro: 'Escreve o cartão na página segura do banco (Redsys): a Synentor nunca o vê.',
      ir: 'Ir para a página do banco',
      cancelar: 'Cancelar',
      preparando: 'A preparar o pagamento…',
      eDatos: 'Reveja os dados: denominação social, número fiscal, e-mail e condições.',
      ePropuesta: 'Esta seleção não pode ser paga no site: peça a proposta.',
      eApagado: 'O pagamento com cartão não está disponível neste momento. Escreva-nos.',
      eLimite: 'Demasiadas tentativas seguidas. Tente de novo dentro de um minuto.',
      eRed: 'Não foi possível ligar. Não foi cobrado nada; tente de novo.',
      encargoTitulo: 'Pague uma encomenda',
      encargoTexto: 'Se lhe enviámos um orçamento com uma referência, pode pagá-lo aqui com cartão.',
      referencia: 'Referência do orçamento',
      importe: 'Montante em euros, impostos incluídos',
      nifEncargo: 'NRT ou número de IVA da empresa',
      ok: 'O banco aceitou o pagamento. Enviaremos a fatura por e-mail.',
      ko: 'O pagamento não foi feito e não foi cobrado nada. Pode tentar de novo ou escrever-nos.',
    },
    tablas: {
      titulo: 'Todas as tarifas',
      suite: 'Synentor Suite ERP-CRM',
      concepto: 'Conceito',
      precio: 'Preço',
      alMes: '{precio} por mês',
      porPersona: '+ por pessoa no quadro: {p1} as primeiras {h1}, {p2} até {h2} e {p3} a partir daí, somando as pessoas de todas as empresas da instalação',
      porTienda: '+ {precio} por loja a partir da segunda',
      usuarioAdicional: 'Por utilizador, desde o primeiro',
      empresaAdicional: 'Empresa adicional',
      empresaAdicionalPrecio: '{precio} por mês + os seus módulos a {porcentaje}',
      paquete: 'Pacote Synentor Completo',
      paqueteUsuario: 'Utilizador adicional do pacote: {precio} por mês',
      paqueteGestion: 'Pacote Gestão',
      paqueteMicro: 'Pacote Micro',
      sinIgi: 'Sem IGI',
      conIgi: 'Com o IGI de Andorra ({porcentaje})',
      paqueteObrador: 'Pacote Obrador',
      gestorias: 'Pacote Gabinetes de contabilidade e gestão',
      gestoriasPrecio: '{precio} por mês com {empresas} empresas, mais {usuario} por utilizador; {empresa} por cada empresa a mais (até {max}) e {nomina} por recibo de vencimento',
      muv: 'MUV',
      consultoria: 'Consultoria de IA e vendas',
      servicios: 'Energia, migrações, portal e webs',
      verServicios: 'Todos os detalhes, em Serviços',
      implantacion: 'Implementação: {precio} por dia de trabalho',
      equipoIa: 'Equipamento de IA privada (pagamento único)',
      equipoIaPrecio: 'A partir de {precio}, indicativo: o preço final vai no orçamento, com o do fornecedor do dia',
      desde: 'A partir de {precio}',
      iaPrivada: 'IA privada: manutenção do equipamento e dos modelos',
      iaPrivadaPrecio: '{precio} por mês por instalação, com um equipamento de IA',
      vigilancia: 'Vigilância permanente da instalação (em desenvolvimento iminente)',
      vigilanciaPrecio: '{precio} por mês por instalação: aviso do que é grave em {aviso} h útil, resposta em {respuesta} h úteis e relatório mensal, sem dados de negócio',
    },
    condiciones: {
      titulo: 'Condições',
      puntos: [
        'Pagamento anual: compromisso de 12 meses, renovado automaticamente todos os anos; para cancelar, aviso 60 dias antes da renovação. Pagamento mensal (+{recargo}): sem fidelização, cancelamento com 30 dias de aviso.',
        'Em cada renovação anual, a mensalidade é atualizada com o IPC de Andorra dos 12 meses anteriores, até um máximo de {ipc}.',
        'Suporte e atualizações incluídos.',
        'No final, entregamos-lhe o arquivo com os dados da sua empresa.',
        'Preços em euros, sem impostos. Em Andorra, IGI de {igi}.',
        'Pagamento mensal: mais {recargo}.',
      ],
    },
    comparacion: {
      titulo: 'Como nos comparamos',
      texto:
        'Um programa de salários na nuvem cobra entre {nominaMin} e {nominaMax} por pessoa por mês, mais uma mensalidade fixa. Um ERP internacional, cerca de {erp} por utilizador por mês. Com a Synentor paga uma mensalidade por empresa e {usuario} por utilizador.',
      fuente: 'Fontes: páginas oficiais de preços dos fabricantes, consultadas em {fecha}.',
      grafico: {
        titulo: 'Exemplo: empresa de {personas} pessoas e {usuarios} utilizadores, por mês',
        synentor: 'Synentor: Base, Compras, RH, Fiscal, Produtos e TPV',
        separado: 'Programa de salários na nuvem + ERP internacional, em separado',
        rango: 'de {min} a {max}',
        nota: 'Sem impostos. Em separado, nenhum dos dois inclui os salários nem a CASS andorranos.',
      },
    },
    faq: {
      titulo: 'Perguntas frequentes',
      preguntas: [
        {
          p: 'Em que idiomas está o programa?',
          r: 'Em castelhano e catalão. Outros idiomas, em desenvolvimento iminente e adaptação por medida ao cliente.',
        },
        {
          p: 'Onde se instala?',
          r: 'Na sua empresa, num servidor ou num NAS: disponível hoje. Alojado pela Synentor em Andorra: em desenvolvimento iminente.',
        },
        {
          p: 'Os dados saem para a nuvem?',
          r: 'As faturas dos fornecedores e os documentos das pessoas são lidos por uma IA que funciona num equipamento da sua empresa. Se alguma função utilizar um serviço externo, dizemos-lho na proposta.',
        },
        { p: 'Funciona em Espanha?', r: 'Sim. Há módulos disponíveis hoje e outros em desenvolvimento iminente: a calculadora diz-lhe módulo a módulo.' },
        { p: 'Há fidelização?', r: 'Pagamento anual: compromisso de 12 meses, renovado automaticamente todos os anos; para cancelar, aviso 60 dias antes da renovação. Pagamento mensal (+20 %): sem fidelização, cancelamento com 30 dias de aviso.' },
        { p: 'Quem utiliza a Synentor?', r: 'Nasceu a gerir todos os dias uma oficina com lojas de Andorra. E é o programa com que a Synentor trabalha.' },
      ],
    },
  },
  legal: {
    actualizado: 'Última atualização: {fecha}',
    enlaces: {
      privacidad: 'política de privacidade',
      cookies: 'política de cookies',
    },
    aviso: {
      titulo: 'Aviso legal · Synentor',
      encabezado: 'Aviso legal',
      secciones: [
        {
          t: 'Quem é o titular',
          p: [
            'Este site, {web}, pertence à {razon}, sociedade andorrana com sede em {direccion}. NRT (número fiscal andorrano): {nrt}.',
            'Para qualquer questão, escreva-nos para {correo} ou ligue-nos para o {telefono}.',
          ],
        },
        {
          t: 'Para que serve este site',
          p: [
            'Informa sobre os nossos serviços de consultoria de inteligência artificial e de vendas e sobre os nossos programas. O acesso é gratuito e não é necessário registar-se.',
            'O que o site diz, incluindo os preços e a calculadora, é informação indicativa e não uma oferta vinculativa. Os preços são apresentados sem impostos. Só nos obriga o que disser a proposta que lhe enviarmos e o contrato que assinarmos consigo por escrito.',
            'Enviar o formulário ou uma seleção da calculadora não cria nenhum contrato. Podemos alterar os serviços, os preços e os conteúdos do site a qualquer momento.',
          ],
        },
        {
          t: 'Synentor Facturación',
          p: [
            'O Synentor Facturación é um programa de faturação online da {razon}, a que se acede em {facturacion}. Só é contratado por empresas e profissionais.',
            'A sua utilização rege-se pelas condições gerais e pelo contrato aceites no registo, que prevalecem sobre este aviso legal em tudo o que regularem.',
            'Funciona no servidor próprio da Synentor, nos Pirenéus, em Espanha (União Europeia). Como tratamos os dados das contas, também quando se entra com o Google, é explicado na {privacidad}.',
            'As capturas do programa que se veem neste site são de uma demonstração, com dados inventados.',
          ],
        },
        {
          t: 'Como o pode utilizar',
          p: [
            'Quem utiliza o site é responsável pela forma como o utiliza. Não é permitido:',
          ],
          lista: [
            'utilizá-lo contra a lei ou contra os direitos de outras pessoas;',
            'tentar entrar nos seus servidores, alterar a sua configuração ou contornar as suas medidas de segurança;',
            'enviar pelo formulário conteúdos ilegais ou ofensivos, publicidade que não pedimos ou dados de outras pessoas sem a autorização delas;',
            'apresentá-lo dentro de outro site ou copiá-lo de forma automática.',
          ],
          despues: [
            'Se alguém não cumprir estas condições, podemos impedir-lhe o acesso e exigir-lhe os danos que cause.',
          ],
        },
        {
          t: 'Responsabilidade',
          p: [
            'A informação do site é geral: não constitui aconselhamento profissional nem substitui o estudo do seu caso. Cuidamos para que esteja correta, mas pode conter erros ou dados desatualizados, que corrigimos assim que os detetamos.',
            'Não garantimos que o site esteja sempre disponível nem livre de erros, vírus ou outros elementos nocivos, embora tomemos medidas razoáveis para o evitar. Na medida em que a lei o permita, não respondemos pelos danos decorrentes do acesso ao site, da sua utilização ou da impossibilidade de o utilizar, nem pelas decisões tomadas com base no seu conteúdo.',
            'Nada neste aviso limita a responsabilidade que a lei não permite excluir. Perante um cliente, a nossa responsabilidade é a que consta do seu contrato.',
          ],
        },
        {
          t: 'Ligações para outros sites',
          p: [
            'O site tem ligações para páginas de outras empresas e organismos. Não as controlamos nem respondemos pelo seu conteúdo, e o facto de termos essas ligações não significa que tenhamos qualquer relação com elas. Consulte as condições próprias de cada uma.',
          ],
        },
        {
          t: 'Propriedade intelectual e industrial',
          p: [
            'A marca e o logótipo da Synentor, os textos, o design, as imagens e o código deste site pertencem à {razon} ou a quem nos deu autorização para os utilizar. Pode vê-los e guardar uma cópia para uso pessoal. Para qualquer outro uso (copiá-los, publicá-los, modificá-los ou utilizá-los para fins comerciais), precisa da nossa autorização por escrito.',
            'Utilizar o site não lhe dá nenhuma licença sobre ele, sobre a nossa marca nem sobre os nossos programas.',
          ],
        },
        {
          t: 'Dados pessoais e cookies',
          p: [
            'A forma como tratamos os dados que nos fornece é explicada na {privacidad}, e os cookies que utilizamos, na {cookies}.',
          ],
        },
        {
          t: 'Línguas',
          p: [
            'O site está em catalão, espanhol, inglês, francês, português, italiano e alemão. Se uma tradução não disser o mesmo que o texto em catalão, prevalece o catalão.',
          ],
        },
        {
          t: 'Lei aplicável e tribunais',
          p: [
            'Este aviso legal, a utilização do site e qualquer divergência que possa surgir regem-se pelas leis do Principado de Andorra e serão dirimidos nos tribunais do Principado de Andorra, com renúncia a qualquer outro foro.',
            'Se utilizar o site como consumidor e uma norma imperativa lhe reconhecer o direito de recorrer aos tribunais do seu domicílio, esse direito é respeitado.',
          ],
        },
        {
          t: 'Se uma cláusula não for válida',
          p: [
            'Se um tribunal declarar nula ou inaplicável uma parte deste aviso legal, o restante mantém-se em vigor. O facto de não exercermos um direito num dado momento não significa que renunciemos a ele.',
          ],
        },
        {
          t: 'Alterações',
          p: [
            'Podemos alterar este aviso legal a qualquer momento. Vale o que estiver publicado quando utiliza o site; a data no topo indica quando foi alterado pela última vez.',
          ],
        },
      ],
    },
    privacidad: {
      titulo: 'Política de privacidade · Synentor',
      encabezado: 'Política de privacidade',
      secciones: [
        {
          t: 'Quem trata os seus dados',
          p: [
            'O responsável é a {razon}, sociedade andorrana com sede em {direccion}. NRT (número fiscal andorrano): {nrt}. Correio eletrónico: {correo}. Telefone: {telefono}.',
            'Não designámos encarregado da proteção de dados: para qualquer questão sobre os seus dados, escreva-nos para {correo}.',
          ],
        },
        {
          t: 'Que dados tratamos, para quê e durante quanto tempo',
          p: [
            'Apenas os necessários para cada finalidade:',
          ],
          lista: [
            'Formulário de contacto. Dados: nome, correio eletrónico, assunto e mensagem e, se os indicar, a empresa e o telefone. Para quê: responder-lhe e, se o pedir, preparar-lhe uma proposta. Fundamento: o seu consentimento, que dá ao assinalar a caixa, e, se pedir uma proposta, as diligências pré-contratuais. Prazo: a mensagem chega-nos por correio eletrónico e o site não a guarda; conservamo-la durante {plazoContacto} a contar do último contacto se não chegar a ser cliente e, se o for, enquanto durar a relação e durante os prazos exigidos por lei.',
            'Verificação antirrobôs do formulário (Cloudflare Turnstile). Dados: o endereço IP e dados técnicos do navegador. Para quê: verificar que o formulário é enviado por uma pessoa. Fundamento: o nosso interesse legítimo em proteger o site contra abusos. Nós não os guardamos.',
            'Prova da sua decisão sobre os cookies. Dados: um identificador aleatório que não o identifica, a versão da política, o que decidiu e a data; nunca o IP. Para quê: poder demonstrar o seu consentimento. Fundamento: a obrigação de o poder demonstrar. Prazo: 12 meses.',
            'Registos técnicos do alojamento (Cloudflare). Dados: o endereço IP, a data e a hora, a página pedida e os erros. Para quê: a segurança e o bom funcionamento do site. Fundamento: o nosso interesse legítimo. Prazo: até {plazoRegistros}.',
            'Estatísticas de visitas (Cloudflare Web Analytics) e uma contagem própria de ações: quantas vezes se pede uma demonstração, se usa a calculadora, se envia uma seleção ou o formulário, e de que campanha se chega. Sem cookies e sem dados que o identifiquem: apenas números agregados, como as páginas vistas, o país ou o tipo de navegador. A contagem própria não guarda o IP nem o navegador.',
            'Cookies de outras empresas, só se os aceitar: está explicado na {cookies}.',
            // Solo con la agenda encendida (src/datos/agenda.ts): la política dice lo que la web hace.
            ...(AGENDA.activa ? ['Marcação de uma demonstração. Dados: nome, e-mail, a empresa se a indicar e a hora escolhida. Para quê: registar a marcação no nosso calendário do Microsoft 365, enviar-lhe o convite com a ligação da videochamada do Teams e avisar-nos por e-mail. Fundamento: o seu consentimento, que dá ao assinalar a caixa. Prazo: o mesmo que o formulário. A página só mostra as horas livres, nunca as marcações de outras pessoas, e passa pela mesma verificação antirrobôs.'] : []),
            'Se nos escrever por correio eletrónico ou nos telefonar: os seus dados de contacto e o que nos contar, para lhe responder, com o mesmo fundamento e o mesmo prazo que o formulário.',
          ],
        },
        {
          t: 'Synentor Facturación (o programa)',
          p: [
            'Se usar o Synentor Facturación ({facturacion}), tratamos também os dados da sua conta: nome, e-mail, empresa e permissões; a palavra-passe, sempre cifrada; a configuração da autenticação de dois fatores, e o registo de acessos e de atividade. Para quê: dar-lhe acesso, proteger a conta e prestar o serviço contratado. Base: o contrato. Prazo: enquanto durar o contrato e, depois, os prazos que a lei exigir.',
            'Entrar com o Google. Se o escolher, o Google confirma-nos o seu e-mail e nada mais: não recebemos a sua palavra-passe do Google, nem os seus contactos, nem os seus ficheiros. O Google é uma empresa dos Estados Unidos e trata esse início de sessão segundo a sua própria política de privacidade.',
            'Os dados que a sua empresa introduz no programa (clientes, fornecedores, faturas, salários…) são da sua empresa. Tratamo-los apenas por sua conta e segundo o contrato, como subcontratantes: não os usamos para mais nada, não os cedemos e só entramos neles com a sua autorização.',
            'Onde estão. No servidor próprio da Synentor, nos Pirenéus, em Espanha (União Europeia), com cópias de segurança cifradas; segundo a LQPD, a União Europeia oferece um nível de proteção adequado. A ligação chega cifrada através da Cloudflare, que protege e encaminha o tráfego até ao nosso servidor. Os e-mails do programa (avisos, convites e palavras-passe) saem do nosso e-mail do Microsoft 365; as faturas que a sua empresa envia saem da conta de e-mail que ela configurar.',
            'A IA do programa, se contratar os seus módulos, funciona em equipamentos da Synentor: para ler documentos não usamos nenhum serviço de IA na nuvem.',
            'O programa usa um cookie técnico para manter a sessão (e outro, temporário, enquanto entra com o Google ou liga o seu e-mail) e guarda no seu navegador o idioma, o tema e se o menu está recolhido. Não usa cookies de publicidade nem de estatísticas.',
          ],
        },
        {
          t: 'Quem mais vê os seus dados',
          p: [
            'Não vendemos nem cedemos os seus dados. Só os tratam os fornecedores que, por nossa conta, fazem funcionar o site e o correio eletrónico, e as administrações públicas quando a lei o exige:',
          ],
          tabla: 'proveedores',
        },
        {
          t: 'Dados fora de Andorra',
          p: [
            'Alguns destes fornecedores são dos Estados Unidos ou tratam lá dados. Escolhemos fornecedores aderentes ao Quadro de Privacidade de Dados UE-EUA ou que se comprometem por contrato através de cláusulas contratuais-tipo. Ainda assim, os Estados Unidos não oferecem o mesmo nível de proteção que Andorra ou a União Europeia, e as suas autoridades poderão pedir acesso a esses dados.',
          ],
        },
        {
          t: 'Os seus direitos',
          p: [
            'Pode pedir-nos acesso aos seus dados, retificá-los, apagá-los, limitar o seu tratamento, levá-los consigo (portabilidade) ou opor-se a que os tratemos. E pode retirar o seu consentimento quando quiser, sem que isso afete o que foi feito antes.',
            'Escreva-nos para {correo}. Se não pudermos confirmar que é o próprio, pedir-lhe-emos um documento que o identifique, que só usaremos para isso e apagaremos depois. Responder-lhe-emos no prazo fixado pela lei.',
            'Se considerar que não atendemos bem os seus direitos, pode apresentar reclamação junto da Agència Andorrana de Protecció de Dades (Agência Andorrana de Proteção de Dados, APDA), em {apda}.',
          ],
        },
        {
          t: 'Segurança',
          p: [
            'Aplicamos medidas técnicas e organizativas adequadas ao risco: ligação cifrada, acesso apenas de quem precisa e fornecedores com garantias de segurança. Nenhum sistema é infalível: se uma violação afetasse os seus dados, agiríamos como a lei determina.',
          ],
        },
        {
          t: 'Menores',
          p: [
            'O site destina-se a empresas e profissionais. Se tiver menos de 16 anos, não nos envie dados sem a autorização do seu pai, da sua mãe ou do seu tutor.',
          ],
        },
        {
          t: 'Leis que aplicamos',
          p: [
            'A Llei 29/2021, del 28 d’octubre, qualificada de protecció de dades personals (Lei qualificada andorrana 29/2021, de 28 de outubro, de proteção de dados pessoais, LQPD) e o seu regulamento de aplicação. Andorra não faz parte da União Europeia, mas a Comissão Europeia reconhece que a sua proteção de dados é adequada (Decisão 2010/625/UE).',
            'Quando tratamos dados de pessoas que se encontram na União Europeia porque lhes oferecemos os nossos serviços, aplicamos também o Regulamento Geral sobre a Proteção de Dados (RGPD).',
          ],
        },
        {
          t: 'Alterações',
          p: [
            'Podemos alterar esta política; vale a que estiver publicada, com a respetiva data. Se a alteração afetar algo que consentiu, voltaremos a perguntar-lho.',
          ],
        },
      ],
    },
    cookies: {
      titulo: 'Política de cookies · Synentor',
      encabezado: 'Política de cookies',
      ninguna: 'Hoje não usamos nenhum. Se um dia os usarmos, perguntar-lhe-emos antes e aparecerão aqui.',
      secciones: [
        {
          t: 'O que são',
          p: [
            'Os cookies são pequenos ficheiros que um site guarda no seu navegador para se lembrar de algo da sua visita. Aqui também chamamos cookies a outras formas de guardar dados no navegador, como o armazenamento local.',
          ],
        },
        {
          t: 'Os que usamos sempre',
          p: [
            'São os imprescindíveis para que o site funcione ou para recordar o que escolhe. Não precisam do seu consentimento.',
          ],
          tabla: 'necesarias',
        },
        {
          t: 'Estatísticas sem cookies',
          p: [
            'Contamos as visitas com o Cloudflare Web Analytics e as ações com uma contagem própria. Nenhum dos dois usa cookies nem guarda dados que o identifiquem.',
          ],
        },
        {
          t: 'Os que só usamos se os aceitar',
          p: [
            'São de dois tipos: estatísticas, para saber como o site é utilizado e melhorá-lo, e publicidade, para medir os nossos anúncios e mostrar-lhe anúncios da Synentor noutros sites. Enquanto não os aceitar, o site não carrega estas ferramentas.',
          ],
          tabla: 'opcionales',
        },
        {
          t: 'A sua decisão',
          p: [
            'Da primeira vez, perguntamos-lhe através de um aviso: pode aceitá-los todos, recusá-los todos ou escolher. As três opções estão igualmente à mão e nenhuma vem marcada.',
            'Pode mudar de ideias quando quiser com o botão «{boton}» no rodapé. Se retirar o consentimento, apagamos os cookies dessas ferramentas que estão no nosso domínio e o site deixa de as carregar; os que essas empresas colocam no seu próprio domínio, pode apagá-los a partir do navegador.',
            'A sua decisão vale 12 meses; depois, voltamos a perguntar-lhe. Guardamos uma prova dela sem o seu IP, como explica a {privacidad}.',
          ],
        },
        {
          t: 'A partir do navegador',
          p: [
            'Também pode bloquear ou apagar os cookies a partir do seu navegador:',
          ],
          lista: [
            '{chrome}',
            '{firefox}',
            '{safari}',
            '{edge}',
          ],
        },
        {
          t: 'Revisão',
          p: [
            'Atualizamos esta política quando as ferramentas do site mudam. Vale a que estiver publicada, com a respetiva data.',
          ],
        },
      ],
    },
    tablas: {
      cookie: 'Cookie',
      titular: 'Quem o coloca',
      finalidad: 'Para quê',
      duracion: 'Duração',
      tipo: 'Tipo',
      propia: 'Próprio',
      terceros: 'De outra empresa',
      sesion: 'Até fechar o navegador',
      persistente: 'Até o apagar',
      fijaProveedor: 'Definida pelo fornecedor',
      proveedor: 'Fornecedor',
      para: 'Para quê',
      donde: 'Onde trata os dados',
      garantia: 'Garantia',
    },
    finalidades: {
      lang: 'Lembrar a língua que escolhe.',
      consentimiento: 'Guardar a sua decisão sobre os cookies.',
      franja: 'Não voltar a mostrar-lhe o aviso de língua se o tiver fechado (armazenamento local).',
      cfBm: 'Segurança: distinguir as pessoas dos robôs, só quando a Cloudflare precisa.',
      cfClearance: 'Segurança: lembrar que passou uma verificação antirrobôs, só se a Cloudflare lha tiver pedido.',
      gaUsuario: 'Distinguir os visitantes para as estatísticas.',
      gaSesion: 'Manter o estado da visita para as estatísticas.',
      clarityUsuario: 'Guardar o identificador do Clarity e as suas preferências, apenas para este site.',
      claritySesion: 'Juntar numa só gravação as páginas de uma mesma visita.',
      clarityPrimeraVez: 'Saber a primeira vez que o Clarity viu este navegador em qualquer site que o utilize.',
      msAnonchk: 'Uso interno da Microsoft relativo ao identificador MUID; o Clarity não o usa para publicidade.',
      msMr: 'Saber se é preciso renovar o identificador MUID.',
      msMuid: 'Identificar o navegador nos sites da Microsoft.',
      msSm: 'Sincronizar o identificador MUID entre os domínios da Microsoft.',
      metaFbp: 'Identificar o navegador para medir e mostrar anúncios da Meta.',
      metaFbc: 'Guardar o anúncio da Meta através do qual chegou.',
      metaFr: 'Mostrar e medir anúncios da Meta.',
      liFatId: 'Medir os resultados dos anúncios do LinkedIn.',
      liSugr: 'Relacionar a visita com membros do LinkedIn para a publicidade.',
      liBcookie: 'Identificar o navegador para detetar abusos.',
      liLidc: 'Escolher o centro de dados do LinkedIn.',
      liUserMatch: 'Sincronizar identificadores para a publicidade.',
      liAnalyticsSync: 'Registar quando foi feita a sincronização com o cookie de análise do LinkedIn.',
      liLmsAds: 'Reconhecer membros do LinkedIn fora do LinkedIn para a publicidade.',
      liLmsAnalytics: 'Reconhecer membros do LinkedIn fora do LinkedIn para a análise.',
    },
    proveedores: {
      cloudflare: {
        para: 'Alojamento do site, verificação antirrobôs do formulário, prova dos consentimentos, registos técnicos, estatísticas de visitas sem cookies e contagem de ações. Também, a ligação cifrada até ao Synentor Facturación.',
        donde: 'A sua rede mundial, com sede nos Estados Unidos. As provas de consentimento são guardadas na União Europeia.',
        garantia: 'Quadro de Privacidade de Dados UE-EUA e cláusulas contratuais-tipo.',
      },
      resend: {
        para: 'Enviar para a nossa caixa de correio a mensagem do formulário.',
        donde: 'Estados Unidos.',
        garantia: 'Cláusulas contratuais-tipo e Quadro de Privacidade de Dados UE-EUA.',
      },
      microsoft365: {
        para: `O correio eletrónico da empresa, onde recebemos e guardamos as mensagens. Também, os e-mails que o Synentor Facturación envia (avisos, convites e palavras-passe).${AGENDA.activa ? ' Também, o calendário e as videochamadas das demonstrações marcadas no site.' : ''}`,
        donde: 'União Europeia (região europeia da Microsoft). A empresa é dos Estados Unidos.',
        garantia: 'Quadro de Privacidade de Dados UE-EUA e cláusulas contratuais-tipo.',
      },
      google: {
        para: 'Estatísticas de visitas (Google Analytics), se as aceitar.',
        donde: 'Estados Unidos e outros países.',
        garantia: 'Quadro de Privacidade de Dados UE-EUA e cláusulas contratuais-tipo.',
      },
      clarity: {
        para: 'Ver como o site é utilizado (Microsoft Clarity), se o aceitar.',
        donde: 'Estados Unidos.',
        garantia: 'Quadro de Privacidade de Dados UE-EUA.',
      },
      meta: {
        para: 'Medir e mostrar anúncios (píxel da Meta), se o aceitar.',
        donde: 'Irlanda e Estados Unidos.',
        garantia: 'Quadro de Privacidade de Dados UE-EUA e cláusulas contratuais-tipo.',
      },
      linkedin: {
        para: 'Medir e mostrar anúncios (LinkedIn Insight Tag), se o aceitar.',
        donde: 'Estados Unidos.',
        garantia: 'Quadro de Privacidade de Dados UE-EUA e cláusulas contratuais-tipo.',
      },
    },
  },
};
