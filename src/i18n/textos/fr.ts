// Textos en francés de Francia. Mismas claves que el catalán (lo comprueba pruebas/textos.test.ts). Traducción de Claude, pendiente de una lectura nativa (diseño §3).
import { AGENDA } from '../../datos/agenda';
import type { Textos } from './ca';

export const fr: Textos = {
  meta: {
    marca: 'Synentor',
    lema: 'Votre entreprise, connectée.',
    descripcion:
      'Conseil en IA et en ventes avec un logiciel propre conçu en Andorre : Synentor Suite ERP-CRM multi-entreprises, MUV et projets d’IA sur mesure.',
  },
  nav: {
    inicio: 'Accueil',
    servicios: 'Services',
    facturacion: 'Facturation',
    precios: 'Tarifs',
    contacto: 'Contact',
    demo: 'Demandez une démonstration',
    entrar: 'Se connecter',
    idioma: 'Langue',
    menu: 'Menu',
    saltar: 'Aller au contenu',
  },
  franjaIdioma: {
    idioma: 'français',
    texto: 'Souhaitez-vous voir cette page en {idioma} ?',
    aceptar: 'Oui, changer',
    cerrar: 'Non, merci',
  },
  pie: {
    empresa: 'Entreprise',
    legal: 'Mentions légales',
    avisoLegal: 'Mentions légales',
    privacidad: 'Confidentialité',
    cookies: 'Cookies',
    estadisticas: 'Statistiques de visites sans cookies (Cloudflare Web Analytics).',
    linkedin: 'Synentor sur LinkedIn (s’ouvre dans un nouvel onglet)',
  },
  cookiesAviso: {
    titulo: 'Cookies',
    aviso: '{empresas} utilisent des cookies pour {finalidades}. Ils ne sont activés que si vous les acceptez. Vous pouvez les refuser ou les choisir, et changer d’avis à tout moment avec le bouton des cookies. Les données peuvent sortir d’Andorre et de l’Union européenne.',
    y: ' et ',
    politica: 'Politique de cookies',
    aceptar: 'Tout accepter',
    rechazar: 'Tout refuser',
    configurar: 'Personnaliser',
    guardar: 'Enregistrer mon choix',
    siempre: 'Toujours actifs',
    flotante: 'Paramètres des cookies',
    necesarias: { nombre: 'Nécessaires', texto: 'La langue que vous choisissez (cookie « lang », 1 an), votre choix sur les cookies (« synentor_consentimiento », 12 mois) et la vérification anti-robots du formulaire de contact (Cloudflare). Ils ne peuvent pas être désactivés.' },
    estadisticas: { nombre: 'Statistiques', texto: 'Les pages visitées et la navigation, pour améliorer le site. Clarity enregistre la session en masquant ce qui est saisi.', finalidad: 'mesurer les visites' },
    publicidad: { nombre: 'Publicité', texto: 'Pour montrer des annonces de Synentor aux personnes qui ont déjà visité le site et savoir si elles fonctionnent.', finalidad: 'vous montrer des annonces de Synentor sur d’autres sites' },
    herramientas: {
      ga4: 'Google Analytics (Google) : cookies « _ga », jusqu’à 13 mois.',
      clarity: 'Microsoft Clarity (Microsoft) : cookie « _clck », 1 an, et « _clsk », 1 jour.',
      metaPixel: 'Pixel Meta (Meta Platforms) : cookie « _fbp », 90 jours, et ceux de Meta sur son domaine.',
      linkedin: 'LinkedIn Insight Tag (LinkedIn) : cookies de LinkedIn sur son domaine, jusqu’à 1 an.',
    },
  },
  estados: {
    disponible: 'Disponible',
    inminente: 'En développement imminent',
    a_medida: 'Sur mesure',
    inminenteLargo: 'En développement imminent et adaptation sur mesure au client',
  },
  inicio: {
    titulo: 'Conseil en IA et ERP-CRM : Andorre, Espagne et Europe',
    descripcion:
      'ERP-CRM multi-entreprises conçu en Andorre, MUV et conseil en IA et en ventes pour l’Andorre, l’Espagne et l’Europe. Voyez ce qui est disponible chez vous.',
    portada: {
      antetitulo: 'Conseil en IA et en ventes · Logiciel propre conçu en Andorre',
      titulo: 'Votre entreprise, connectée.',
      subtitulo:
        'Comptabilité, paie, achats, ventes et démarches au même endroit. Avec une IA qui prend en charge le travail répétitif et un conseil qui vous accompagne.',
      botonDemo: 'Demandez une démonstration',
      botonPrecio: 'Calculez votre prix',
      nota: 'À partir de {base} par mois par entreprise · {usuario} par utilisateur · hors taxes',
      animacion: { pausa: 'Mettre l’animation en pause', reanuda: 'Reprendre l’animation' },
      nodos: { compras: 'Achats', ventas: 'Ventes et CRM', rrhh: 'RH', contabilidad: 'Comptabilité', bancos: 'Banques', muv: 'MUV' },
    },
    problema: {
      titulo: 'Trop de logiciels. Trop de feuilles de calcul. Trop de travail répété.',
      puntos: [
        'Des factures que quelqu’un doit saisir une à une.',
        'Une paie et une CASS qui dépendent d’une seule personne.',
        'Des banques qui ne concordent qu’en fin de mois.',
        'Des lois qui changent au BOPA sans que vous le sachiez.',
      ],
      cierre: 'Synentor réunit tout au même endroit et fait à votre place le travail qui se répète.',
    },
    pilares: {
      titulo: 'Trois façons de faire grandir votre entreprise',
      suite: {
        titulo: 'Synentor Suite ERP-CRM',
        texto:
          'La gestion complète de l’entreprise, conçue pour l’Andorre : comptabilité selon le plan andorran, trésorerie, achats, ventes et CRM, ressources humaines, fiscalité et juridique.',
      },
      muv: {
        titulo: 'MUV',
        texto:
          'Le cerveau opérationnel de l’entreprise : cartes de connaissances, tâches avec responsables, échéances et dépendances, et une IA privée qui fonctionne dans vos bureaux.',
      },
      consultoria: {
        titulo: 'Conseil en IA et en ventes',
        texto: 'Diagnostic, formation, assistants et automatisations. Et des projets d’IA sur mesure, selon votre budget.',
      },
      mas: 'Découvrir',
    },
    ciberseguridad: {
      etiqueta: 'Bientôt disponible',
      titulo: 'La cybersécurité, dans votre programme',
      texto: 'Mots de passe divulgués, accès inhabituels, exercices de faux e-mails et incidents avec leurs délais légaux. Et la cryptographie post-quantique, en développement.',
      mas: 'Voir ce que vous y gagnez',
    },
    rrhh: {
      titulo: 'Les ressources humaines de l’Andorre, pour de vrai.',
      texto:
        'Dossier du salarié, contrats, affiliation à la CASS, paie et IRPF andorran, congés, horaires, pointage avec portail du salarié et soldes de tout compte. Le tout relié à la comptabilité.',
      puntos: [
        'Les documents des personnes sont lus par une IA qui fonctionne dans vos locaux.',
        'Lecture des pièces d’identité pour remplir le dossier en quelques secondes.',
        'Chaque modification est enregistrée.',
      ],
      espana:
        'En Espagne : paie et lecture des conventions collectives du registre officiel (REGCON et BOE), en développement imminent et adaptation sur mesure au client.',
      dato:
        'Dans l’atelier où il est né, dès le deuxième mois, près de 8 personnes sur 10 ayant travaillé le mois entier pointaient déjà depuis le portail du salarié.',
      cifra: {
        etiqueta: 'pointaient depuis le portail du salarié',
        texto: '{fichan} des {total} personnes ayant travaillé le mois entier ({mes}), dans l’atelier où est né Synentor.',
        fuente: 'Donnée mesurée : comptage dans la base du programme, sans données personnelles.',
      },
    },
    multiempresa: {
      titulo: 'Beaucoup d’entreprises. Une seule installation.',
      texto:
        'Chaque entreprise est isolée des autres, avec ses utilisateurs et ses droits. Idéal pour les groupes et les cabinets : vous changez d’entreprise en un instant.',
      puntos: ['Vous payez par entreprise et par utilisateur, pas pour chaque personne de l’effectif.', '{usuario} par utilisateur et par mois, dès le premier.', 'Entreprise supplémentaire : {empresaAdicional} par mois.'],
    },
    ia: {
      titulo: 'Votre IA, chez vous.',
      texto:
        'Les factures des fournisseurs et les documents des personnes sont lus par une IA qui fonctionne sur un équipement de votre entreprise. Ces documents ne partent pas dans le cloud.',
    },
    compras: {
      titulo: 'Les factures se lisent toutes seules.',
      texto:
        'Envoyez-les par e-mail ou déposez-les dans un dossier : Synentor les lit, crée le fournisseur si nécessaire et prépare le brouillon, qu’il ne vous reste plus qu’à vérifier.',
      pasos: ['Facture par e-mail', 'L’IA la lit', 'Brouillon à vérifier', 'Comptabilisée'],
    },
    bancos: {
      titulo: 'Toutes les banques, rapprochées.',
      texto: 'Norma 43, OFX, MT940, CAMT.053, CSV ou Excel : Synentor lit le relevé et vous propose le rapprochement.',
      pasos: ['Relevé bancaire', 'Mouvements lus', 'Rapprochement proposé', 'Vous le confirmez'],
    },
    juridico: {
      titulo: 'La loi andorrane, sous surveillance.',
      texto:
        'Veille du BOPA, démarches officielles avec leurs délais, assemblées d’associés et prévention du blanchiment pour les assujettis.',
    },
    historia: {
      titulo: 'Né au cœur d’une entreprise réelle.',
      texto:
        'Synentor n’est pas une maquette : il est né en gérant chaque jour une entreprise andorrane, un atelier avec des boutiques. Chaque écran a été conçu pour résoudre un vrai problème.',
      fundador: {
        titulo: '37 ans d’expérience dans la banque.',
        texto: 'Le fondateur de Synentor a travaillé 37 ans dans le secteur bancaire. Aujourd’hui, il met cette expérience au service de votre entreprise.',
      },
    },
    precio: {
      titulo: 'Un prix clair, sans surprise.',
      texto: 'Choisissez les modules dont vous avez besoin et voyez le total à l’instant. Ceux qui vont ensemble s’ajoutent automatiquement.',
      boton: 'Calculez votre prix',
    },
    final: {
      titulo: 'Parlons de votre entreprise.',
      texto: 'Nous vous présentons Synentor avec des cas proches du vôtre et nous vous disons, sans engagement, par où nous commencerions.',
      boton: 'Demandez une démonstration',
    },
  },
  contacto: {
    titulo: 'Contact : demandez une démonstration · Synentor',
    descripcion: 'Écrivez-nous et nous vous répondons sous un jour ouvré, du lundi au vendredi de 9 h 00 à 18 h 00. Nous sommes à Escaldes-Engordany (Andorre).',
    encabezado: 'Parlons-nous.',
    entrada: 'Dites-nous ce dont vous avez besoin. Nous vous répondons sous un jour ouvré, du lundi au vendredi de 9 h 00 à 18 h 00 (heure d’Andorre).',
    datos: 'Coordonnées',
    correo: 'E-mail',
    telefono: 'Téléphone',
    direccion: 'Adresse',
    horario: 'Horaires',
    horarioTexto: 'Du lundi au vendredi, de 9 h 00 à 18 h 00 (heure d’Andorre)',
    despues: {
      titulo: 'Et ensuite',
      pasos: [
        'Nous recevons votre message sur l’adresse e-mail de l’entreprise.',
        'Nous vous répondons sous un jour ouvré.',
        'Si vous le souhaitez, nous vous préparons une proposition écrite.',
      ],
    },
    formulario: {
      titulo: 'Envoyez-nous un message',
      nombre: 'Nom',
      correo: 'Adresse e-mail',
      empresa: 'Entreprise',
      telefono: 'Téléphone',
      asunto: 'Objet',
      asuntos: {
        informacion: 'Informations générales',
        demostracion: 'Demander une démonstration',
        facturacion: 'Synentor Facturación : informations ou démo',
        pedido: 'Demande de commande',
        centralita: 'Standard téléphonique avec IA pour cabinets médicaux',
        precios: 'Tarifs et devis',
        consultoria: 'Conseil en IA et en ventes',
        muv: 'MUV',
        web: 'Création de sites web',
        gestorias: 'Pack pour cabinets comptables et de gestion',
        otro: 'Autre',
      },
      mensaje: 'Message',
      consentimiento: 'J’ai lu la {politica} et j’accepte que ces données soient utilisées pour me répondre.',
      politica: 'politique de confidentialité',
      obligatorio: 'obligatoire',
      enviar: 'Envoyer le message',
      enviando: 'Envoi en cours…',
      contador: '{n} sur {max}',
      ok: 'Envoyé. Nous vous répondrons sous un jour ouvré.',
      errores: {
        datos: 'Vérifiez les champs signalés : une information manque ou n’est pas valide.',
        robot: 'Nous n’avons pas pu vérifier que vous n’êtes pas un robot. Veuillez réessayer.',
        envio: 'L’envoi n’a pas pu être effectué pour le moment.',
        red: 'Pas de connexion.',
      },
      alternativa: 'Écrivez-nous directement à {correo}.',
      sinJs: 'Si le formulaire ne fonctionne pas, écrivez-nous à {correo}.',
    },
  },
  servicios: {
    titulo: 'ERP-CRM, IA et sites web : Andorre, Espagne et Europe',
    descripcion:
      'Synentor Suite ERP-CRM module par module et ce qui est disponible en Andorre, en Espagne et en Europe. MUV, conseil en IA et en ventes, énergie et sites web.',
    encabezado: 'Logiciel de gestion, IA et sites web, sans petits caractères.',
    entrada:
      'Logiciel propre et conseil. Pour chaque module, nous vous disons s’il fonctionne aujourd’hui dans votre pays, s’il est en développement imminent ou s’il s’adapte sur mesure.',
    columnas: { andorra: 'Andorre', espana: 'Espagne', otros: 'Portugal, France, Italie et Allemagne' },
    suite: {
      titulo: 'Synentor Suite ERP-CRM',
      texto: 'La gestion de l’entreprise au même endroit. Vous payez par entreprise et pour les modules que vous utilisez.',
      requiere: 'Nécessite {modulo}',
      idiomaPrograma:
        'Les écrans du programme sont en castillan et en catalan. Les autres langues sont en développement imminent et adaptation sur mesure au client.',
    },
    modulos: {
      base: {
        nombre: 'Synentor Base',
        texto:
          'Le moteur multi-entreprises : utilisateurs et droits, sauvegardes, IA locale, point d’entrée unique des documents, données de référence, fiche d’entreprise et registre des actes, comptabilité selon le plan andorran, trésorerie et rapprochement bancaire, tableau de bord et rapports.',
      },
      compras: {
        nombre: 'Achats intelligents',
        texto:
          'Les factures des fournisseurs arrivent par e-mail ou dans un dossier et se lisent toutes seules : création du fournisseur si nécessaire et brouillon à vérifier.',
      },
      ventas_crm: {
        nombre: 'Ventes et CRM',
        texto: 'Clients, projets, contacts, carte commerciale et registre des factures émises avec l’IGI.',
      },
      rrhh: {
        nombre: 'Ressources humaines et paie',
        texto:
          'Dossier du salarié, contrats, affiliation à la CASS, paie et IRPF andorran, congés, horaires, pointage, portail du salarié et soldes de tout compte.',
      },
      fiscal: { nombre: 'Fiscalité', texto: 'IGI, impôt sur les sociétés, déclarations et formulaires de la DTF. Fonctionne avec la seule Base ; avec Achats et Ventes, l’IGI est rapproché des factures.' },
      juridico: {
        nombre: 'Juridique et démarches',
        texto: 'Veille du BOPA, démarches officielles avec leurs délais, dossiers et assemblées d’associés. Le registre des actes de société fait partie de la Base.',
      },
      pbc: {
        nombre: 'Prévention du blanchiment',
        texto: 'Le dossier de chaque client pour les assujettis : questionnaires, modèle de risque, décisions et communications à la UIFAND.',
      },
      productos: { nombre: 'Produits, fiches de coût et stock', texto: 'Produits, recettes avec leur coût et stock.' },
      costes: {
        nombre: 'Contrôle des coûts d’achat',
        texto: 'Comparateur de prix par fournisseur et par article, contrôle des commandes et alertes en cas de hausse. Avec les recettes, le coût de chacune ; avec le TPV, la consommation théorique et la marge par pièce.',
      },
      tpv: {
        nombre: 'Caisse et TPV',
        texto: 'Les ventes du TPV HIOPOS et la caisse CashDro, chaque jour dans la comptabilité. CashDro, dans une seule entreprise par installation.',
      },
      electrica: {
        nombre: 'C. Eléctrica',
        texto:
          'Pour les conseillers en énergie : dossiers, clients, points de fourniture et CUPS, factures avec leur PDF, contrats et échéances, comparaison avec votre catalogue de tarifs, rapport et proposition en PDF, suivi des économies et portail client. Marché espagnol de l’électricité, tarifs jusqu’à 3 périodes.',
      },
    },
    costes: {
      titulo: 'Contrôle des coûts d’achat',
      texto: 'Chaque facture et chaque bon de livraison qui arrivent dans Achats deviennent des informations pour mieux acheter. {precio} par mois, en complément d’Achats.',
      puntos: [
        'Comparateur de prix : chaque ligne est ramenée à un prix au kilo, au litre ou à l’unité et, pour chaque article, vous voyez quel fournisseur revient le moins cher et combien vous auriez économisé. Chaque montant ouvre sa facture d’origine.',
        'Panier d’achat : prépare des commandes en brouillon pour le fournisseur le moins cher.',
        'Historique des prix payés, offres tarifaires des fournisseurs et prix suspects.',
        'Remises de chaque fournisseur et contrôle des commandes : ce qui a été commandé, reçu et facturé, comparé au prix promis.',
        'Alertes sur le tableau de bord lorsqu’un fournisseur augmente le prix d’un article de 8 % ou plus, lorsque vous payez un fournisseur plus cher qu’un autre pour le même article ou lorsqu’une facture dépasse le prix de la commande.',
      ],
      condicionesTitulo: 'Avec recettes et TPV',
      condiciones: [
        'Avec les recettes (module Produits) : le coût à jour de chaque recette aux derniers prix payés.',
        'Avec les recettes et le TPV connecté (aujourd’hui, HIOPOS) : la consommation théorique comparée aux achats et la marge par pièce.',
      ],
      nota: 'Chaque libellé du fournisseur est associé une seule fois à son article. Les alertes s’affichent sur le tableau de bord ; elles ne sont pas envoyées par e-mail.',
      enlace: 'Ajoutez-le dans le calculateur',
    },
    gestorias: {
      titulo: 'Pack Cabinets comptables et de gestion',
      estado: 'Disponible en Andorre ; dans les autres pays, sur mesure',
      texto: 'Pour les cabinets qui tiennent la comptabilité, la fiscalité et la paie des entreprises de leurs clients, le tout dans une seule installation.',
      precio: '{precio} par mois',
      puntos: [
        'Comprend Comptabilité, Achats avec lecture des factures, Ventes, Fiscalité et Paie.',
        '{empresas} entreprises clientes incluses.',
        'Entreprise cliente supplémentaire : {empresa} par mois, jusqu’à {max} entreprises.',
        'Paie : {nomina} par personne et par mois.',
        'Chaque utilisateur du cabinet : {usuario} par mois.',
        'Au-delà de {max} entreprises, sur proposition.',
      ],
      ejemplo: 'Exemple : {empresasEj} entreprises, {personasEj} personnes et {usuariosEj} utilisateurs, {totalEj} par mois.',
      condiciones: 'Réservé aux cabinets professionnels qui gèrent les entreprises de leurs clients. Pour Andorre ; dans les autres pays, sur mesure. Hors taxes, paiement annuel.',
      boton: 'Demandez une proposition',
    },
    muv: {
      titulo: 'MUV',
      texto:
        'Le cerveau opérationnel de l’entreprise : cartes de connaissances, tâches avec responsables, échéances et dépendances, et une IA privée qui fonctionne dans vos bureaux.',
      plazos:
        'Il calcule les délais procéduraux et administratifs d’Espagne et d’Andorre avec leurs calendriers officiels et les transforme en tâches de la carte. Si la règle admet deux lectures, il montre les deux et retient la date la plus précoce, et il prévient si le calendrier de l’année n’a pas encore été publié.',
      familyOffices:
        'Aussi pour les family offices : la carte de chaque famille en un seul endroit, avec son patrimoine, ses sociétés, ses documents, ses décisions et ce qui arrive à échéance. Il propose cinq modèles de départ : carte patrimoniale, gouvernance familiale et succession, opération d’investissement, obligations et échéances, et accueil d’une nouvelle famille. Il n’évalue pas les portefeuilles et ne se connecte pas aux banques.',
      precio: 'Licence par utilisateur et par mois, en paiement annuel, dès le premier utilisateur : du 1er au {hasta1}e, {precio1} ; du {desde2}e au {hasta2}e, {precio2} ; du {desde3}e au {hasta3}e, {precio3}. Au-delà de {max} utilisateurs, sur mesure.',
      equipos: 'Équipements recommandés (paiement unique, prix indicatif) : Basique, à partir de {basico} : ne fait pas tourner l’IA qui rédige. Complet, à partir de {completo} : doté d’une carte graphique, il fait tourner toute l’IA. Le prix final figure dans le devis, au prix du fournisseur du jour : la mémoire et les cartes graphiques augmentent.',
      enDesarrollo: 'Pas encore d’application mobile : en développement.',
    },
    consultoria: {
      titulo: 'Conseil en IA et en ventes',
      texto:
        'Nous sommes un cabinet de conseil en IA et en ventes. Diagnostic, formation, assistants, automatisations et projets d’IA sur mesure, selon votre budget.',
      categorias: {
        estrategia: 'Stratégie et diagnostic',
        formacion: 'Formation',
        asistentes: 'Assistants et service client',
        automatizacion: 'Automatisation des processus',
        documentos: 'Documents et connaissances',
        datos: 'Données, analyse et prévision',
        medida: 'Développement sur mesure',
        cumplimiento: 'Conformité et gouvernance',
        soporte: 'Support et maintenance',
      },
      desde: 'à partir de {precio}',
      cuota: 'et à partir de {cuota} par mois',
      nota: 'Tarifs pour une microentreprise, hors taxes (catalogue du {fecha}). Pour les entreprises plus grandes, selon la proposition.',
      medida: 'Projets d’IA sur mesure : nous établissons le devis.',
    },
    energia: {
      titulo: 'Énergie',
      texto: 'Nous vous aidons à payer moins d’électricité et à savoir où chaque kilowatt est consommé.',
      particulares: {
        titulo: 'Étude de facture pour particuliers',
        texto: 'Nous examinons votre facture et la puissance souscrite pour {precio}. Nous vous remboursons si nous ne trouvons pas une économie d’au moins {precio} par an.',
      },
      empresas: {
        titulo: 'Entreprises (Espagne)',
        texto:
          '{precio} par point de fourniture, ou au succès : {porcentaje} de l’économie constatée sur les 12 premiers mois. Sans économie, nous ne facturons rien. Tarifs à 6 périodes, hôpitaux et promoteurs : sur mesure.',
      },
      comisiones: 'Aujourd’hui, nous ne percevons aucune commission d’aucun fournisseur d’énergie : nous vous recommandons ce qui vous convient.',
      monitorizacion: {
        titulo: 'Suivi avec Home Assistant et Grafana',
        texto: 'Nous mesurons la consommation de chaque tableau électrique et vous la consultez sur un tableau de bord. Les données restent sur un équipement dans votre bâtiment.',
        vivienda: 'Logement ou petit commerce (1 tableau)',
        pyme: 'PME ou commerce (jusqu’à 6 tableaux)',
        edificio: 'Immeuble, hôtel ou promoteur',
        granConsumidor: 'Hôpital ou gros consommateur',
        instalacionDesde: 'Installation à partir de {precio}',
        instalacionMedida: 'Installation sur mesure',
        cuota: '{precio} par mois',
        cuotaDesde: 'à partir de {precio} par mois',
        incluye: 'L’installation comprend les compteurs de ces points. L’abonnement comprend la maintenance, les sauvegardes, les mises à jour et un rapport mensuel.',
      },
      programa: 'Vous êtes conseiller en énergie ? Découvrez C. Eléctrica, dans la Suite.',
    },
    migracion: {
      titulo: 'Migration et cohabitation',
      texto: 'Nous reprenons vos données de l’ancien programme. Nous ne vous promettons que ce qui s’importe réellement aujourd’hui.',
      arranque: {
        nombre: 'Démarrage',
        texto: 'Fournisseurs, salariés, produits et contacts depuis CSV ou Excel ; relevés de n’importe quelle banque (Norma 43, Excel, OFX, QIF, MT940, CAMT.053).',
        precio: '{precio}',
      },
      contabilidad: {
        nombre: 'Comptabilité antérieure (Andorre)',
        texto: 'Journal, grands livres et balance, vérifiés et intégrés ; états du 805-B ; registre des factures émises ; factures fournisseurs en PDF.',
        precio: '{precio} le premier exercice et {adicional} par exercice supplémentaire',
      },
      personal: {
        nombre: 'Personnel (Andorre)',
        texto: 'Historique des bulletins de paie, cotisations à la CASS, congés et heures.',
        precio: '{precio} jusqu’à {personas} personnes',
      },
      aMedida:
        'Le reste (clients, encaissements et paiements en attente, stock initial, immobilisations, connexion directe avec d’autres programmes) : sur mesure.',
      garantia:
        'Garantie : si la migration souscrite n’est pas opérationnelle dans les {dias} jours suivant la remise de toutes vos données, le premier mois d’abonnement est gratuit.',
      convivencia: {
        titulo: 'Cohabitation avec votre programme',
        texto:
          'Si vous souhaitez conserver votre programme un certain temps, nous chargeons chaque mois ce qu’il exporte : {puesta} de mise en service et {cuota} par mois, jusqu’à {cargas} chargements par mois. Une connexion directe, sur mesure.',
      },
    },
    portal: {
      titulo: 'Portail du salarié',
      texto: 'Bulletins de paie, documents, congés, demandes, pointage, profil et attestations, depuis n’importe quel navigateur.',
      dato:
        'Dans l’atelier où il est né, dès le deuxième mois, près de 8 personnes sur 10 ayant travaillé le mois entier pointaient déjà depuis le portail. Sans papier et sans aucun pointage à la main.',
      precio:
        'Seul, sans le reste du programme : {cuota} par mois jusqu’à {personas} personnes, {adicional} par personne supplémentaire et {implantacion} de mise en place.',
      incluido: 'Avec Ressources humaines, il est déjà inclus.',
    },
    webs: {
      titulo: 'Sites web',
      texto: 'Des sites rapides, en plusieurs langues, avec un formulaire qui envoie réellement et des statistiques sans cookies. Ce site a été conçu ainsi.',
      esencial: { nombre: 'Web Essentiel', texto: 'Une page de présentation, en 1 ou 2 langues.' },
      profesional: { nombre: 'Web Professionnel', texto: 'Jusqu’à 6 pages, 3 langues et référencement de base.' },
      premium: {
        nombre: 'Web Premium',
        texto: 'Jusqu’à 12 pages, jusqu’à 7 langues, identité de marque et un calculateur ou configurateur sur mesure.',
      },
      desde: 'à partir de {precio}',
      tienda: 'Boutique en ligne : sur mesure, sur devis.',
      extras: 'Page supplémentaire, {pagina} ; langue supplémentaire, {idioma} (la relecture native en sus).',
      mantenimiento: 'Maintenance : {basico} par mois (1 heure de modifications) ou {plus} par mois (3 heures et rapport mensuel des visites).',
    },
    ciberseguridad: {
      etiqueta: 'Bientôt disponible',
      titulo: 'Cybersécurité : Synentor Escudo',
      texto: 'La sécurité de votre entreprise, dans le programme avec lequel vous la gérez. Quels équipements et comptes vous avez, ce qui ne va pas et ce qu’il faut faire, expliqué simplement.',
      ventajasTitulo: 'Ce que vous y gagnez',
      ventajas: [
        { titulo: 'Rien à installer sur les postes', texto: 'Le module utilise ce que Synentor sait déjà : comptes, double authentification, accès et sauvegardes. Vous notez le reste dans un inventaire simple.' },
        { titulo: 'Mots de passe divulgués', texto: 'Vérifiez si un mot de passe figure dans des fuites connues sans l’envoyer : il ne quitte pas votre navigateur.' },
        { titulo: 'Accès inhabituels', texto: 'Une alerte quand quelqu’un entre dans Synentor depuis un réseau ou un appareil nouveau, ou en dehors des horaires.' },
        { titulo: 'Une équipe qui ne se fait pas piéger', texto: 'Des exercices de faux e-mails et un cours pour ceux qui cliquent sur le lien. Les résultats sont présentés dans leur ensemble.' },
        { titulo: 'Des incidents avec les délais sous les yeux', texto: 'Un guide pas à pas et un compte à rebours pour prévenir l’autorité : 24 heures, 72 heures et un mois, selon la loi andorrane (Llei 22/2022) et la directive européenne NIS2.' },
        { titulo: 'Des preuves pour qui les demande', texto: 'Un PDF avec ce que vous respectez et ce qui manque, pour votre assureur ou vos clients. Ce qui est inconnu apparaît comme « sans données », jamais comme conforme.' },
      ],
      nota: 'Il ne remplace pas l’antivirus, et le PDF n’est pas un certificat.',
      boton: 'Prévenez-moi dès qu’il est disponible',
      poscuantica: {
        etiqueta: 'En développement',
        titulo: 'Cryptographie post-quantique : protégés demain aussi.',
        texto: 'Les ordinateurs quantiques pourront casser une partie du chiffrement que tout le monde utilise aujourd’hui. La cryptographie post-quantique utilise des algorithmes conçus pour leur résister, et nous la préparons pour le module de Cybersécurité.',
        puntos: [
          { titulo: 'Pourquoi maintenant', texto: 'Des données chiffrées volées aujourd’hui peuvent être conservées puis déchiffrées dans quelques années. Attendre que le problème arrive, c’est arriver trop tard.' },
          { titulo: 'Avec des normes publiques', texto: 'Nous partons des algorithmes publiés en 2024 par le NIST, l’institut de normalisation des États-Unis (FIPS 203 et FIPS 204). Aucun chiffrement maison.' },
          { titulo: 'D’abord, ce qui doit durer', texto: 'La priorité va aux informations qui doivent rester protégées pendant de longues années : contrats, bulletins de paie et livres comptables.' },
        ],
        nota: 'Synentor ne l’inclut pas encore. Nous le dirons ici quand elle fonctionnera.',
      },
    },
    centralita: {
      titulo: 'Standard téléphonique avec IA pour cabinets médicaux',
      etiqueta: 'Prochainement',
      texto:
        'Un standard qui répond aux appels des patients 24 heures sur 24 : réservations, annulations et changements de rendez-vous, liste d’attente et rappels. Il indique toujours au patient qu’il parle à une IA. Pour les cabinets médicaux et les cliniques dentaires d’Andorre et d’Espagne.',
      boton: 'Je souhaite en savoir plus',
    },
    implantacion: {
      titulo: 'Mise en place et support',
      texto: 'Nous installons, configurons, chargeons les données et formons votre équipe : {jornada} la journée ; la Suite, à partir de {minimo} journées.',
      soporte: 'Support par e-mail et par téléphone, du lundi au vendredi de 9 h 00 à 18 h 00 (heure d’Andorre), avec réponse sous un jour ouvré. Avec la Suite, {horas} heures de support par mois incluses (non cumulables) ; chaque heure en plus, {hora} hors taxes.',
    },
  },
  facturacion: {
    titulo: 'Logiciel de facturation pour Andorre avec IGI · Synentor',
    descripcion:
      'Facturation en ligne pour indépendants, PME et entreprises d’Andorre : factures avec IGI, devis, encaissements, achats, banques et rapports.',
    antetitulo: 'Synentor Facturación',
    encabezado: 'Facturer en Andorre, sans vous compliquer la vie.',
    entrada:
      'Un logiciel de facturation en ligne, pensé pour l’IGI et le NRT : factures, devis, encaissements, achats, banques et rapports, depuis n’importe quel navigateur.',
    solicitar: 'Demander des informations ou une démo',
    entrar: 'Se connecter',
    entrarNota: 'Déjà client ? Connectez-vous sur {url}.',
    sinDemo: 'La démonstration, c’est nous qui vous la faisons : il n’y a pas de démo ouverte au public.',
    paraQuien: {
      titulo: 'Pour qui',
      perfiles: [
        { t: 'Indépendants', p: 'Factures et encaissements en ordre, et l’IGI du trimestre prêt pour votre comptable, sans tableur.' },
        { t: 'PME', p: 'Chaque personne avec son utilisateur et ses droits, achats et dépenses, banques et remises de prélèvements.' },
        { t: 'Entreprises', p: 'Utilisateurs illimités, plusieurs séries et modèles, et comptabilité, stock ou facture électronique quand vous en avez besoin.' },
      ],
      nota: 'Aujourd’hui, c’est pour les entreprises et les professionnels d’Andorre : IGI, NRT et la DTF. Pour l’Espagne, pas encore.',
    },
    funciones: {
      titulo: 'Ce qu’il fait',
      grupos: [
        {
          t: 'Ventes',
          p: [
            'Factures, devis, commandes et bons de livraison, et le passage de l’un à l’autre.',
            'Factures récurrentes qui se font toutes seules.',
            'Factures rectificatives, encaissements et échéances.',
            'Marquer plusieurs factures comme encaissées en une fois, à leur échéance ou à la date de votre choix.',
            'PDF avec votre logo, vos couleurs et votre modèle.',
            'Envoi par e-mail depuis votre propre compte (Microsoft 365, Gmail ou un autre serveur de messagerie).',
            'Un lien privé pour que votre client consulte et télécharge sa facture.',
          ],
        },
        {
          t: 'Achats',
          p: ['Achats et dépenses avec leurs pièces jointes.', 'Bons de commande aux fournisseurs.', 'Paies avec la CASS.'],
        },
        {
          t: 'IGI',
          p: [
            'IGI collecté et déductible de chaque trimestre, pour préparer le formulaire 900.',
            'IGI calculé ligne par ligne ou sur le total.',
            'La déclaration à la DTF, c’est vous ou votre comptable qui la faites.',
          ],
        },
        {
          t: 'Banques',
          p: [
            'Comptes bancaires et caisse.',
            'Vous importez le relevé bancaire (CSV) et rapprochez chaque mouvement de son encaissement ou de son paiement.',
            'Remises de prélèvements dans un fichier SEPA.',
          ],
        },
        {
          t: 'Gestion',
          p: [
            'Un accueil avec vos chiffres clés en cartes : chaque chiffre ouvre son détail et un « i » explique d’où il vient.',
            'Des graphiques dans l’écran Analyse : vous choisissez le type et la période, comparez les années et les exportez en PNG, PDF ou Excel.',
            'Contacts et produits, avec étiquettes, champs personnalisés et tarifs par client.',
            'Séries et numérotation, avec le numéro suivant modifiable.',
            'Plus de 30 rapports (ventes par client, produit ou paroisse, encaissements, achats et impôts), en CSV ou Excel.',
            'Une recherche dans tout le logiciel.',
          ],
        },
        {
          t: 'Équipe et sécurité',
          p: [
            'Utilisateurs avec droits et invitations par lien.',
            'Double authentification et connexion avec Google.',
            'Accès avec date de fin pour le personnel temporaire.',
            'Journal d’activité.',
          ],
        },
      ],
      idiomas: 'Menus en catalan, espagnol, anglais, français et portugais.',
      importar: 'Si vous venez de FacturaDirecta, nous importons votre historique.',
    },
    capturas: {
      titulo: 'À quoi il ressemble',
      nota: 'Captures de la démonstration, avec une entreprise et des données inventées.',
      lista: [
        { alt: 'Écran d’accueil avec les cartes recettes, dépenses et bénéfice, les chiffres clés et des graphiques', pie: 'Accueil : vos chiffres clés en cartes ; chacune ouvre son détail.' },
        { alt: 'Liste des factures avec une facture dictée en préparation', pie: 'Factures, avec une facture dictée (module Facturer à la voix).' },
        { alt: 'Comparaison des recettes de trois années, mois par mois, en graphique linéaire', pie: 'Comparaison entre années (module Rapports avancés).' },
        { alt: 'Liste des clients à risque ou perdus, avec leur motif probable et le suivi', pie: 'Clients à risque ou perdus selon leur rythme d’achat (module Reconquérir des clients).' },
        { alt: 'Éditeur de campagne avec une offre à code et les boutons pour rédiger avec l’IA et traduire', pie: 'Une campagne avec offre, rédigée avec l’IA et traduite (module Campagnes).' },
        { alt: 'Résumé de l’IGI collecté et déductible d’un trimestre', pie: 'L’IGI du trimestre, pour préparer le formulaire 900.' },
        { alt: 'Assistant d’IA locale répondant sur les meilleurs clients', pie: 'L’assistant d’IA privée répond sur vos chiffres (modules d’IA).' },
        { alt: 'Remise de prélèvements prête à générer le fichier SEPA', pie: 'Remises : les prélèvements, dans un fichier SEPA.' },
      ],
    },
    datos: {
      titulo: 'Vos données, sur le serveur de Synentor',
      puntos: [
        'Le logiciel fonctionne sur le serveur propre de Synentor, dans les Pyrénées, au sein de l’Union européenne.',
        'Chaque entreprise ne voit que ses données, et nous n’y accédons pas sans votre autorisation.',
        'Sauvegardes chiffrées, connexion chiffrée et double authentification.',
      ],
      mas: 'Plus de détails dans la {privacidad}.',
      privacidad: 'politique de confidentialité',
    },
    tarifa: {
      titulo: 'Tarifs',
      entrada: 'Prix par entreprise et par mois, hors IGI. Paiement mensuel ou annuel.',
      planes: {
        autonomo: { nombre: 'Indépendant', usuarios: '1 utilisateur' },
        pyme: { nombre: 'PME', usuarios: '3 utilisateurs' },
        empresa: { nombre: 'Entreprise', usuarios: 'Utilisateurs illimités' },
      },
      recomendado: 'Recommandé',
      alMes: '{precio} par mois',
      alAnio: 'ou {precio} par an en paiement annuel',
      usuarioAdicional: 'Utilisateur supplémentaire pour les formules Indépendant et PME : {precio} par mois.',
      incluyeTitulo: 'Toutes les formules comprennent',
      incluye: [
        'Toutes les fonctions de facturation de cette page.',
        'L’hébergement sur le serveur de Synentor et les sauvegardes.',
        'Les mises à jour et l’assistance.',
      ],
      packs: {
        titulo: 'Packs de modules',
        gestion: { nombre: 'Pack Gestion', texto: 'Tous les modules de gestion.' },
        ia: { nombre: 'Pack IA privée', texto: 'Tous les modules d’IA privée.' },
        todo: { nombre: 'Tout compris', texto: 'Tous les modules, y compris Campagnes marketing, Ventes en ligne, Projets et heures et Caisse de comptoir.' },
        porSeparado: 'Séparément : {precio} par mois.',
        nota: 'Les packs s’ajoutent à la formule. Les modules en préparation entrent dans leur pack dès qu’ils sont prêts, sans coût supplémentaire.',
      },
      modulos: {
        titulo: 'Modules',
        grupos: { gestion: 'Gestion', ia: 'IA privée', todo: 'Ventes, projets et marketing' },
        modulo: 'Module',
        precio: 'Prix',
        preparacion: 'En préparation',
        requiereVoz: 'Nécessite le module Voix.',
        lista: {
          inventario: { nombre: 'Stock', texto: 'Stock par entrepôt, entrées et sorties avec les achats et les ventes, transferts et valorisation.' },
          contabilidad: { nombre: 'Comptabilité', texto: 'Écritures automatiques des factures, achats, encaissements et paies, plan comptable modifiable et livres.' },
          corregir: { nombre: 'Corriger les factures', texto: 'Vous corrigez une facture déjà émise et le logiciel crée la rectificative pour la différence, avec l’historique.' },
          recobro: { nombre: 'Relances automatiques', texto: 'Relances par e-mail des factures échues.' },
          anomalias: { nombre: 'Détecteur d’anomalies', texto: 'Signale les achats en double, les montants inhabituels, les trous dans la numérotation ou un IGI différent de l’habituel.' },
          facturaElectronica: { nombre: 'Facture électronique', texto: 'PDF signé pour le portail de factures du Govern et format UBL pour le réseau Peppol. {incluidas} factures par mois incluses ; {precio} par facture supplémentaire.' },
          informesAvanzados: { nombre: 'Rapports avancés', texto: 'Comparaison jusqu’à 4 ans, classement ABC, clients à risque, cohortes, saisonnalité et tableau de bord en PDF.' },
          recuperarClientes: { nombre: 'Reconquérir des clients', texto: 'Repère les clients à risque ou perdus selon le rythme d’achat de chacun, avec un motif probable tiré de leurs données, le suivi, un e-mail que vous relisez avant l’envoi et les euros récupérés.' },
          archivoDocumentos: { nombre: 'Archive de documents', texto: 'Conservez dans la fiche de chaque client devis, contrats et autres documents en PDF ou en image, sans limite d’espace. Sans le module, 100 Mo par entreprise.' },
          asistente: { nombre: 'Assistant du logiciel', texto: 'Vous explique comment faire chaque chose dans le logiciel.' },
          agenteDatos: { nombre: 'Agent de données', texto: 'Répond aux questions sur vos chiffres, en lecture seule : il ne modifie jamais rien.' },
          agenteNormativo: { nombre: 'Agent réglementaire d’Andorre', texto: 'Lit le BOPA chaque jour et vous signale ce qui touche votre facturation ; un changement n’est appliqué que si vous l’approuvez.' },
          coordinador: { nombre: 'Coordinateur d’agents', texto: 'Transmet chaque question au bon agent.' },
          voz: { nombre: 'Voix', texto: 'Vous parlez au logiciel et écoutez ses réponses.' },
          facturarPorVoz: { nombre: 'Facturer à la voix', texto: 'Vous dictez la facture et le logiciel prépare un brouillon à vérifier.' },
          escaner: { nombre: 'Scanner d’achats', texto: 'Lit les factures fournisseurs et les tickets et propose l’achat, avec ses contrôles.' },
          resumenDiario: { nombre: 'Résumé quotidien vocal', texto: 'Chaque jour, un résumé parlé des encaissements, paiements et alertes.' },
          analisisClientes: { nombre: 'Analyse IA des clients', texto: 'Le logiciel calcule les chiffres de chaque client (évolution, ce qu’il achète, comment il paie et son risque) et l’IA privée les interprète.' },
          campanas: { nombre: 'Campagnes marketing', texto: 'E-mails à vos clients depuis votre propre compte, avec le désabonnement et les consentements. Offres avec code et réservation, calendrier annuel d’Andorre et textes rédigés avec l’IA et traduits en 5 langues. Aucune limite fixée par Synentor : ils partent par lots selon les limites de votre fournisseur de messagerie.' },
          ventasEnLinea: { nombre: 'Ventes en ligne', texto: 'Vos clients paient par carte depuis le lien de chaque facture, via le TPE virtuel de votre banque (Redsys), et l’encaissement est enregistré automatiquement. Les commandes payées de votre boutique Shopify arrivent en brouillons de vente. Les commissions de la banque sont en sus.' },
          proyectos: { nombre: 'Projets et heures', texto: 'Projets avec client et budget d’heures. Chacun note ses heures, à la main ou avec le chronomètre ; les heures en attente deviennent une facture en un clic et chaque projet montre le facturé, les dépenses et la marge. Prix fixe avec tous les utilisateurs.' },
          tpv: { nombre: 'Caisse de comptoir', texto: 'Vendez au comptoir depuis le navigateur, avec un lecteur de codes-barres : espèces, carte (sur le terminal de votre banque) ou mixte, ticket et clôture de caisse avec l’écart. Chaque vente est une facture simplifiée. Une caisse incluse ; chaque caisse en plus, {cajaExtra} par mois.' },
        },
        notaIa:
          'L’IA privée fonctionne sur des machines de Synentor, pas sur des services d’IA dans le cloud. Si elle n’est pas disponible à un moment donné, le logiciel continue de fonctionner sans elle et vous prévient.',
      },
      condiciones: {
        titulo: 'Conditions',
        puntos: [
          'Paiement mensuel : le prix du tarif, chaque mois. Paiement annuel : {meses} mensualités d’avance ({gratis} mois offerts).',
          'Engagement minimum : {permanenciaMensual} mois en paiement mensuel et {permanenciaAnual} mois en paiement annuel.',
          'Renouvellement automatique. Pour résilier, préavis de {preavisoMensual} jours avant la fin du mois (paiement mensuel) ou de {preavisoAnual} jours avant l’échéance (paiement annuel).',
          'Passer à une formule supérieure ou ajouter des modules, quand vous voulez ; descendre ou en retirer, au renouvellement suivant.',
          'Une fois par an, le prix est actualisé selon l’IPC d’Andorre, de {tope} au maximum, et nous vous prévenons {aviso} jours avant.',
          'À la fin, vous pouvez télécharger vos données. Pour conserver vos factures, mode archive en lecture seule : {archivo} par mois.',
          'Pause saisonnière (paiement mensuel) : de 1 à 6 mois par an, en lecture seule et avec la numérotation intacte, pour {pausa} par mois.',
          'Essai de 30 jours : nous l’activons pour vous sur demande.',
          'Réservé aux entreprises et aux professionnels.',
        ],
      },
      servicios: {
        titulo: 'Services',
        puesta: 'Mise en service (facultative) : {precio}, paiement unique.',
        desarrollo: 'Développement sur mesure : {precio} de l’heure.',
      },
      nota: 'Prix hors IGI ({igi}). Seul le contrat que nous signons avec vous fait foi.',
    },
    cierre: {
      titulo: 'On le regarde ensemble ?',
      texto: 'Dites-nous comment vous facturez aujourd’hui et nous vous montrons le logiciel avec des données de test.',
    },
  },
  precios: {
    titulo: 'Tarifs ERP-CRM et MUV : Andorre, Espagne et Europe',
    descripcion: 'Choisissez pays, modules et personnes : le prix de Synentor Suite ERP-CRM et de MUV s’affiche à l’instant. Hors taxes et, en Andorre, avec l’IGI.',
    encabezado: 'Calculez le prix de votre logiciel de gestion.',
    entrada: 'Choisissez le pays, les modules et le nombre de personnes. Le total s’affiche à l’instant, hors taxes ; en Andorre, également avec l’IGI.',
    configurador: {
      pais: 'Pays',
      paises: { AD: 'Andorre', ES: 'Espagne', PT: 'Portugal', FR: 'France', IT: 'Italie', DE: 'Allemagne', BE: 'Belgique', LU: 'Luxembourg', CH: 'Suisse', UE: 'Autre pays de l’UE', OTRO: 'Hors UE et Suisse' },
      modalidad: 'Où le souhaitez-vous',
      modalidadA: 'Installé dans votre entreprise',
      modalidadB: 'Hébergé par Synentor en Andorre (+{precio} par mois)',
      pago: 'Paiement',
      anual: 'Annuel',
      mensual: 'Mensuel (+{porcentaje})',
      suite: 'Synentor Suite ERP-CRM',
      paquete: 'Pack Synentor Complet',
      paqueteTexto: 'Base, Achats, Ventes et CRM, Fiscalité et MUV : {precio} par mois plus {usuario} par utilisateur, avec un minimum de {usuarios}.',
      paqueteTitulo: 'Pack',
      sinPaquete: 'Sans pack : modules à la carte',
      paqueteGestion: 'Pack Gestion',
      paqueteGestionTexto: 'Base, Achats, Ventes et CRM et Fiscalité, sans MUV : {precio} par mois plus {usuario} par utilisateur, avec un minimum de {usuarios}.',
      paqueteMicro: 'Pack Micro',
      paqueteMicroTexto: 'Base et Fiscalité, pour indépendants et micro-entreprises : {precio} par mois plus {usuario} par utilisateur.',
      paqueteObrador: 'Pack Obrador',
      paqueteObradorTexto: 'Base, Achats, Produits, TPV et Ressources humaines : {precio} par mois plus {usuario} par utilisateur, avec un minimum de {usuarios} ; avec le contrôle des coûts, {conCostes}.',
      conObrador: 'Avec le pack Obrador',
      usuarios: 'Utilisateurs du programme',
      usuariosMinimo: 'Minimum {n} utilisateurs avec ce pack.',
      empresa: 'Entreprise {n}',
      principal: 'Entreprise principale',
      personas: 'Personnes dans l’effectif',
      tiendas: 'Boutiques avec caisse',
      anadirEmpresa: 'Ajouter une entreprise',
      quitarEmpresa: 'Retirer cette entreprise',
      menos: 'Moins',
      mas: 'Plus',
      verResumen: 'Voir le devis',
      alMes: 'par mois',
      muvUsuarios: 'Utilisateurs de MUV',
      anadidoPor: 'Ajouté : requis par un autre module',
      incluidoPaquete: 'Inclus dans le pack',
      estados: { disponible: 'Disponible', inminente: 'En développement imminent', a_medida: 'Sur mesure' },
      lineas: {
        base: 'Synentor Base',
        paquete: 'Pack Synentor Complet',
        'empresa-adicional': 'Entreprise supplémentaire',
        personas: 'Personnes dans l’effectif (Ressources humaines)',
        'usuarios-adicionales': 'Utilisateurs',
        'paquete-usuarios': 'Utilisateurs du pack (ERP-CRM et MUV)',
        'paquete-gestion': 'Pack Gestion',
        'paquete-micro': 'Pack Micro',
        'paquete-obrador': 'Pack Obrador',
        'paquete-obrador-costes': 'Pack Obrador avec contrôle des coûts',
        'tpv-tiendas': 'Boutiques supplémentaires de la caisse',
        'modalidad-b': 'Hébergement par Synentor',
        'muv-usuarios': 'MUV',
        'recargo-mensual': 'Paiement mensuel',
        'ajuste-pais': 'Ajustement pays',
      },
      resumen: 'Votre devis',
      cuota: 'Mensualité',
      sinImpuestos: 'hors taxes',
      igi: 'IGI ({porcentaje})',
      total: 'Total par mois',
      implantacion: 'Mise en place, à partir de {precio} (paiement unique)',
      avisos: {
        'impuestos-no-incluidos': 'Taxes non comprises (IVA, TVA ou MwSt., selon le pays).',
        'cashdro-una-empresa': 'CashDro fonctionne dans une seule entreprise par installation.',
        'volumen-empresas': 'Au-delà de {max} entreprises, tarif dégressif : nous vous établissons une proposition.',
        'modalidad-b-inminente': 'L’hébergement par Synentor est en développement imminent.',
        'muv-a-medida': 'Au-delà de {max} utilisateurs de MUV, sur mesure.',
        'requiere-adaptacion': 'Un module n’est pas disponible aujourd’hui dans votre pays : en développement imminent ou sur mesure.',
        'pais-propuesta': 'Hors de l’UE et de la Suisse, nous vous faisons une proposition avec le contrat et la taxe de votre pays.',
      },
      botonDemo: 'Demandez une démonstration',
      botonPropuesta: 'Demandez votre proposition',
      botonPedido: 'Envoyer ma sélection',
      pedidoNota: 'Pas de paiement sur le site : nous vous répondons avec la proposition et le contrat par écrit.',
      reiniciar: 'Recommencer',
      pedidoAsunto: 'Demande de commande depuis le calculateur',
      sinJs: 'Le calculateur nécessite JavaScript. Consultez les tableaux ci-dessous ou écrivez-nous.',
    },
    pago: {
      titulo: 'Payer par carte',
      boton: 'Payer par carte : {importe}',
      primeroAnual: 'Vous payez maintenant la redevance annuelle : {importe}.',
      primeroMensual: 'Vous payez maintenant la redevance du premier mois : {importe}.',
      conIgi: 'IGI andorrane incluse.',
      sinImpuesto: 'Sans taxe : uniquement les entreprises avec un numéro de TVA (autoliquidation).',
      implantacion: 'La mise en place ne se paie pas ici : elle va avec le devis.',
      noPagable: 'Cette sélection nécessite une proposition : elle ne peut pas être payée sur le site.',
      datos: 'Coordonnées de l’entreprise qui paie',
      empresa: 'Raison sociale',
      nrt: 'NRT de l’entreprise',
      nifIva: 'Numéro de TVA intracommunautaire, avec le préfixe du pays (par exemple, FR)',
      correo: 'E-mail pour la facture',
      cuotas: 'Les échéances suivantes',
      cuotaTarjeta: 'Avec la même carte, à chaque échéance',
      cuotaSepa: 'Prélèvement SEPA (nous vous envoyons le mandat)',
      cuotaTransferencia: 'Virement bancaire',
      condiciones: 'J’ai lu les conditions de cette page et les mentions légales.',
      seguro: 'Vous saisissez votre carte sur la page sécurisée de la banque (Redsys) : Synentor ne la voit jamais.',
      ir: 'Aller à la page de la banque',
      cancelar: 'Annuler',
      preparando: 'Préparation du paiement…',
      eDatos: 'Vérifiez les données : raison sociale, numéro fiscal, e-mail et conditions.',
      ePropuesta: 'Cette sélection ne peut pas être payée sur le site : demandez la proposition.',
      eApagado: 'Le paiement par carte n’est pas disponible pour le moment. Écrivez-nous.',
      eLimite: 'Trop de tentatives d’affilée. Réessayez dans une minute.',
      eRed: 'La connexion a échoué. Rien n’a été débité ; réessayez.',
      encargoTitulo: 'Payer une commande',
      encargoTexto: 'Si nous vous avons envoyé un devis avec une référence, vous pouvez le payer ici par carte.',
      referencia: 'Référence du devis',
      importe: 'Montant en euros, taxes comprises',
      nifEncargo: 'NRT ou numéro de TVA de l’entreprise',
      ok: 'La banque a accepté le paiement. Nous vous enverrons la facture par e-mail.',
      ko: 'Le paiement n’a pas abouti et rien n’a été débité. Vous pouvez réessayer ou nous écrire.',
    },
    tablas: {
      titulo: 'Tous les tarifs',
      suite: 'Synentor Suite ERP-CRM',
      concepto: 'Élément',
      precio: 'Prix',
      alMes: '{precio} par mois',
      porPersona: '+ par personne dans l’effectif : {p1} pour les {h1} premières, {p2} jusqu’à {h2} et {p3} au-delà, en additionnant les personnes de toutes les sociétés de l’installation',
      porTienda: '+ {precio} par boutique à partir de la deuxième',
      usuarioAdicional: 'Par utilisateur, dès le premier',
      empresaAdicional: 'Entreprise supplémentaire',
      empresaAdicionalPrecio: '{precio} par mois + ses modules à {porcentaje}',
      paquete: 'Pack Synentor Complet',
      paqueteUsuario: 'Utilisateur supplémentaire du pack : {precio} par mois',
      paqueteGestion: 'Pack Gestion',
      paqueteMicro: 'Pack Micro',
      sinIgi: 'Hors IGI',
      conIgi: 'Avec l’IGI andorran ({porcentaje})',
      paqueteObrador: 'Pack Obrador',
      gestorias: 'Pack Cabinets comptables et de gestion',
      gestoriasPrecio: '{precio} par mois avec {empresas} entreprises, plus {usuario} par utilisateur ; {empresa} par entreprise supplémentaire (jusqu’à {max}) et {nomina} par bulletin de paie',
      muv: 'MUV',
      consultoria: 'Conseil en IA et en ventes',
      servicios: 'Énergie, migrations, portail et sites web',
      verServicios: 'Tous les détails, dans Services',
      implantacion: 'Mise en place : {precio} la journée',
      equipoIa: 'Équipement d’IA privée (paiement unique)',
      equipoIaPrecio: 'À partir de {precio}, indicatif : le prix final figure dans le devis, au prix du fournisseur du jour',
      desde: 'À partir de {precio}',
      iaPrivada: 'IA privée : maintenance de l’équipement et des modèles',
      iaPrivadaPrecio: '{precio} par mois et par installation, avec un équipement d’IA',
      vigilancia: 'Surveillance permanente de l’installation (en développement imminent)',
      vigilanciaPrecio: '{precio} par mois et par installation : alerte des incidents graves en {aviso} h ouvrée, réponse en {respuesta} h ouvrées et rapport mensuel, sans données métier',
    },
    condiciones: {
      titulo: 'Conditions',
      puntos: [
        'Paiement annuel : engagement de 12 mois, renouvelé automatiquement chaque année ; pour résilier, préavis de 60 jours avant le renouvellement. Paiement mensuel (+{recargo}) : sans engagement, résiliation avec 30 jours de préavis.',
        'À chaque renouvellement annuel, l’abonnement est actualisé selon l’IPC d’Andorre des 12 mois précédents, dans la limite de {ipc}.',
        'Support et mises à jour inclus.',
        'À la fin, nous vous remettons l’archive contenant les données de votre entreprise.',
        'Prix en euros, hors taxes. En Andorre, IGI de {igi}.',
        'Paiement mensuel : {recargo} en plus.',
      ],
    },
    comparacion: {
      titulo: 'Comment nous nous situons',
      texto:
        'Un logiciel de paie en ligne facture entre {nominaMin} et {nominaMax} par personne et par mois, plus un abonnement fixe. Un ERP international, environ {erp} par utilisateur et par mois. Avec Synentor, vous payez un abonnement par entreprise et {usuario} par utilisateur.',
      fuente: 'Sources : pages officielles de tarifs des éditeurs, consultées le {fecha}.',
      grafico: {
        titulo: 'Exemple : entreprise de {personas} personnes et {usuarios} utilisateurs, par mois',
        synentor: 'Synentor : Base, Achats, RH, Fiscalité, Produits et TPV',
        separado: 'Logiciel de paie en ligne + ERP international, séparément',
        rango: 'de {min} à {max}',
        nota: 'Hors taxes. Séparément, aucun des deux ne gère la paie ni la CASS andorranes.',
      },
    },
    faq: {
      titulo: 'Questions fréquentes',
      preguntas: [
        {
          p: 'Dans quelles langues le programme est-il disponible ?',
          r: 'En castillan et en catalan. Les autres langues sont en développement imminent et adaptation sur mesure au client.',
        },
        {
          p: 'Où est-il installé ?',
          r: 'Dans votre entreprise, sur un serveur ou un NAS : disponible aujourd’hui. Hébergé par Synentor en Andorre : en développement imminent.',
        },
        {
          p: 'Les données partent-elles dans le cloud ?',
          r: 'Les factures des fournisseurs et les documents des personnes sont lus par une IA qui fonctionne sur un équipement de votre entreprise. Si une fonction utilise un service externe, nous vous l’indiquons dans la proposition.',
        },
        { p: 'Fonctionne-t-il en Espagne ?', r: 'Oui. Certains modules sont disponibles aujourd’hui et d’autres en développement imminent : le calculateur vous l’indique module par module.' },
        { p: 'Y a-t-il un engagement ?', r: 'Paiement annuel : engagement de 12 mois, renouvelé automatiquement chaque année ; pour résilier, préavis de 60 jours avant le renouvellement. Paiement mensuel (+20 %) : sans engagement, résiliation avec 30 jours de préavis.' },
        { p: 'Qui utilise Synentor ?', r: 'Il est né en gérant chaque jour un atelier avec des boutiques d’Andorre. Et c’est le programme avec lequel travaille Synentor.' },
      ],
    },
  },
  legal: {
    actualizado: 'Dernière mise à jour : {fecha}',
    enlaces: {
      privacidad: 'politique de confidentialité',
      cookies: 'politique de cookies',
    },
    aviso: {
      titulo: 'Mentions légales · Synentor',
      encabezado: 'Mentions légales',
      secciones: [
        {
          t: 'Qui est le titulaire du site',
          p: [
            'Ce site, {web}, appartient à {razon}, société andorrane domiciliée {direccion}. NRT (numéro fiscal andorran) : {nrt}.',
            'Pour toute question, écrivez-nous à {correo} ou appelez-nous au {telefono}.',
          ],
        },
        {
          t: 'À quoi sert ce site',
          p: [
            'Il présente nos services de conseil en intelligence artificielle et en vente, ainsi que nos logiciels. L’accès est gratuit et aucune inscription n’est nécessaire.',
            'Ce que dit le site, y compris les prix et le calculateur, est une information indicative et non une offre ferme. Les prix sont affichés hors taxes. Seuls nous engagent la proposition que nous vous envoyons et le contrat que nous signons avec vous par écrit.',
            'L’envoi du formulaire ou d’une sélection du calculateur ne crée aucun contrat. Nous pouvons modifier à tout moment les services, les prix et le contenu du site.',
          ],
        },
        {
          t: 'Synentor Facturación',
          p: [
            'Synentor Facturación est un logiciel de facturation en ligne de {razon}, accessible depuis {facturacion}. Il n’est proposé qu’aux entreprises et aux professionnels.',
            'Son utilisation est régie par les conditions générales et le contrat acceptés lors de l’inscription, qui prévalent sur les présentes mentions légales pour tout ce qu’ils règlent.',
            'Il fonctionne sur le serveur propre de Synentor, dans les Pyrénées, en Espagne (Union européenne). La façon dont nous traitons les données des comptes, y compris en cas de connexion avec Google, est expliquée dans la {privacidad}.',
            'Les captures du logiciel affichées sur ce site proviennent d’une démonstration, avec des données inventées.',
          ],
        },
        {
          t: 'Comment vous pouvez l’utiliser',
          p: [
            'Toute personne qui utilise le site est responsable de l’usage qu’elle en fait. Il est interdit de :',
          ],
          lista: [
            'l’utiliser de manière contraire à la loi ou aux droits d’autres personnes ;',
            'tenter de s’introduire dans ses serveurs, d’en modifier la configuration ou de contourner ses mesures de sécurité ;',
            'envoyer par le formulaire des contenus illicites ou offensants, de la publicité que nous n’avons pas demandée ou des données d’autres personnes sans leur autorisation ;',
            'l’afficher dans un autre site ou le copier de manière automatisée.',
          ],
          despues: [
            'Si quelqu’un ne respecte pas ces conditions, nous pouvons lui interdire l’accès et lui réclamer réparation des dommages qu’il cause.',
          ],
        },
        {
          t: 'Responsabilité',
          p: [
            'Les informations du site sont générales : elles ne constituent pas un conseil professionnel et ne remplacent pas l’étude de votre cas. Nous veillons à leur exactitude, mais elles peuvent contenir des erreurs ou des données obsolètes, que nous corrigeons dès que nous les constatons.',
            'Nous ne garantissons pas que le site soit toujours disponible ni exempt d’erreurs, de virus ou d’autres éléments nuisibles, même si nous prenons des mesures raisonnables pour l’éviter. Dans la mesure permise par la loi, nous ne sommes pas responsables des dommages résultant de l’accès au site, de son utilisation ou de l’impossibilité de l’utiliser, ni des décisions prises sur la base de son contenu.',
            'Rien dans le présent avis ne limite la responsabilité que la loi ne permet pas d’exclure. Envers un client, notre responsabilité est celle que prévoit son contrat.',
          ],
        },
        {
          t: 'Liens vers d’autres sites',
          p: [
            'Le site contient des liens vers des pages d’autres entreprises et organismes. Nous ne les contrôlons pas et ne répondons pas de leur contenu, et ces liens ne signifient pas que nous ayons une relation avec eux. Consultez leurs propres conditions.',
          ],
        },
        {
          t: 'Propriété intellectuelle et industrielle',
          p: [
            'La marque et le logo Synentor, les textes, le design, les images et le code de ce site appartiennent à {razon} ou à ceux qui nous ont autorisés à les utiliser. Vous pouvez les consulter et en conserver une copie pour votre usage personnel. Pour tout autre usage (les copier, les publier, les modifier ou les utiliser à des fins commerciales), notre autorisation écrite est nécessaire.',
            'L’utilisation du site ne vous confère aucune licence sur celui-ci, sur notre marque ni sur nos logiciels.',
          ],
        },
        {
          t: 'Données personnelles et cookies',
          p: [
            'La façon dont nous traitons les données que vous nous communiquez est expliquée dans la {privacidad}, et les cookies que nous utilisons, dans la {cookies}.',
          ],
        },
        {
          t: 'Langues',
          p: [
            'Le site est disponible en catalan, espagnol, anglais, français, portugais, italien et allemand. Si une traduction ne dit pas la même chose que le texte en catalan, c’est le catalan qui prévaut.',
          ],
        },
        {
          t: 'Loi applicable et tribunaux',
          p: [
            'Les présentes mentions légales, l’utilisation du site et tout différend qui pourrait survenir sont régis par les lois de la Principauté d’Andorre et seront tranchés par les tribunaux de la Principauté d’Andorre, avec renonciation à toute autre juridiction.',
            'Si vous utilisez le site en tant que consommateur et qu’une règle impérative vous reconnaît le droit de saisir les tribunaux de votre domicile, ce droit est respecté.',
          ],
        },
        {
          t: 'Si une clause n’est pas valable',
          p: [
            'Si un tribunal déclare nulle ou inapplicable une partie des présentes mentions légales, le reste demeure en vigueur. Le fait de ne pas exercer un droit à un moment donné ne vaut pas renonciation à ce droit.',
          ],
        },
        {
          t: 'Modifications',
          p: [
            'Nous pouvons modifier les présentes mentions légales à tout moment. La version publiée au moment où vous utilisez le site s’applique ; la date en haut indique la dernière modification.',
          ],
        },
      ],
    },
    privacidad: {
      titulo: 'Politique de confidentialité · Synentor',
      encabezado: 'Politique de confidentialité',
      secciones: [
        {
          t: 'Qui traite vos données',
          p: [
            'Le responsable du traitement est {razon}, société andorrane domiciliée {direccion}. NRT (numéro fiscal andorran) : {nrt}. E-mail : {correo}. Téléphone : {telefono}.',
            'Nous n’avons pas désigné de délégué à la protection des données : pour toute question concernant vos données, écrivez-nous à {correo}.',
          ],
        },
        {
          t: 'Quelles données nous traitons, pourquoi et pendant combien de temps',
          p: [
            'Uniquement celles qui sont nécessaires à chaque finalité :',
          ],
          lista: [
            'Formulaire de contact. Données : nom, e-mail, objet et message, ainsi que l’entreprise et le téléphone si vous les indiquez. Finalité : vous répondre et, si vous le demandez, vous préparer une proposition. Base légale : votre consentement, que vous donnez en cochant la case, et, si vous demandez une proposition, les mesures précontractuelles. Durée : le message nous parvient par e-mail et le site ne le conserve pas ; nous le conservons {plazoContacto} à compter du dernier contact si vous ne devenez pas client et, si vous le devenez, pendant toute la durée de la relation et les délais exigés par la loi.',
            'Vérification anti-robots du formulaire (Cloudflare Turnstile). Données : l’adresse IP et des données techniques du navigateur. Finalité : vérifier que le formulaire est envoyé par une personne. Base légale : notre intérêt légitime à protéger le site contre les abus. Nous ne les conservons pas.',
            'Preuve de votre choix concernant les cookies. Données : un identifiant aléatoire qui ne vous identifie pas, la version de la politique, ce que vous avez décidé et la date ; jamais l’adresse IP. Finalité : pouvoir prouver votre consentement. Base légale : l’obligation de pouvoir le prouver. Durée : 12 mois.',
            'Journaux techniques de l’hébergement (Cloudflare). Données : l’adresse IP, la date et l’heure, la page demandée et les erreurs. Finalité : la sécurité et le bon fonctionnement du site. Base légale : notre intérêt légitime. Durée : jusqu’à {plazoRegistros}.',
            'Statistiques de visites (Cloudflare Web Analytics) et un comptage propre des actions : combien de fois une démonstration est demandée, le calculateur est utilisé, une sélection ou le formulaire est envoyé, et de quelle campagne vous venez. Sans cookies et sans données qui vous identifient : uniquement des chiffres globaux, comme les pages vues, le pays ou le type de navigateur. Le comptage propre ne conserve ni l’IP ni le navigateur.',
            'Cookies d’autres entreprises, uniquement si vous les acceptez : tout est expliqué dans la {cookies}.',
            // Solo con la agenda encendida (src/datos/agenda.ts): la política dice lo que la web hace.
            ...(AGENDA.activa ? ['Réservation d’une démonstration. Données : nom, e-mail, l’entreprise si vous l’indiquez et l’heure choisie. Finalité : inscrire le rendez-vous dans notre calendrier Microsoft 365, vous envoyer l’invitation avec le lien de l’appel vidéo Teams et nous prévenir par e-mail. Base légale : votre consentement, que vous donnez en cochant la case. Durée : la même que pour le formulaire. La page ne montre que les heures libres, jamais les rendez-vous d’autres personnes, et applique la même vérification anti-robots.'] : []),
            'Si vous nous écrivez par e-mail ou nous appelez : vos coordonnées et ce que vous nous dites, pour vous répondre, avec la même base légale et la même durée que pour le formulaire.',
          ],
        },
        {
          t: 'Synentor Facturación (le logiciel)',
          p: [
            'Si vous utilisez Synentor Facturación ({facturacion}), nous traitons aussi les données de votre compte : nom, e-mail, entreprise et droits ; le mot de passe, toujours chiffré ; le réglage de la double authentification, et le journal des connexions et de l’activité. Finalité : vous donner accès, protéger le compte et fournir le service souscrit. Base : le contrat. Durée : pendant toute la durée du contrat puis les délais exigés par la loi.',
            'Connexion avec Google. Si vous la choisissez, Google nous confirme votre adresse e-mail et rien d’autre : nous ne recevons ni votre mot de passe Google, ni vos contacts, ni vos fichiers. Google est une entreprise des États-Unis et traite cette connexion selon sa propre politique de confidentialité.',
            'Les données que votre entreprise saisit dans le logiciel (clients, fournisseurs, factures, paies…) appartiennent à votre entreprise. Nous les traitons uniquement pour son compte et selon le contrat, en tant que sous-traitants : nous ne les utilisons pour rien d’autre, nous ne les cédons pas et nous n’y accédons qu’avec son autorisation.',
            'Où elles se trouvent. Sur le serveur propre de Synentor, dans les Pyrénées, en Espagne (Union européenne), avec des sauvegardes chiffrées ; selon la LQPD, l’Union européenne offre un niveau de protection adéquat. La connexion arrive chiffrée via Cloudflare, qui protège et achemine le trafic jusqu’à notre serveur. Les e-mails du logiciel (alertes, invitations et mots de passe) partent de notre messagerie Microsoft 365 ; les factures envoyées par votre entreprise partent du compte de messagerie qu’elle configure.',
            'L’IA du logiciel, si vous souscrivez ses modules, fonctionne sur des machines de Synentor : pour lire les documents, nous n’utilisons aucun service d’IA dans le cloud.',
            'Le logiciel utilise un cookie technique pour maintenir la session (et un autre, temporaire, pendant que vous vous connectez avec Google ou reliez votre messagerie) et enregistre dans votre navigateur la langue, le thème et l’état du menu. Il n’utilise aucun cookie de publicité ni de statistiques.',
          ],
        },
        {
          t: 'Qui d’autre voit vos données',
          p: [
            'Nous ne vendons ni ne cédons vos données. Elles ne sont traitées que par les prestataires qui, pour notre compte, font fonctionner le site et la messagerie, et par les administrations lorsque la loi l’exige :',
          ],
          tabla: 'proveedores',
        },
        {
          t: 'Données hors d’Andorre',
          p: [
            'Certains de ces prestataires sont établis aux États-Unis ou y traitent des données. Nous choisissons des prestataires adhérant au cadre de protection des données UE-États-Unis ou qui s’engagent contractuellement au moyen de clauses contractuelles types. Malgré cela, les États-Unis n’offrent pas le même niveau de protection qu’Andorre ou l’Union européenne, et leurs autorités pourraient demander l’accès à ces données.',
          ],
        },
        {
          t: 'Vos droits',
          p: [
            'Vous pouvez nous demander d’accéder à vos données, de les rectifier, de les effacer, d’en limiter le traitement ou de vous les remettre pour les emporter (portabilité), ou encore vous opposer à leur traitement. Vous pouvez aussi retirer votre consentement quand vous le souhaitez, sans que cela affecte ce qui a été fait auparavant.',
            'Écrivez-nous à {correo}. Si nous ne pouvons pas vérifier qu’il s’agit bien de vous, nous vous demanderons un document permettant de vous identifier, que nous n’utiliserons qu’à cette fin et que nous effacerons ensuite. Nous vous répondrons dans le délai prévu par la loi.',
            'Si vous estimez que nous n’avons pas correctement donné suite à vos droits, vous pouvez introduire une réclamation auprès de l’Agència Andorrana de Protecció de Dades (Agence andorrane de protection des données, APDA) : {apda}.',
          ],
        },
        {
          t: 'Sécurité',
          p: [
            'Nous appliquons des mesures techniques et organisationnelles adaptées au risque : connexion chiffrée, accès réservé aux personnes qui en ont besoin et prestataires offrant des garanties de sécurité. Aucun système n’est infaillible : si une violation touchait vos données, nous agirions comme la loi l’exige.',
          ],
        },
        {
          t: 'Mineurs',
          p: [
            'Le site s’adresse aux entreprises et aux professionnels. Si vous avez moins de 16 ans, ne nous envoyez pas de données sans l’autorisation de votre père, de votre mère ou de votre tuteur.',
          ],
        },
        {
          t: 'Lois que nous appliquons',
          p: [
            'La Llei 29/2021, del 28 d’octubre, qualificada de protecció de dades personals (loi qualifiée andorrane 29/2021, du 28 octobre, de protection des données personnelles, LQPD) et son règlement d’application. Andorre ne fait pas partie de l’Union européenne, mais la Commission européenne reconnaît que sa protection des données est adéquate (décision 2010/625/UE).',
            'Lorsque nous traitons des données de personnes qui se trouvent dans l’Union européenne parce que nous leur proposons nos services, nous appliquons aussi le Règlement général sur la protection des données (RGPD).',
          ],
        },
        {
          t: 'Modifications',
          p: [
            'Nous pouvons modifier cette politique ; la version publiée, avec sa date, s’applique. Si la modification concerne quelque chose que vous avez accepté, nous vous le redemanderons.',
          ],
        },
      ],
    },
    cookies: {
      titulo: 'Politique de cookies · Synentor',
      encabezado: 'Politique de cookies',
      ninguna: 'Nous n’en utilisons aucun pour le moment. Si nous en utilisons un jour, nous vous poserons la question avant et ils apparaîtront ici.',
      secciones: [
        {
          t: 'Ce que sont les cookies',
          p: [
            'Les cookies sont de petits fichiers qu’un site enregistre dans votre navigateur pour se souvenir de quelque chose de votre visite. Ici, nous appelons aussi cookies d’autres moyens d’enregistrer des données dans le navigateur, comme le stockage local.',
          ],
        },
        {
          t: 'Ceux que nous utilisons toujours',
          p: [
            'Ce sont ceux qui sont indispensables au fonctionnement du site ou pour mémoriser vos choix. Ils ne nécessitent pas votre consentement.',
          ],
          tabla: 'necesarias',
        },
        {
          t: 'Statistiques sans cookies',
          p: [
            'Nous comptons les visites avec Cloudflare Web Analytics et les actions avec un comptage propre. Aucun des deux n’utilise de cookies ni ne conserve de données qui vous identifient.',
          ],
        },
        {
          t: 'Ceux que nous n’utilisons que si vous les acceptez',
          p: [
            'Il y en a de deux types : statistiques, pour savoir comment le site est utilisé et l’améliorer, et publicité, pour mesurer nos annonces et vous montrer des annonces de Synentor sur d’autres sites. Tant que vous ne les acceptez pas, le site ne charge pas ces outils.',
          ],
          tabla: 'opcionales',
        },
        {
          t: 'Votre choix',
          p: [
            'La première fois, nous vous posons la question au moyen d’un bandeau : vous pouvez tous les accepter, tous les refuser ou choisir. Les trois options sont aussi faciles d’accès l’une que l’autre et aucune n’est cochée par défaut.',
            'Vous pouvez changer d’avis à tout moment avec le bouton « {boton} » en bas de page. Si vous retirez votre consentement, nous supprimons les cookies de ces outils qui se trouvent sur notre domaine et le site cesse de les charger ; ceux que ces entreprises déposent sur leur propre domaine, vous pouvez les supprimer depuis votre navigateur.',
            'Votre choix est valable 12 mois ; ensuite, nous vous posons de nouveau la question. Nous en conservons une preuve sans votre adresse IP, comme l’explique la {privacidad}.',
          ],
        },
        {
          t: 'Depuis le navigateur',
          p: [
            'Vous pouvez aussi bloquer ou supprimer les cookies depuis votre navigateur :',
          ],
          lista: [
            '{chrome}',
            '{firefox}',
            '{safari}',
            '{edge}',
          ],
        },
        {
          t: 'Révision',
          p: [
            'Nous mettons à jour cette politique lorsque les outils du site changent. La version publiée, avec sa date, s’applique.',
          ],
        },
      ],
    },
    tablas: {
      cookie: 'Cookie',
      titular: 'Qui le dépose',
      finalidad: 'Finalité',
      duracion: 'Durée',
      tipo: 'Type',
      propia: 'Le nôtre',
      terceros: 'D’une autre entreprise',
      sesion: 'Jusqu’à la fermeture du navigateur',
      persistente: 'Jusqu’à ce que vous le supprimiez',
      fijaProveedor: 'Fixée par le fournisseur',
      proveedor: 'Prestataire',
      para: 'Finalité',
      donde: 'Où il traite les données',
      garantia: 'Garantie',
    },
    finalidades: {
      lang: 'Mémoriser la langue que vous choisissez.',
      consentimiento: 'Enregistrer votre choix concernant les cookies.',
      franja: 'Ne plus vous afficher l’avis de langue si vous l’avez fermé (stockage local).',
      cfBm: 'Sécurité : distinguer les personnes des robots, uniquement lorsque Cloudflare en a besoin.',
      cfClearance: 'Sécurité : mémoriser que vous avez réussi une vérification anti-robots, uniquement si Cloudflare vous l’a demandée.',
      gaUsuario: 'Distinguer les visiteurs pour les statistiques.',
      gaSesion: 'Conserver l’état de la visite pour les statistiques.',
      clarityUsuario: 'Enregistrer l’identifiant de Clarity et ses préférences, uniquement pour ce site.',
      claritySesion: 'Réunir en un seul enregistrement les pages d’une même visite.',
      clarityPrimeraVez: 'Savoir quand Clarity a vu ce navigateur pour la première fois sur n’importe quel site qui l’utilise.',
      msAnonchk: 'Usage interne de Microsoft concernant l’identifiant MUID ; Clarity ne l’utilise pas à des fins publicitaires.',
      msMr: 'Savoir s’il faut renouveler l’identifiant MUID.',
      msMuid: 'Identifier le navigateur sur les sites de Microsoft.',
      msSm: 'Synchroniser l’identifiant MUID entre les domaines de Microsoft.',
      metaFbp: 'Identifier le navigateur pour mesurer et afficher des annonces de Meta.',
      metaFbc: 'Enregistrer l’annonce de Meta à l’origine de votre visite.',
      metaFr: 'Afficher et mesurer des annonces de Meta.',
      liFatId: 'Mesurer les résultats des annonces LinkedIn.',
      liSugr: 'Relier la visite à des membres de LinkedIn à des fins publicitaires.',
      liBcookie: 'Identifier le navigateur pour détecter les abus.',
      liLidc: 'Choisir le centre de données de LinkedIn.',
      liUserMatch: 'Synchroniser des identifiants à des fins publicitaires.',
      liAnalyticsSync: 'Enregistrer quand a eu lieu la synchronisation avec le cookie d’analyse de LinkedIn.',
      liLmsAds: 'Reconnaître des membres de LinkedIn en dehors de LinkedIn à des fins publicitaires.',
      liLmsAnalytics: 'Reconnaître des membres de LinkedIn en dehors de LinkedIn à des fins d’analyse.',
    },
    proveedores: {
      cloudflare: {
        para: 'Hébergement du site, vérification anti-robots du formulaire, preuve des consentements, journaux techniques, statistiques de visites sans cookies et comptage des actions. Aussi, la connexion chiffrée vers Synentor Facturación.',
        donde: 'Son réseau mondial, avec un siège aux États-Unis. Les preuves de consentement sont conservées dans l’Union européenne.',
        garantia: 'Cadre de protection des données UE-États-Unis et clauses contractuelles types.',
      },
      resend: {
        para: 'Envoyer le message du formulaire à notre boîte de réception.',
        donde: 'États-Unis.',
        garantia: 'Clauses contractuelles types et cadre de protection des données UE-États-Unis.',
      },
      microsoft365: {
        para: `La messagerie de l’entreprise, où nous recevons et conservons les messages. Aussi, les e-mails envoyés par Synentor Facturación (alertes, invitations et mots de passe).${AGENDA.activa ? ' Aussi, le calendrier et les appels vidéo des démonstrations réservées sur le site.' : ''}`,
        donde: 'Union européenne (région européenne de Microsoft). L’entreprise est américaine.',
        garantia: 'Cadre de protection des données UE-États-Unis et clauses contractuelles types.',
      },
      google: {
        para: 'Statistiques de visites (Google Analytics), si vous les acceptez.',
        donde: 'États-Unis et autres pays.',
        garantia: 'Cadre de protection des données UE-États-Unis et clauses contractuelles types.',
      },
      clarity: {
        para: 'Voir comment le site est utilisé (Microsoft Clarity), si vous l’acceptez.',
        donde: 'États-Unis.',
        garantia: 'Cadre de protection des données UE-États-Unis.',
      },
      meta: {
        para: 'Mesurer et afficher des annonces (pixel Meta), si vous l’acceptez.',
        donde: 'Irlande et États-Unis.',
        garantia: 'Cadre de protection des données UE-États-Unis et clauses contractuelles types.',
      },
      linkedin: {
        para: 'Mesurer et afficher des annonces (LinkedIn Insight Tag), si vous l’acceptez.',
        donde: 'États-Unis.',
        garantia: 'Cadre de protection des données UE-États-Unis et clauses contractuelles types.',
      },
    },
  },
};
