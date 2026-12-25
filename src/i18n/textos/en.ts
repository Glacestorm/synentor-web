// Textos en inglés británico. Mismas claves que el catalán (lo comprueba pruebas/textos.test.ts). Traducción de Claude, pendiente de una lectura nativa (diseño §3).
import { AGENDA } from '../../datos/agenda';
import type { Textos } from './ca';

export const en: Textos = {
  meta: {
    marca: 'Synentor',
    lema: 'Your business, connected.',
    descripcion:
      'AI and sales consultancy with our own software, made in Andorra: multi-company Synentor Suite ERP-CRM, MUV and bespoke AI projects.',
  },
  nav: {
    inicio: 'Home',
    servicios: 'Services',
    facturacion: 'Invoicing',
    precios: 'Pricing',
    contacto: 'Contact',
    demo: 'Request a demo',
    entrar: 'Sign in',
    idioma: 'Language',
    menu: 'Menu',
    saltar: 'Skip to content',
  },
  franjaIdioma: {
    idioma: 'English',
    texto: 'Would you like to view this page in {idioma}?',
    aceptar: 'Yes, switch',
    cerrar: 'No, thanks',
  },
  pie: {
    empresa: 'Company',
    legal: 'Legal',
    avisoLegal: 'Legal notice',
    privacidad: 'Privacy',
    cookies: 'Cookies',
    estadisticas: 'Cookie-free visit statistics (Cloudflare Web Analytics).',
    linkedin: 'Synentor on LinkedIn (opens in a new tab)',
  },
  cookiesAviso: {
    titulo: 'Cookies',
    aviso: '{empresas} use cookies to {finalidades}. They are only switched on if you accept them. You can reject them or choose, and change your mind at any time with the cookie button. Data may leave Andorra and the European Union.',
    y: ' and ',
    politica: 'Cookie policy',
    aceptar: 'Accept all',
    rechazar: 'Reject all',
    configurar: 'Customise',
    guardar: 'Save my choice',
    siempre: 'Always on',
    flotante: 'Cookie settings',
    necesarias: { nombre: 'Necessary', texto: 'The language you choose (cookie “lang”, 1 year), your cookie choice (“synentor_consentimiento”, 12 months) and the anti-bot check on the contact form (Cloudflare). They cannot be switched off.' },
    estadisticas: { nombre: 'Statistics', texto: 'Which pages are visited and how people move around, to improve the site. Clarity records the session with anything typed hidden.', finalidad: 'measure visits' },
    publicidad: { nombre: 'Advertising', texto: 'To show Synentor ads to people who have already visited the site and to know whether they work.', finalidad: 'show you Synentor ads on other websites' },
    herramientas: {
      ga4: 'Google Analytics (Google): “_ga” cookies, up to 13 months.',
      clarity: 'Microsoft Clarity (Microsoft): “_clck” cookie, 1 year, and “_clsk”, 1 day.',
      metaPixel: 'Meta Pixel (Meta Platforms): “_fbp” cookie, 90 days, and Meta’s own cookies on its domain.',
      linkedin: 'LinkedIn Insight Tag (LinkedIn): LinkedIn cookies on its domain, up to 1 year.',
    },
  },
  estados: {
    disponible: 'Available',
    inminente: 'Coming very soon',
    a_medida: 'Bespoke',
    inminenteLargo: 'Coming very soon, with adaptation tailored to the client',
  },
  inicio: {
    titulo: 'AI consultancy and ERP-CRM in Andorra, Spain and Europe',
    descripcion:
      'Multi-company ERP-CRM made in Andorra, MUV, and AI and sales consultancy for Andorra, Spain and Europe. See what is available in your country, module by module.',
    portada: {
      antetitulo: 'AI and sales consultancy · Our own software, made in Andorra',
      titulo: 'Your business, connected.',
      subtitulo:
        'Accounting, payroll, purchasing, sales and official procedures in one place. With an AI that takes care of repetitive work and a consultancy that supports you.',
      botonDemo: 'Request a demo',
      botonPrecio: 'Work out your price',
      nota: 'From {base} a month per company · {usuario} per user · excluding taxes',
      animacion: { pausa: 'Pause the animation', reanuda: 'Play the animation' },
      nodos: { compras: 'Purchasing', ventas: 'Sales and CRM', rrhh: 'HR', contabilidad: 'Accounting', bancos: 'Banks', muv: 'MUV' },
    },
    problema: {
      titulo: 'Too many programs. Too many spreadsheets. Too much repeated work.',
      puntos: [
        'Invoices that someone has to key in one by one.',
        'Payroll and CASS that depend on a single person.',
        'Bank accounts that do not reconcile until month end.',
        'Law changes in the BOPA that you only hear about later.',
      ],
      cierre: 'Synentor puts everything in one place and does the repetitive work for you.',
    },
    pilares: {
      titulo: 'Three ways to grow your business',
      suite: {
        titulo: 'Synentor Suite ERP-CRM',
        texto:
          'Complete business management, built for Andorra: accounting with the Andorran chart of accounts, treasury, purchasing, sales and CRM, human resources, tax and legal.',
      },
      muv: {
        titulo: 'MUV',
        texto:
          'The operational brain of your business: knowledge maps, tasks with owners, dates and dependencies, and a private AI that runs in your office.',
      },
      consultoria: {
        titulo: 'AI and sales consultancy',
        texto: 'Diagnosis, training, assistants and automation. Plus bespoke AI projects, scoped to your budget.',
      },
      mas: 'Find out more',
    },
    ciberseguridad: {
      etiqueta: 'Available soon',
      titulo: 'Cybersecurity, inside your program',
      texto: 'Leaked passwords, unusual logins, fake-email drills and incidents with their legal deadlines. And post-quantum cryptography, in development.',
      mas: 'See what you gain',
    },
    rrhh: {
      titulo: 'Genuine Andorran HR.',
      texto:
        'Employee record, contracts, CASS registration, payroll and Andorran IRPF, holidays, schedules, clocking in through the employee portal, and final settlements. All connected to accounting.',
      puntos: [
        'Employee documents are read by an AI that runs on your own premises.',
        'Identity documents are read to fill in the employee record in seconds.',
        'Every change is logged.',
      ],
      espana:
        'In Spain: payroll and reading of collective agreements from the official register (REGCON and BOE), coming very soon, with adaptation tailored to the client.',
      dato:
        'In the bakery where it began, by the second month almost 8 in 10 of the people who worked the whole month were already clocking in from the employee portal.',
      cifra: {
        etiqueta: 'clocked in from the employee portal',
        texto: '{fichan} of the {total} people who worked the whole month ({mes}), in the bakery where Synentor began.',
        fuente: 'Measured figure: a count in the program’s database, with no personal data.',
      },
    },
    multiempresa: {
      titulo: 'Many companies. One installation.',
      texto:
        'Each company is kept separate from the others, with its own users and permissions. Ideal for groups and accountancy firms: switch company in a moment.',
      puntos: ['You pay per company and per user, not for every person on the payroll.', '{usuario} per user a month, from the first one.', 'Additional company: {empresaAdicional} a month.'],
    },
    ia: {
      titulo: 'Your AI, under your own roof.',
      texto:
        'Supplier invoices and employee documents are read by an AI that runs on a machine in your company. Those documents never leave for the cloud.',
    },
    compras: {
      titulo: 'Invoices that read themselves.',
      texto:
        'Send them by email or drop them in a folder: Synentor reads them, creates the supplier if needed and prepares a draft, so all you have to do is review it.',
      pasos: ['Invoice by email', 'The AI reads it', 'Draft to review', 'Posted'],
    },
    bancos: {
      titulo: 'Any bank, reconciled.',
      texto: 'Norma 43, OFX, MT940, CAMT.053, CSV or Excel: Synentor reads the statement and proposes the reconciliation.',
      pasos: ['Bank statement', 'Transactions read', 'Reconciliation proposed', 'You confirm it'],
    },
    juridico: {
      titulo: 'Andorran law, monitored.',
      texto:
        'BOPA monitoring, official procedures with their deadlines, shareholder meetings and anti-money-laundering compliance for obliged entities.',
    },
    historia: {
      titulo: 'Born inside a real business.',
      texto:
        'Synentor is not a mock-up: it began by running an Andorran business every day, a bakery with shops. Every screen was built by solving a real problem.',
      fundador: {
        titulo: '37 years of banking experience.',
        texto: 'Synentor’s founder worked in the banking sector for 37 years. Today, that experience is at the service of your business.',
      },
    },
    precio: {
      titulo: 'Clear pricing, no surprises.',
      texto: 'Choose the modules you need and see the total straight away. Modules that go together are added automatically.',
      boton: 'Work out your price',
    },
    final: {
      titulo: 'Let’s talk about your business.',
      texto: 'We will show you Synentor with cases like yours and tell you, with no commitment, where we would start.',
      boton: 'Request a demo',
    },
  },
  contacto: {
    titulo: 'Contact us: request a demo · Synentor',
    descripcion: 'Write to us and we will reply within one working day, Monday to Friday, 9:00 to 18:00. We are in Escaldes-Engordany, Andorra.',
    encabezado: 'Let’s talk.',
    entrada: 'Tell us what you need. We reply within one working day, Monday to Friday, 9:00 to 18:00 (Andorra time).',
    datos: 'Contact details',
    correo: 'Email',
    telefono: 'Telephone',
    direccion: 'Address',
    horario: 'Opening hours',
    horarioTexto: 'Monday to Friday, 9:00 to 18:00 (Andorra time)',
    despues: {
      titulo: 'What happens next',
      pasos: [
        'We receive your message at the company email address.',
        'We reply within one working day.',
        'If you wish, we prepare a written proposal for you.',
      ],
    },
    formulario: {
      titulo: 'Send us a message',
      nombre: 'Name',
      correo: 'Email address',
      empresa: 'Company',
      telefono: 'Telephone',
      asunto: 'Subject',
      asuntos: {
        informacion: 'General information',
        demostracion: 'Request a demo',
        facturacion: 'Synentor Facturación: information or demo',
        pedido: 'Order request',
        centralita: 'AI switchboard for medical practices',
        precios: 'Pricing and quotation',
        consultoria: 'AI and sales consultancy',
        muv: 'MUV',
        web: 'Website design',
        gestorias: 'Package for accountancy and advisory firms',
        otro: 'Other',
      },
      mensaje: 'Message',
      consentimiento: 'I have read the {politica} and agree that you may use this data to reply to me.',
      politica: 'privacy policy',
      obligatorio: 'required',
      enviar: 'Send message',
      enviando: 'Sending…',
      contador: '{n} of {max}',
      ok: 'Sent. We will reply within one working day.',
      errores: {
        datos: 'Please check the highlighted fields: some information is missing or invalid.',
        robot: 'We could not verify that you are not a robot. Please try again.',
        envio: 'The message could not be sent right now.',
        red: 'No connection.',
      },
      alternativa: 'Write to us directly at {correo}.',
      sinJs: 'If the form does not work, write to us at {correo}.',
    },
  },
  servicios: {
    titulo: 'ERP-CRM, AI and websites in Andorra, Spain and Europe',
    descripcion:
      'Synentor Suite ERP-CRM module by module and what is available in Andorra, Spain and Europe. MUV, AI and sales consultancy, energy, migrations and websites.',
    encabezado: 'Management software, AI and websites, no small print.',
    entrada:
      'Our own software and consultancy. For each module we tell you whether it works today in your country, is coming very soon, or is adapted to order.',
    columnas: { andorra: 'Andorra', espana: 'Spain', otros: 'Portugal, France, Italy and Germany' },
    suite: {
      titulo: 'Synentor Suite ERP-CRM',
      texto: 'Business management in one place. You pay per company and for the modules you use.',
      requiere: 'Requires {modulo}',
      idiomaPrograma:
        'The program’s screens are in Spanish and Catalan. Other languages are coming very soon, with adaptation tailored to the client.',
    },
    modulos: {
      base: {
        nombre: 'Synentor Base',
        texto:
          'The multi-company engine: users and permissions, backups, local AI, single document intake, master data, company record and corporate acts register, accounting with the Andorran chart of accounts, treasury and bank reconciliation, dashboard and reports.',
      },
      compras: {
        nombre: 'Smart purchasing',
        texto:
          'Supplier invoices arrive by email or in a folder and are read automatically: the supplier is created if needed and a draft is ready for review.',
      },
      ventas_crm: {
        nombre: 'Sales and CRM',
        texto: 'Customers, projects, contacts, a sales map and a register of issued invoices with IGI.',
      },
      rrhh: {
        nombre: 'Human resources and payroll',
        texto:
          'Employee record, contracts, CASS registration, payroll and Andorran IRPF, holidays, schedules, clocking in, the employee portal and final settlements.',
      },
      fiscal: { nombre: 'Tax', texto: 'IGI, corporate tax, filings and DTF forms. It works with the Base alone; with Purchasing and Sales, the IGI is reconciled with the invoices.' },
      juridico: {
        nombre: 'Legal and procedures',
        texto: 'BOPA monitoring, official procedures with their deadlines, case files and shareholder meetings. The corporate acts register is part of the Base.',
      },
      pbc: {
        nombre: 'Anti-money-laundering',
        texto: 'A file for each client of obliged entities: questionnaires, risk model, decisions and reports to the UIFAND.',
      },
      productos: { nombre: 'Products, costed recipes and stock', texto: 'Products, recipes with their cost, and stock.' },
      costes: {
        nombre: 'Purchase cost control',
        texto: 'Price comparison by supplier and item, order checking and price-rise alerts. With recipes, the cost of each one; with the POS, theoretical consumption and margin per item.',
      },
      tpv: {
        nombre: 'POS and cash',
        texto: 'Sales from the HIOPOS POS and the CashDro cash machine, in your accounts every day. CashDro: one company per installation.',
      },
      electrica: {
        nombre: 'C. Eléctrica',
        texto:
          'For energy advisers: case files, customers, supply points and CUPS, invoices with their PDF, contracts and expiry dates, comparison against your tariff catalogue, report and proposal in PDF, savings tracking and a customer portal. Spanish electricity market, tariffs of up to 3 periods.',
      },
    },
    costes: {
      titulo: 'Purchase cost control',
      texto: 'Every invoice and delivery note that reaches Purchasing becomes information to help you buy better. {precio} a month, as an add-on to Purchasing.',
      puntos: [
        'Price comparison: each line is converted to a price per kilo, litre or unit, and for each item you see which supplier works out cheapest and how much you would have saved. Every figure opens its original invoice.',
        'Purchase basket: prepares draft orders to the cheapest supplier.',
        'History of prices paid, suppliers’ price-list offers and suspicious prices.',
        'Each supplier’s discounts and order checking: what was ordered, received and invoiced, against the promised price.',
        'Alerts on the dashboard when a supplier raises the price of an item by 8% or more, when you pay one supplier more than another for the same thing, or when an invoice exceeds the order price.',
      ],
      condicionesTitulo: 'With recipes and POS',
      condiciones: [
        'With recipes (Products module): the live cost of each recipe at the latest prices paid.',
        'With recipes and the POS connected (currently HIOPOS): theoretical consumption against what was bought, and the margin per item.',
      ],
      nota: 'Each supplier description is matched to its item once. Alerts are shown on the dashboard; they are not sent by email.',
      enlace: 'Add it in the calculator',
    },
    gestorias: {
      titulo: 'Accountancy and Advisory Firms Package',
      estado: 'Available in Andorra; tailored in other countries',
      texto: 'For firms that handle the accounting, taxes and payroll of their clients’ companies, all in a single installation.',
      precio: '{precio} a month',
      puntos: [
        'Includes Accounting, Purchasing with invoice reading, Sales, Tax and Payroll.',
        '{empresas} client companies included.',
        'Additional client company: {empresa} a month, up to {max} companies.',
        'Payroll: {nomina} per person per month.',
        'Each firm user: {usuario} a month.',
        'With more than {max} companies, by proposal.',
      ],
      ejemplo: 'Example: {empresasEj} companies, {personasEj} people and {usuariosEj} users, {totalEj} a month.',
      condiciones: 'Only for professional firms that look after their clients’ companies. For Andorra; in other countries, bespoke. Excluding taxes, paid annually.',
      boton: 'Request a proposal',
    },
    muv: {
      titulo: 'MUV',
      texto:
        'The operational brain of your business: knowledge maps, tasks with owners, dates and dependencies, and a private AI that runs in your office.',
      plazos:
        'It calculates procedural and administrative deadlines for Spain and Andorra using their official calendars and turns them into tasks on the map. Where a rule can be read two ways, it shows both and takes the earlier date, and it warns you if that year’s calendar has not been published yet.',
      familyOffices:
        'Also for family offices: each family’s map in one place, with its assets, its companies, its documents, its decisions and what falls due. It comes with five starter templates: asset map, family governance and succession, investment transaction, obligations and due dates, and onboarding a family. It does not value portfolios or connect to banks.',
      precio: 'Licence per user per month, paid annually, from the first user:users 1 to {hasta1}, {precio1}; users {desde2} to {hasta2}, {precio2}; users {desde3} to {hasta3}, {precio3}. With more than {max} users, bespoke.',
      equipos: 'Recommended hardware (one-off payment, indicative price): Basic, from {basico}: does not run the AI that drafts text. Complete, from {completo}: has a graphics card and runs all the AI. The final price is in the quote, at the supplier’s price on the day: memory and graphics cards are going up.',
      enDesarrollo: 'It does not yet have a mobile app: in development.',
    },
    consultoria: {
      titulo: 'AI and sales consultancy',
      texto:
        'We are an AI and sales consultancy. Diagnosis, training, assistants, automation and bespoke AI projects, scoped to your budget.',
      categorias: {
        estrategia: 'Strategy and diagnosis',
        formacion: 'Training',
        asistentes: 'Assistants and customer service',
        automatizacion: 'Process automation',
        documentos: 'Documents and knowledge',
        datos: 'Data, analytics and forecasting',
        medida: 'Bespoke development',
        cumplimiento: 'Compliance and governance',
        soporte: 'Support and maintenance',
      },
      desde: 'from {precio}',
      cuota: 'and from {cuota} a month',
      nota: 'Prices for a micro-business, excluding taxes (catalogue of {fecha}). For larger companies, as set out in the proposal.',
      medida: 'Bespoke AI projects: we will prepare a quotation.',
    },
    energia: {
      titulo: 'Energy',
      texto: 'We help you pay less for electricity and see where every kilowatt goes.',
      particulares: {
        titulo: 'Bill review for individuals',
        texto: 'We review your bill and your contracted power for {precio}. We refund it if we do not find savings of at least {precio} a year.',
      },
      empresas: {
        titulo: 'Businesses (Spain)',
        texto:
          '{precio} per supply point, or on results: {porcentaje} of the verified savings over the first 12 months. No savings, no fee. 6-period tariffs, hospitals and developers: bespoke.',
      },
      comisiones: 'We do not currently take commission from any energy supplier: we recommend what is best for you.',
      monitorizacion: {
        titulo: 'Monitoring with Home Assistant and Grafana',
        texto: 'We measure the consumption of each electrical panel and you see it on a dashboard. The data stays on a machine in your building.',
        vivienda: 'Home or small business (1 panel)',
        pyme: 'SME or shop (up to 6 panels)',
        edificio: 'Building, hotel or developer',
        granConsumidor: 'Hospital or large consumer',
        instalacionDesde: 'Installation from {precio}',
        instalacionMedida: 'Bespoke installation',
        cuota: '{precio} a month',
        cuotaDesde: 'from {precio} a month',
        incluye: 'The installation includes the meters for those points. The monthly fee includes maintenance, backups, updates and a monthly report.',
      },
      programa: 'Are you an energy adviser? See C. Eléctrica, in the Suite.',
    },
    migracion: {
      titulo: 'Migration and coexistence',
      texto: 'We bring over your data from your previous program. We only promise what can genuinely be imported today.',
      arranque: {
        nombre: 'Kick-off',
        texto: 'Suppliers, employees, products and contacts from CSV or Excel; statements from any bank (Norma 43, Excel, OFX, QIF, MT940, CAMT.053).',
        precio: '{precio}',
      },
      contabilidad: {
        nombre: 'Previous accounting (Andorra)',
        texto: 'Journal, ledgers and trial balance, checked and brought in; 805-B statements; register of issued invoices; supplier invoices in PDF.',
        precio: '{precio} for the first financial year and {adicional} for each additional one',
      },
      personal: {
        nombre: 'Staff (Andorra)',
        texto: 'Payroll history, CASS contributions, holidays and hours.',
        precio: '{precio} up to {personas} people',
      },
      aMedida:
        'Everything else (customers, outstanding receipts and payments, opening stock, fixed assets, direct connection to other programs): bespoke.',
      garantia:
        'Guarantee: if the migration you contracted is not up and running within {dias} days of you giving us all your data, the first month\'s fee is free.',
      convivencia: {
        titulo: 'Running alongside your program',
        texto:
          'If you want to keep your program for a while, we load what it exports every month: {puesta} set-up and {cuota} a month, up to {cargas} loads a month. A direct connection is bespoke.',
      },
    },
    portal: {
      titulo: 'Employee portal',
      texto: 'Payslips, documents, holidays, requests, clocking in, profile and certificates, from any browser.',
      dato:
        'In the bakery where it began, by the second month almost 8 in 10 of the people who worked the whole month were already clocking in from the portal. No paper and no manual clocking entries.',
      precio:
        'On its own, without the rest of the program: {cuota} a month up to {personas} people, {adicional} per additional person and {implantacion} for implementation.',
      incluido: 'With Human resources, it is already included.',
    },
    webs: {
      titulo: 'Websites',
      texto: 'Fast, multilingual websites with a form that genuinely sends and cookie-free statistics. We built this very website that way.',
      esencial: { nombre: 'Essential Website', texto: 'A single presentation page, in 1 or 2 languages.' },
      profesional: { nombre: 'Professional Website', texto: 'Up to 6 pages, 3 languages and basic search optimisation.' },
      premium: {
        nombre: 'Premium Website',
        texto: 'Up to 12 pages, up to 7 languages, brand design and a bespoke calculator or configurator.',
      },
      desde: 'from {precio}',
      tienda: 'Online shop: bespoke, quoted individually.',
      extras: 'Additional page, {pagina}; additional language, {idioma} (native proofreading extra).',
      mantenimiento: 'Maintenance: {basico} a month (1 hour of changes) or {plus} a month (3 hours and a monthly visits report).',
    },
    ciberseguridad: {
      etiqueta: 'Available soon',
      titulo: 'Cybersecurity: Synentor Escudo',
      texto: 'Your company’s security, inside the same program you run it with. Which devices and accounts you have, what is wrong and what to do about it, in plain words.',
      ventajasTitulo: 'What you gain',
      ventajas: [
        { titulo: 'Nothing to install on your computers', texto: 'It uses what Synentor already knows: accounts, two-factor sign-in, logins and backups. You note the rest in a simple inventory.' },
        { titulo: 'Leaked passwords', texto: 'Check whether a password has appeared in known leaks without sending it: the password never leaves your browser.' },
        { titulo: 'Unusual logins', texto: 'An alert when someone signs in to Synentor from a new network or device, or outside working hours.' },
        { titulo: 'A team that does not take the bait', texto: 'Fake-email drills and a course for anyone who clicks the link. Results are shown as a group.' },
        { titulo: 'Incidents with the deadlines in sight', texto: 'A step-by-step guide and a countdown for reporting to the authority: 24 hours, 72 hours and one month, under Andorran law (Llei 22/2022) and the European NIS2 directive.' },
        { titulo: 'Evidence for whoever asks', texto: 'A PDF with what you meet and what is missing, for your insurer or your clients. Whatever is unknown is shown as “no data”, never as fine.' },
      ],
      nota: 'It does not replace your antivirus, and the PDF is not a certificate.',
      boton: 'Tell me when it is available',
      poscuantica: {
        etiqueta: 'In development',
        titulo: 'Post-quantum cryptography: protected tomorrow too.',
        texto: 'Quantum computers will be able to break part of the encryption everyone uses today. Post-quantum cryptography uses algorithms designed to withstand them, and we are preparing it for the Cybersecurity module.',
        puntos: [
          { titulo: 'Why now', texto: 'Encrypted data stolen today can be stored and decrypted years from now. Waiting for the problem to arrive means being too late.' },
          { titulo: 'Built on public standards', texto: 'We start from the algorithms published in 2024 by NIST, the United States standards institute (FIPS 203 and FIPS 204). No home-made encryption.' },
          { titulo: 'First, what has to last', texto: 'The priority is information that must stay protected for many years: contracts, payslips and accounting books.' },
        ],
        nota: 'Synentor does not include it yet. We will say so here when it works.',
      },
    },
    centralita: {
      titulo: 'AI switchboard for medical practices',
      etiqueta: 'Coming soon',
      texto:
        'A switchboard that answers patients’ calls 24 hours a day: bookings, cancellations and changes of appointment, waiting list and reminders. It always tells the patient they are speaking to an AI. For medical practices and dental clinics in Andorra and Spain.',
      boton: 'I would like more information',
    },
    implantacion: {
      titulo: 'Implementation and support',
      texto: 'We install, configure, load the data and train your team: {jornada} per day; the Suite, from {minimo} days.',
      soporte: 'Support by email and telephone, Monday to Friday, 9:00 to 18:00 (Andorra time), with a reply within one working day. With the Suite, {horas} hours of support a month are included (they do not roll over); each extra hour is {hora} before tax.',
    },
  },
  facturacion: {
    titulo: 'Invoicing software for Andorra with IGI · Synentor',
    descripcion:
      'Online invoicing for freelancers, small businesses and companies in Andorra: invoices with IGI, quotes, payments, purchases, banking and reports.',
    antetitulo: 'Synentor Facturación',
    encabezado: 'Invoicing in Andorra, made simple.',
    entrada:
      'Online invoicing software built for IGI and the NRT: invoices, quotes, payments, purchases, banking and reports, from any browser.',
    solicitar: 'Request information or a demo',
    entrar: 'Sign in',
    entrarNota: 'Already a customer? Sign in at {url}.',
    sinDemo: 'We give you the demo ourselves: there is no demo open to the public.',
    paraQuien: {
      titulo: 'Who it is for',
      perfiles: [
        { t: 'Freelancers', p: 'Invoices and payments in order, and the quarter’s IGI ready for your accountant, without spreadsheets.' },
        { t: 'Small businesses', p: 'Each person with their own user and permissions, purchases and expenses, banking and direct debit batches.' },
        { t: 'Companies', p: 'Unlimited users, several series and templates, and accounting, inventory or e-invoicing whenever you need them.' },
      ],
      nota: 'Today it is for companies and professionals in Andorra: IGI, NRT and the DTF. Not yet for Spain.',
    },
    funciones: {
      titulo: 'What it does',
      grupos: [
        {
          t: 'Sales',
          p: [
            'Invoices, quotes, orders and delivery notes, and turning one into another.',
            'Recurring invoices that create themselves.',
            'Corrective invoices, payments and due dates.',
            'Mark several invoices as paid at once, on their due date or a date you choose.',
            'PDFs with your logo, your colours and your template.',
            'Sending by email from your own account (Microsoft 365, Gmail or another mail server).',
            'A private link so your customer can view and download their invoice.',
          ],
        },
        {
          t: 'Purchases',
          p: ['Purchases and expenses with their attached documents.', 'Purchase orders to suppliers.', 'Payroll with the CASS.'],
        },
        {
          t: 'IGI',
          p: [
            'Output and input IGI for each quarter, to prepare form 900.',
            'IGI calculated line by line or on the total.',
            'Filing with the DTF is done by you or your accountant.',
          ],
        },
        {
          t: 'Banking',
          p: [
            'Bank and cash accounts.',
            'Import your bank statement (CSV) and match each movement with its payment.',
            'Direct debit batches in a SEPA file.',
          ],
        },
        {
          t: 'Management',
          p: [
            'A home screen with your key figures in cards: each figure opens its detail and an “i” explains where it comes from.',
            'Charts on the Analysis screen: choose the type and period, compare years and export them to PNG, PDF or Excel.',
            'Contacts and products, with tags, custom fields and price lists per customer.',
            'Series and numbering, with an editable next number.',
            'Over 30 reports (sales by customer, product or parish, payments, purchases and taxes), in CSV or Excel.',
            'A search box for the whole program.',
          ],
        },
        {
          t: 'Team and security',
          p: [
            'Users with permissions and invitations by link.',
            'Two-factor authentication and sign-in with Google.',
            'Access with an end date for temporary staff.',
            'Activity log.',
          ],
        },
      ],
      idiomas: 'Menus in Catalan, Spanish, English, French and Portuguese.',
      importar: 'If you are coming from FacturaDirecta, we import your history.',
    },
    capturas: {
      titulo: 'What it looks like',
      nota: 'Screenshots of the demo, with a made-up company and made-up data.',
      lista: [
        { alt: 'Home screen with income, expenses and profit cards, key figures and charts', pie: 'Home: your key figures in cards; each one opens its detail.' },
        { alt: 'Invoice list with a dictated invoice being prepared', pie: 'Invoices, with a dictated invoice (Voice invoicing module).' },
        { alt: 'Comparison of three years of income, month by month, in a line chart', pie: 'Year-on-year comparison (Advanced reports module).' },
        { alt: 'List of customers at risk or lost, with their likely reason and follow-up', pie: 'Customers at risk or lost according to their buying rhythm (Win back customers module).' },
        { alt: 'Campaign editor with a coded offer and buttons to draft with AI and translate', pie: 'A campaign with an offer, drafted with AI and translated (Campaigns module).' },
        { alt: 'Summary of output and input IGI for a quarter', pie: 'The quarter’s IGI, to prepare form 900.' },
        { alt: 'Local AI assistant answering about the best customers', pie: 'The private AI assistant answers questions about your figures (AI modules).' },
        { alt: 'Direct debit batch ready to generate the SEPA file', pie: 'Batches: direct debits in a SEPA file.' },
      ],
    },
    datos: {
      titulo: 'Your data, on Synentor’s server',
      puntos: [
        'The program runs on Synentor’s own server in the Pyrenees, within the European Union.',
        'Each company sees only its own data, and we do not access it without your permission.',
        'Encrypted backups, encrypted connection and two-factor authentication.',
      ],
      mas: 'More details in the {privacidad}.',
      privacidad: 'privacy policy',
    },
    tarifa: {
      titulo: 'Pricing',
      entrada: 'Price per company and per month, excluding IGI. Monthly or annual payment.',
      planes: {
        autonomo: { nombre: 'Freelancer', usuarios: '1 user' },
        pyme: { nombre: 'Small business', usuarios: '3 users' },
        empresa: { nombre: 'Company', usuarios: 'Unlimited users' },
      },
      recomendado: 'Recommended',
      alMes: '{precio} per month',
      alAnio: 'or {precio} per year with annual payment',
      usuarioAdicional: 'Additional user on the Freelancer and Small business plans: {precio} per month.',
      incluyeTitulo: 'All plans include',
      incluye: [
        'All the invoicing features on this page.',
        'Hosting on Synentor’s server and backups.',
        'Updates and support.',
      ],
      packs: {
        titulo: 'Module packs',
        gestion: { nombre: 'Management pack', texto: 'All management modules.' },
        ia: { nombre: 'Private AI pack', texto: 'All private AI modules.' },
        todo: { nombre: 'All-inclusive', texto: 'All modules, including Marketing campaigns, Online sales, Projects and hours and Counter POS.' },
        porSeparado: 'Separately: {precio} per month.',
        nota: 'Packs are added to the plan. Modules in preparation join their pack when they are ready, at no extra cost.',
      },
      modulos: {
        titulo: 'Modules',
        grupos: { gestion: 'Management', ia: 'Private AI', todo: 'Sales, projects and marketing' },
        modulo: 'Module',
        precio: 'Price',
        preparacion: 'In preparation',
        requiereVoz: 'Requires the Voice module.',
        lista: {
          inventario: { nombre: 'Inventory', texto: 'Stock per warehouse, movements in and out with purchases and sales, transfers and valuation.' },
          contabilidad: { nombre: 'Accounting', texto: 'Automatic entries for invoices, purchases, payments and payroll, editable chart of accounts and ledgers.' },
          corregir: { nombre: 'Correct invoices', texto: 'You correct an invoice already issued and the program creates the corrective invoice for the difference, with the history.' },
          recobro: { nombre: 'Automatic collection', texto: 'Email reminders for overdue invoices.' },
          anomalias: { nombre: 'Anomaly detector', texto: 'Warns of duplicate purchases, unusual amounts, gaps in numbering or an IGI different from the usual one.' },
          facturaElectronica: { nombre: 'E-invoicing', texto: 'Signed PDF for the Government’s invoice portal and UBL format for the Peppol network. {incluidas} invoices per month included; {precio} for each extra one.' },
          informesAvanzados: { nombre: 'Advanced reports', texto: 'Comparison of up to 4 years, ABC classification, customers at risk, cohorts, seasonality and a KPI dashboard in PDF.' },
          recuperarClientes: { nombre: 'Win back customers', texto: 'Detects customers at risk or lost according to each one’s buying rhythm, with a likely reason taken from their data, follow-up, an email you review before sending and the euros won back.' },
          archivoDocumentos: { nombre: 'Document archive', texto: 'Keep quotes, contracts and other documents as PDF or image in each customer’s record with no space limit. Without the module, 100 MB per company.' },
          asistente: { nombre: 'Program assistant', texto: 'Explains how to do each thing in the program.' },
          agenteDatos: { nombre: 'Data agent', texto: 'Answers questions about your figures, read-only: it never changes anything.' },
          agenteNormativo: { nombre: 'Andorran regulations agent', texto: 'Reads the BOPA every day and tells you what affects your invoicing; a change is only applied if you approve it.' },
          coordinador: { nombre: 'Agent coordinator', texto: 'Passes each question to the right agent.' },
          voz: { nombre: 'Voice', texto: 'You talk to the program and listen to its answers.' },
          facturarPorVoz: { nombre: 'Voice invoicing', texto: 'You dictate the invoice and the program prepares a draft for you to review.' },
          escaner: { nombre: 'Purchase scanner', texto: 'Reads supplier invoices and receipts and proposes the purchase, with its checks.' },
          resumenDiario: { nombre: 'Daily voice summary', texto: 'Every day, a spoken summary of payments, bills and alerts.' },
          analisisClientes: { nombre: 'AI customer analysis', texto: 'The program calculates each customer’s figures (trend, what they buy, how they pay and their risk) and the private AI interprets them.' },
          campanas: { nombre: 'Marketing campaigns', texto: 'Emails to your customers from your own account, with unsubscribe and consent records. Offers with a code and booking, Andorra’s yearly calendar, and texts drafted with AI and translated into 5 languages. No limit set by Synentor: they go out in batches within your email provider’s limits.' },
          ventasEnLinea: { nombre: 'Online sales', texto: 'Your customers pay by card from each invoice’s link, through your bank’s virtual POS (Redsys), and the payment is recorded automatically. Paid orders from your Shopify store arrive as sales drafts. Bank fees are separate.' },
          proyectos: { nombre: 'Projects and hours', texto: 'Projects with a client and an hour budget. Everyone logs their hours, by hand or with the timer; pending hours become an invoice in one click and each project shows what was invoiced, its costs and its margin. Flat price with all users.' },
          tpv: { nombre: 'Counter POS', texto: 'Sell at the counter from the browser, with a barcode reader: cash, card (on your bank’s terminal) or mixed, receipt and till closing with the difference. Each sale is a simplified invoice. One till included; each extra till, {cajaExtra} per month.' },
        },
        notaIa:
          'Private AI runs on Synentor’s machines, not on cloud AI services. If at some point it is not available, the program keeps working without it and lets you know.',
      },
      condiciones: {
        titulo: 'Terms',
        puntos: [
          'Monthly payment: the list price, every month. Annual payment: {meses} monthly fees in advance ({gratis} months free).',
          'Minimum term: {permanenciaMensual} months with monthly payment and {permanenciaAnual} months with annual payment.',
          'Automatic renewal. To cancel, give notice {preavisoMensual} days before the end of the month (monthly payment) or {preavisoAnual} days before the due date (annual payment).',
          'Upgrade your plan or add modules whenever you like; downgrades or removals take effect at the next renewal.',
          'Once a year, the price is updated with Andorra’s CPI, by at most {tope}, and we let you know {aviso} days in advance.',
          'When you leave, you can download your data. To keep your invoices, read-only archive mode: {archivo} per month.',
          'Seasonal pause (monthly payment): 1 to 6 months a year, read-only and with numbering untouched, for {pausa} per month.',
          '30-day trial: we activate it for you if you ask.',
          'For companies and professionals only.',
        ],
      },
      servicios: {
        titulo: 'Services',
        puesta: 'Setup (optional): {precio}, one-off payment.',
        desarrollo: 'Custom development: {precio} per hour.',
      },
      nota: 'Prices exclude IGI ({igi}). What counts is the contract we sign with you.',
    },
    cierre: {
      titulo: 'Shall we look at it together?',
      texto: 'Tell us how you invoice today and we will show you the program with test data.',
    },
  },
  precios: {
    titulo: 'ERP-CRM and MUV pricing in Andorra, Spain and Europe',
    descripcion: 'Choose the country, modules and people and see the price of Synentor Suite ERP-CRM and MUV instantly. Excluding taxes and, in Andorra, with IGI too.',
    encabezado: 'Price your management software.',
    entrada: 'Choose the country, the modules and the number of people. The total appears instantly, excluding taxes; in Andorra, also with IGI.',
    configurador: {
      pais: 'Country',
      paises: { AD: 'Andorra', ES: 'Spain', PT: 'Portugal', FR: 'France', IT: 'Italy', DE: 'Germany', BE: 'Belgium', LU: 'Luxembourg', CH: 'Switzerland', UE: 'Another EU country', OTRO: 'Outside the EU and Switzerland' },
      modalidad: 'Where you want it',
      modalidadA: 'Installed at your company',
      modalidadB: 'Hosted by Synentor in Andorra (+{precio} a month)',
      pago: 'Payment',
      anual: 'Annual',
      mensual: 'Monthly (+{porcentaje})',
      suite: 'Synentor Suite ERP-CRM',
      paquete: 'Synentor Complete Package',
      paqueteTexto: 'Base, Purchasing, Sales and CRM, Tax and MUV: {precio} a month plus {usuario} per user, with a minimum of {usuarios}.',
      paqueteTitulo: 'Package',
      sinPaquete: 'No package: modules à la carte',
      paqueteGestion: 'Management Package',
      paqueteGestionTexto: 'Base, Purchasing, Sales and CRM and Tax, without MUV: {precio} a month plus {usuario} per user, with a minimum of {usuarios}.',
      paqueteMicro: 'Micro Package',
      paqueteMicroTexto: 'Base and Tax, for freelancers and micro-businesses: {precio} a month plus {usuario} per user.',
      paqueteObrador: 'Obrador Package',
      paqueteObradorTexto: 'Base, Purchasing, Products, POS and Human resources: {precio} a month plus {usuario} per user, with a minimum of {usuarios}; with purchase cost control, {conCostes}.',
      conObrador: 'With the Obrador Package',
      usuarios: 'Program users',
      usuariosMinimo: 'Minimum {n} users with this package.',
      empresa: 'Company {n}',
      principal: 'Main company',
      personas: 'Staff headcount',
      tiendas: 'Shops with POS',
      anadirEmpresa: 'Add a company',
      quitarEmpresa: 'Remove this company',
      menos: 'Fewer',
      mas: 'More',
      verResumen: 'See the quotation',
      alMes: 'a month',
      muvUsuarios: 'MUV users',
      anadidoPor: 'Added: required by another module',
      incluidoPaquete: 'Included in the package',
      estados: { disponible: 'Available', inminente: 'Coming very soon', a_medida: 'Bespoke' },
      lineas: {
        base: 'Synentor Base',
        paquete: 'Synentor Complete Package',
        'empresa-adicional': 'Additional company',
        personas: 'Staff headcount (Human resources)',
        'usuarios-adicionales': 'Users',
        'paquete-usuarios': 'Package users (ERP-CRM and MUV)',
        'paquete-gestion': 'Management Package',
        'paquete-micro': 'Micro Package',
        'paquete-obrador': 'Obrador Package',
        'paquete-obrador-costes': 'Obrador Package with purchase cost control',
        'tpv-tiendas': 'Additional POS shops',
        'modalidad-b': 'Hosting by Synentor',
        'muv-usuarios': 'MUV',
        'recargo-mensual': 'Monthly payment',
        'ajuste-pais': 'Country adjustment',
      },
      resumen: 'Your quotation',
      cuota: 'Monthly fee',
      sinImpuestos: 'excluding taxes',
      igi: 'IGI ({porcentaje})',
      total: 'Total per month',
      implantacion: 'Implementation, from {precio} (one-off payment)',
      avisos: {
        'impuestos-no-incluidos': 'Taxes not included (VAT, TVA or MwSt., depending on the country).',
        'cashdro-una-empresa': 'CashDro works for one company per installation.',
        'volumen-empresas': 'With more than {max} companies, volume pricing applies: we will prepare a proposal for you.',
        'modalidad-b-inminente': 'Hosting by Synentor is coming very soon.',
        'muv-a-medida': 'With more than {max} MUV users, bespoke.',
        'requiere-adaptacion': 'Some modules are not available today in your country: coming very soon or bespoke.',
        'pais-propuesta': 'Outside the EU and Switzerland, we send you a proposal with the contract and tax of your country.',
      },
      botonDemo: 'Request a demo',
      botonPropuesta: 'Request your proposal',
      botonPedido: 'Send my selection',
      pedidoNota: 'No payment on the website: we reply with the proposal and the contract in writing.',
      reiniciar: 'Start again',
      pedidoAsunto: 'Order request from the calculator',
      sinJs: 'The calculator needs JavaScript. See the tables below or write to us.',
    },
    pago: {
      titulo: 'Pay by card',
      boton: 'Pay by card: {importe}',
      primeroAnual: 'You now pay the annual fee: {importe}.',
      primeroMensual: 'You now pay the first month’s fee: {importe}.',
      conIgi: 'Andorran IGI included.',
      sinImpuesto: 'No tax: companies with a VAT number only (reverse charge).',
      implantacion: 'Implementation is not paid here: it goes with the quote.',
      noPagable: 'This selection needs a proposal: it cannot be paid on the website.',
      datos: 'Details of the paying company',
      empresa: 'Company name',
      nrt: 'Company NRT',
      nifIva: 'EU VAT number, with the country prefix (for example, ES)',
      correo: 'Email for the invoice',
      cuotas: 'Following payments',
      cuotaTarjeta: 'With the same card, on each due date',
      cuotaSepa: 'SEPA direct debit (we send you the mandate)',
      cuotaTransferencia: 'Bank transfer',
      condiciones: 'I have read the conditions on this page and the legal notice.',
      seguro: 'You type your card on the bank’s secure page (Redsys): Synentor never sees it.',
      ir: 'Go to the bank’s page',
      cancelar: 'Cancel',
      preparando: 'Preparing the payment…',
      eDatos: 'Check the details: company name, tax number, email and conditions.',
      ePropuesta: 'This selection cannot be paid on the website: ask for the proposal.',
      eApagado: 'Card payment is not available right now. Write to us.',
      eLimite: 'Too many attempts in a row. Try again in a minute.',
      eRed: 'We could not connect. Nothing has been charged; try again.',
      encargoTitulo: 'Pay an order',
      encargoTexto: 'If we have sent you a quote with a reference, you can pay it here by card.',
      referencia: 'Quote reference',
      importe: 'Amount in euros, taxes included',
      nifEncargo: 'Company NRT or VAT number',
      ok: 'The bank has accepted the payment. We will send you the invoice by email.',
      ko: 'The payment was not made and nothing has been charged. You can try again or write to us.',
    },
    tablas: {
      titulo: 'All prices',
      suite: 'Synentor Suite ERP-CRM',
      concepto: 'Item',
      precio: 'Price',
      alMes: '{precio} a month',
      porPersona: '+ per person on the payroll: {p1} for the first {h1}, {p2} up to {h2} and {p3} beyond that, counting the people of every company in the installation together',
      porTienda: '+ {precio} per shop from the second one',
      usuarioAdicional: 'Per user, from the first one',
      empresaAdicional: 'Additional company',
      empresaAdicionalPrecio: '{precio} a month + its modules at {porcentaje}',
      paquete: 'Synentor Complete Package',
      paqueteUsuario: 'Additional package user: {precio} a month',
      paqueteGestion: 'Management Package',
      paqueteMicro: 'Micro Package',
      sinIgi: 'Without IGI',
      conIgi: 'With Andorran IGI ({porcentaje})',
      paqueteObrador: 'Obrador Package',
      gestorias: 'Accountancy and Advisory Firms Package',
      gestoriasPrecio: '{precio} a month with {empresas} companies, plus {usuario} per user; {empresa} per additional company (up to {max}) and {nomina} per payslip',
      muv: 'MUV',
      consultoria: 'AI and sales consultancy',
      servicios: 'Energy, migrations, portal and websites',
      verServicios: 'Full details, in Services',
      implantacion: 'Implementation: {precio} per day',
      equipoIa: 'Private AI hardware (one-off payment)',
      equipoIaPrecio: 'From {precio}, indicative: the final price is in the quote, at the supplier’s price on the day',
      desde: 'From {precio}',
      iaPrivada: 'Private AI: upkeep of the hardware and the models',
      iaPrivadaPrecio: '{precio} per month per installation, with an AI hardware unit',
      vigilancia: 'Continuous monitoring of the installation (coming very soon)',
      vigilanciaPrecio: '{precio} per month per installation: serious issues flagged within {aviso} business hour, response within {respuesta} business hours and a monthly report, with no business data',
    },
    condiciones: {
      titulo: 'Terms',
      puntos: [
        'Annual payment: a 12-month commitment that renews automatically each year; to cancel, give notice 60 days before renewal. Monthly payment (+{recargo}): no minimum term, cancel with 30 days’ notice.',
        'At each annual renewal, the fee is updated by Andorra’s CPI for the previous 12 months, capped at {ipc}.',
        'Support and updates included.',
        'When you finish, we hand over the archive with your company’s data.',
        'Prices in euros, excluding taxes. In Andorra, IGI at {igi}.',
        'Monthly payment: {recargo} extra.',
      ],
    },
    comparacion: {
      titulo: 'How we compare',
      texto:
        'A cloud payroll program charges between {nominaMin} and {nominaMax} per person a month, plus a fixed fee. An international ERP, around {erp} per user a month. With Synentor you pay a fee per company and {usuario} per user.',
      fuente: 'Sources: the manufacturers’ official pricing pages, consulted on {fecha}.',
      grafico: {
        titulo: 'Example: a company of {personas} people and {usuarios} users, per month',
        synentor: 'Synentor: Base, Purchasing, HR, Tax, Products and POS',
        separado: 'Cloud payroll program + international ERP, bought separately',
        rango: 'from {min} to {max}',
        nota: 'Excluding taxes. Bought separately, neither handles Andorran payroll or CASS.',
      },
    },
    faq: {
      titulo: 'Frequently asked questions',
      preguntas: [
        {
          p: 'Which languages is the program available in?',
          r: 'Spanish and Catalan. Other languages are coming very soon, with adaptation tailored to the client.',
        },
        {
          p: 'Where is it installed?',
          r: 'At your company, on a server or a NAS: available today. Hosted by Synentor in Andorra: coming very soon.',
        },
        {
          p: 'Does my data go to the cloud?',
          r: 'Supplier invoices and employee documents are read by an AI that runs on a machine in your company. If any feature uses an external service, we tell you in the proposal.',
        },
        { p: 'Does it work in Spain?', r: 'Yes. Some modules are available today and others are coming very soon: the calculator tells you module by module.' },
        { p: 'Is there a minimum term?', r: 'Annual payment: a 12-month commitment that renews automatically each year; to cancel, give notice 60 days before renewal. Monthly payment (+20%): no minimum term, cancel with 30 days’ notice.' },
        { p: 'Who uses Synentor?', r: 'It began by running a bakery with shops in Andorra every day. And it is the program Synentor itself works with.' },
      ],
    },
  },
  legal: {
    actualizado: 'Last updated: {fecha}',
    enlaces: {
      privacidad: 'privacy policy',
      cookies: 'cookie policy',
    },
    aviso: {
      titulo: 'Legal notice · Synentor',
      encabezado: 'Legal notice',
      secciones: [
        {
          t: 'Who owns this website',
          p: [
            'This website, {web}, belongs to {razon}, an Andorran company with its registered office at {direccion}. NRT (Andorran tax number): {nrt}.',
            'For any question, write to us at {correo} or call us on {telefono}.',
          ],
        },
        {
          t: 'What this website is for',
          p: [
            'It provides information about our artificial intelligence and sales consultancy services and our software. Visiting it is free and you do not need to register.',
            'What the website says, including the prices and the calculator, is indicative information and not a binding offer. Prices are shown excluding taxes. We are only bound by the proposal we send you and the contract we sign with you in writing.',
            'Sending the form or a selection from the calculator does not create any contract. We may change the services, the prices and the content of the website at any time.',
          ],
        },
        {
          t: 'Synentor Facturación',
          p: [
            'Synentor Facturación is an online invoicing program by {razon}, accessed at {facturacion}. It is only sold to companies and professionals.',
            'Its use is governed by the general terms and the contract accepted when signing up, which prevail over this legal notice in everything they cover.',
            'It runs on Synentor’s own server in the Pyrenees, in Spain (European Union). How we process account data, including when you sign in with Google, is explained in the {privacidad}.',
            'The screenshots of the program shown on this website come from a demo, with made-up data.',
          ],
        },
        {
          t: 'How you may use it',
          p: [
            'Whoever uses the website is responsible for how they use it. It is not permitted to:',
          ],
          lista: [
            'use it against the law or against the rights of other people;',
            'try to get into its servers, change its configuration or get around its security measures;',
            'send through the form illegal or offensive content, advertising we have not asked for, or other people’s data without their permission;',
            'display it inside another website or copy it automatically.',
          ],
          despues: [
            'If someone does not comply with these conditions, we may block their access and claim compensation for any damage they cause.',
          ],
        },
        {
          t: 'Liability',
          p: [
            'The information on the website is general: it is not professional advice and does not replace a study of your case. We take care that it is correct, but it may contain errors or outdated data, which we correct as soon as we notice them.',
            'We do not guarantee that the website will always be available or free from errors, viruses or other harmful elements, although we take reasonable measures to prevent this. To the extent permitted by law, we are not liable for any damage arising from access to the website, its use or the inability to use it, or for decisions taken on the basis of its content.',
            'Nothing in this notice limits any liability that cannot be excluded by law. With a client, our liability is the one set out in their contract.',
          ],
        },
        {
          t: 'Links to other websites',
          p: [
            'The website links to pages of other companies and organisations. We do not control them and are not responsible for their content, and linking to them does not mean that we have any relationship with them. Please check their own terms.',
          ],
        },
        {
          t: 'Intellectual and industrial property',
          p: [
            'The Synentor brand and logo, and the texts, design, images and code of this website, belong to {razon} or to whoever has given us permission to use them. You may view them and save a copy for your personal use. For any other use (copying, publishing or modifying them, or using them for commercial purposes) you need our written permission.',
            'Using the website does not give you any licence over it, our brand or our software.',
          ],
        },
        {
          t: 'Personal data and cookies',
          p: [
            'How we process the data you give us is explained in the {privacidad}, and which cookies we use, in the {cookies}.',
          ],
        },
        {
          t: 'Languages',
          p: [
            'The website is available in Catalan, Spanish, English, French, Portuguese, Italian and German. If a translation does not say the same as the Catalan text, the Catalan text prevails.',
          ],
        },
        {
          t: 'Governing law and courts',
          p: [
            'This legal notice, the use of the website and any dispute that may arise are governed by the laws of the Principality of Andorra and shall be settled before the courts of the Principality of Andorra, waiving any other jurisdiction.',
            'If you use the website as a consumer and a mandatory rule gives you the right to go to the courts of your place of residence, that right is respected.',
          ],
        },
        {
          t: 'If a clause is not valid',
          p: [
            'If a court declares any part of this legal notice void or unenforceable, the rest remains in force. Not exercising a right at a given time does not mean that we waive it.',
          ],
        },
        {
          t: 'Changes',
          p: [
            'We may change this legal notice at any time. The version published when you use the website applies; the date at the top shows when it was last changed.',
          ],
        },
      ],
    },
    privacidad: {
      titulo: 'Privacy policy · Synentor',
      encabezado: 'Privacy policy',
      secciones: [
        {
          t: 'Who processes your data',
          p: [
            'The controller is {razon}, an Andorran company with its registered office at {direccion}. NRT (Andorran tax number): {nrt}. Email: {correo}. Telephone: {telefono}.',
            'We have not appointed a data protection officer: for any question about your data, write to us at {correo}.',
          ],
        },
        {
          t: 'What data we process, why and for how long',
          p: [
            'Only what is needed for each purpose:',
          ],
          lista: [
            'Contact form. Data: name, email, subject and message, and your company and telephone if you enter them. Purpose: to reply to you and, if you ask, to prepare a proposal for you. Legal basis: your consent, which you give by ticking the box, and, if you ask for a proposal, steps taken before entering into a contract. Retention: the message reaches us by email and the website does not store it; we keep it for {plazoContacto} from the last contact if you do not become a client and, if you do, for as long as the relationship lasts and for the periods required by law.',
            'Anti-bot check on the form (Cloudflare Turnstile). Data: your IP address and technical data from your browser. Purpose: to check that the form is sent by a person. Legal basis: our legitimate interest in protecting the website from abuse. We do not keep this data.',
            'Record of your cookie choice. Data: a random identifier that does not identify you, the version of the policy, what you decided and the date; never your IP address. Purpose: to be able to prove your consent. Legal basis: the obligation to be able to prove it. Retention: 12 months.',
            'Technical logs from our hosting (Cloudflare). Data: the IP address, the date and time, the page requested and any errors. Purpose: the security and proper functioning of the website. Legal basis: our legitimate interest. Retention: up to {plazoRegistros}.',
            'Visit statistics (Cloudflare Web Analytics) and our own count of actions: how many times a demonstration is requested, the calculator is used, a selection or the form is sent, and which campaign brought you here. No cookies and no data that identifies you: only aggregate figures, such as the pages viewed, the country or the type of browser. Our own count does not store the IP address or the browser.',
            'Cookies from other companies, only if you accept them: these are explained in the {cookies}.',
            // Solo con la agenda encendida (src/datos/agenda.ts): la política dice lo que la web hace.
            ...(AGENDA.activa ? ['Booking a demonstration. Data: name, email, your company if you enter it, and the time you choose. Purpose: to add the appointment to our Microsoft 365 calendar, to send you the invitation with the link to the Teams video call and to notify us by email. Legal basis: your consent, which you give by ticking the box. Retention: the same as for the form. The page only shows free times, never other people’s appointments, and uses the same anti-bot check.'] : []),
            'If you email or call us: your contact details and what you tell us, in order to reply to you, with the same legal basis and retention period as the form.',
          ],
        },
        {
          t: 'Synentor Facturación (the program)',
          p: [
            'If you use Synentor Facturación ({facturacion}), we also process your account data: name, email, company and permissions; your password, always encrypted; your two-factor settings; and the log of sign-ins and activity. Purpose: to give you access, protect the account and provide the contracted service. Legal basis: the contract. Period: for as long as the contract lasts and, afterwards, the periods required by law.',
            'Sign in with Google. If you choose it, Google confirms your email address to us and nothing else: we do not receive your Google password, your contacts or your files. Google is a United States company and processes that sign-in under its own privacy policy.',
            'The data your company enters in the program (customers, suppliers, invoices, payroll…) belongs to your company. We process it only on its behalf and under the contract, as data processors: we do not use it for anything else, we do not share it and we only access it with its permission.',
            'Where it is. On Synentor’s own server in the Pyrenees, in Spain (European Union), with encrypted backups; under the LQPD, the European Union offers an adequate level of protection. The connection arrives encrypted through Cloudflare, which protects and routes the traffic to our server. The program’s emails (alerts, invitations and passwords) are sent from our Microsoft 365 email; the invoices your company sends go out from the email account it sets up.',
            'The program’s AI, if you take its modules, runs on Synentor’s machines: to read documents we do not use any cloud AI service.',
            'The program uses a technical cookie to keep your session (and another, temporary one while you sign in with Google or connect your email) and stores your language, theme and whether the menu is collapsed in your browser. It uses no advertising or statistics cookies.',
          ],
        },
        {
          t: 'Who else sees your data',
          p: [
            'We do not sell or pass on your data. It is processed only by the providers that run the website and email on our behalf, and by public authorities when the law requires it:',
          ],
          tabla: 'proveedores',
        },
        {
          t: 'Data outside Andorra',
          p: [
            'Some of these providers are based in the United States or process data there. We choose providers that participate in the EU-U.S. Data Privacy Framework or that commit themselves contractually through standard contractual clauses. Even so, the United States does not offer the same level of protection as Andorra or the European Union, and its authorities could request access to that data.',
          ],
        },
        {
          t: 'Your rights',
          p: [
            'You may ask us for access to your data, and to rectify it, erase it, restrict its processing, take it with you (portability) or object to our processing it. You may also withdraw your consent whenever you wish, without this affecting what was done before.',
            'Write to us at {correo}. If we cannot tell that it is you, we will ask you for a document that identifies you, which we will use only for that purpose and then delete. We will reply within the period set by law.',
            'If you believe we have not handled your rights properly, you may lodge a complaint with the Agència Andorrana de Protecció de Dades (Andorran Data Protection Agency, APDA) at {apda}.',
          ],
        },
        {
          t: 'Security',
          p: [
            'We apply technical and organisational measures appropriate to the risk: an encrypted connection, access only for those who need it and providers with security guarantees. No system is infallible: if a breach affected your data, we would act as the law requires.',
          ],
        },
        {
          t: 'Minors',
          p: [
            'The website is intended for businesses and professionals. If you are under 16, do not send us any data without the permission of your father, your mother or your guardian.',
          ],
        },
        {
          t: 'Laws we apply',
          p: [
            'The Llei 29/2021, del 28 d’octubre, qualificada de protecció de dades personals (Andorran Qualified Law 29/2021 of 28 October on the protection of personal data, LQPD) and its implementing regulation. Andorra is not part of the European Union, but the European Commission recognises that its data protection is adequate (Decision 2010/625/EU).',
            'When we process data of people in the European Union because we offer them our services, we also apply the General Data Protection Regulation (GDPR).',
          ],
        },
        {
          t: 'Changes',
          p: [
            'We may change this policy; the published version, with its date, applies. If the change affects something you consented to, we will ask you again.',
          ],
        },
      ],
    },
    cookies: {
      titulo: 'Cookie policy · Synentor',
      encabezado: 'Cookie policy',
      ninguna: 'We do not use any at the moment. If we ever do, we will ask you first and they will appear here.',
      secciones: [
        {
          t: 'What they are',
          p: [
            'Cookies are small files that a website stores in your browser to remember something about your visit. Here we also use the word cookies for other ways of storing data in the browser, such as local storage.',
          ],
        },
        {
          t: 'The ones we always use',
          p: [
            'These are the ones essential for the website to work or to remember what you choose. They do not need your consent.',
          ],
          tabla: 'necesarias',
        },
        {
          t: 'Statistics without cookies',
          p: [
            'We count visits with Cloudflare Web Analytics and actions with our own count. Neither uses cookies or stores data that identifies you.',
          ],
        },
        {
          t: 'The ones we only use if you accept them',
          p: [
            'There are two types: statistics, to find out how the website is used and improve it, and advertising, to measure our ads and show you Synentor ads on other websites. Until you accept them, the website does not load these tools.',
          ],
          tabla: 'opcionales',
        },
        {
          t: 'Your choice',
          p: [
            'The first time, we ask you with a notice: you can accept them all, reject them all or choose. The three options are equally easy to reach and none is preselected.',
            'You can change your mind at any time with the “{boton}” button in the footer. If you withdraw your consent, we delete the cookies of those tools that are on our domain and the website stops loading them; the ones those companies place on their own domain you can delete from your browser.',
            'Your choice is valid for 12 months; after that we ask you again. We keep proof of it without your IP address, as explained in the {privacidad}.',
          ],
        },
        {
          t: 'From your browser',
          p: [
            'You can also block or delete cookies from your browser:',
          ],
          lista: [
            '{chrome}',
            '{firefox}',
            '{safari}',
            '{edge}',
          ],
        },
        {
          t: 'Review',
          p: [
            'We update this policy when the website’s tools change. The published version, with its date, applies.',
          ],
        },
      ],
    },
    tablas: {
      cookie: 'Cookie',
      titular: 'Set by',
      finalidad: 'Purpose',
      duracion: 'Duration',
      tipo: 'Type',
      propia: 'Our own',
      terceros: 'From another company',
      sesion: 'Until you close your browser',
      persistente: 'Until you delete it',
      fijaProveedor: 'Set by the provider',
      proveedor: 'Provider',
      para: 'Purpose',
      donde: 'Where it processes the data',
      garantia: 'Safeguard',
    },
    finalidades: {
      lang: 'Remember the language you choose.',
      consentimiento: 'Store your cookie choice.',
      franja: 'Avoid showing you the language notice again if you have closed it (local storage).',
      cfBm: 'Security: tell people apart from bots, only when Cloudflare needs to.',
      cfClearance: 'Security: remember that you have passed an anti-bot check, only if Cloudflare has asked you to take one.',
      gaUsuario: 'Tell visitors apart for statistics.',
      gaSesion: 'Keep the state of the visit for statistics.',
      clarityUsuario: 'Store the Clarity identifier and its preferences, for this website only.',
      claritySesion: 'Combine the pages of a single visit into one recording.',
      clarityPrimeraVez: 'Know when Clarity first saw this browser on any website that uses it.',
      msAnonchk: 'Internal Microsoft use relating to the MUID identifier; Clarity does not use it for advertising.',
      msMr: 'Know whether the MUID identifier needs to be renewed.',
      msMuid: 'Identify the browser on Microsoft sites.',
      msSm: 'Synchronise the MUID identifier across Microsoft domains.',
      metaFbp: 'Identify the browser to measure and show Meta ads.',
      metaFbc: 'Store the Meta ad through which you arrived.',
      metaFr: 'Show and measure Meta ads.',
      liFatId: 'Measure the results of LinkedIn ads.',
      liSugr: 'Match the visit with LinkedIn members for advertising.',
      liBcookie: 'Identify the browser to detect abuse.',
      liLidc: 'Choose the LinkedIn data centre.',
      liUserMatch: 'Synchronise identifiers for advertising.',
      liAnalyticsSync: 'Record when it was synchronised with the LinkedIn analytics cookie.',
      liLmsAds: 'Recognise LinkedIn members outside LinkedIn for advertising.',
      liLmsAnalytics: 'Recognise LinkedIn members outside LinkedIn for analytics.',
    },
    proveedores: {
      cloudflare: {
        para: 'Website hosting, anti-bot check on the form, record of consents, technical logs, cookie-free visit statistics and the count of actions. Also, the encrypted connection to Synentor Facturación.',
        donde: 'Its global network, headquartered in the United States. Consent records are stored in the European Union.',
        garantia: 'EU-U.S. Data Privacy Framework and standard contractual clauses.',
      },
      resend: {
        para: 'Sending the form message to our mailbox.',
        donde: 'United States.',
        garantia: 'Standard contractual clauses and EU-U.S. Data Privacy Framework.',
      },
      microsoft365: {
        para: `The company email, where we receive and keep messages. Also, the emails sent by Synentor Facturación (alerts, invitations and passwords).${AGENDA.activa ? ' Also, the calendar and video calls for demonstrations booked on the website.' : ''}`,
        donde: 'European Union (Microsoft’s European region). The company is based in the United States.',
        garantia: 'EU-U.S. Data Privacy Framework and standard contractual clauses.',
      },
      google: {
        para: 'Visit statistics (Google Analytics), if you accept them.',
        donde: 'United States and other countries.',
        garantia: 'EU-U.S. Data Privacy Framework and standard contractual clauses.',
      },
      clarity: {
        para: 'Seeing how the website is used (Microsoft Clarity), if you accept it.',
        donde: 'United States.',
        garantia: 'EU-U.S. Data Privacy Framework.',
      },
      meta: {
        para: 'Measuring and showing ads (Meta Pixel), if you accept it.',
        donde: 'Ireland and United States.',
        garantia: 'EU-U.S. Data Privacy Framework and standard contractual clauses.',
      },
      linkedin: {
        para: 'Measuring and showing ads (LinkedIn Insight Tag), if you accept it.',
        donde: 'United States.',
        garantia: 'EU-U.S. Data Privacy Framework and standard contractual clauses.',
      },
    },
  },
};
