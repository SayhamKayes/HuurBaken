import type { Language } from './api'

export interface TranslationContent {
  meta: {
    homeTitle: string
    processTitle: string
    criteriaTitle: string
    aboutTitle: string
    contactTitle: string
    legalTitle: string
  }
  nav: {
    skipToContent: string
    home: string
    process: string
    criteria: string
    about: string
    contact: string
    callbackCta: string
    primaryCta: string
    menuOpen: string
    menuClose: string
    languageLabel: string
  }
  hero: {
    eyebrow: string
    headlineStart: string
    headlineItalic: string
    headlineEnd: string
    subheadline: string
    primaryCta: string
    secondaryCta: string
    trustLine: string
    cardTag: string
    cardTitle: string
    cardSubtitle: string
    cardStatLabel: string
    cardStatValue: string
    metrics: {
      volumeLabel: string
      responseLabel: string
      commissionLabel: string
      closingLabel: string
    }
  }
  marquee: {
    items: string[]
  }
  why: {
    eyebrow: string
    title: string
    subtitle: string
    pillars: Array<{
      number: string
      title: string
      description: string
      detail: string
    }>
    comparison: {
      title: string
      traditionalLabel: string
      huurbakenLabel: string
      rows: Array<{
        topic: string
        traditional: string
        huurbaken: string
      }>
    }
  }
  process: {
    eyebrow: string
    title: string
    subtitle: string
    steps: Array<{
      step: string
      timeframe: string
      title: string
      description: string
    }>
    ctaPrompt: string
    ctaButton: string
  }
  criteria: {
    eyebrow: string
    title: string
    subtitle: string
    badge: string
    propertyTypesTitle: string
    propertyTypes: Array<{
      name: string
      range: string
      desc: string
    }>
    regionsTitle: string
    regions: string[]
    conditionsTitle: string
    conditions: string[]
    downloadNote: string
    ctaButton: string
  }
  cases: {
    eyebrow: string
    title: string
    subtitle: string
    unitsLabel: string
    areaLabel: string
    rentLabel: string
    closingLabel: string
    daysUnit: string
    testDataNotice: string
  }
  testimonials: {
    eyebrow: string
    title: string
    subtitle: string
  }
  faq: {
    eyebrow: string
    title: string
    subtitle: string
    expandAll: string
    collapseAll: string
    stillQuestions: string
    directCallCta: string
  }
  leadForm: {
    eyebrow: string
    title: string
    subtitle: string
    reassurance: string[]
    directDeskTitle: string
    directDeskRole: string
    directDeskName: string
    directDeskHours: string
    directDeskPhone: string
    directDeskEmail: string
    stepLabels: [string, string, string]
    step1Heading: string
    step2Heading: string
    step3Heading: string
    propertyTypeLabel: string
    propertyTypes: Array<{
      value: 'apartment' | 'single_family' | 'multi_family' | 'mixed_use' | 'portfolio'
      label: string
      hint: string
    }>
    cityLabel: string
    cityHint: string
    cityPlaceholder: string
    unitsLabel: string
    unitsHint: string
    rentLabel: string
    rentHint: string
    rentPlaceholder: string
    tenancyLabel: string
    tenancyOptions: Array<{
      value: 'fully_rented' | 'partially_rented' | 'long_term_tenants' | 'mixed'
      label: string
    }>
    nameLabel: string
    namePlaceholder: string
    emailLabel: string
    emailHint: string
    emailPlaceholder: string
    phoneLabel: string
    phoneHint: string
    phonePlaceholder: string
    preferredContactLabel: string
    contactOptions: Array<{
      value: 'phone' | 'email' | 'whatsapp'
      label: string
    }>
    notesLabel: string
    notesPlaceholder: string
    privacyText: string
    privacyLinkText: string
    prevButton: string
    nextButton: string
    submitButton: string
    submittingButton: string
    successTitle: string
    successRefLabel: string
    successNextSteps: string
    successAnother: string
    validation: {
      requiredCity: string
      requiredUnits: string
      requiredName: string
      invalidEmail: string
      invalidPhone: string
      requiredPrivacy: string
      genericError: string
    }
  }
  callbackModal: {
    title: string
    subtitle: string
    closeLabel: string
    nameLabel: string
    phoneLabel: string
    cityLabel: string
    timeLabel: string
    timeOptions: Array<{
      value: 'morning' | 'afternoon' | 'evening' | 'anytime'
      label: string
    }>
    privacyText: string
    submitButton: string
    submittingButton: string
    successTitle: string
    successRefLabel: string
    doneButton: string
  }
  about: {
    eyebrow: string
    title: string
    subtitle: string
    storyHeading: string
    storyParagraphs: string[]
    valuesHeading: string
    values: Array<{
      title: string
      description: string
    }>
    officesHeading: string
    offices: Array<{
      city: string
      role: string
      address: string
      phone: string
    }>
  }
  legal: {
    eyebrow: string
    title: string
    subtitle: string
    impressumTitle: string
    impressumLines: string[]
    privacyTitle: string
    privacyParagraphs: string[]
    disclaimerTitle: string
    disclaimerBody: string
  }
  footer: {
    tagline: string
    navigationTitle: string
    acquisitionsTitle: string
    contactTitle: string
    officesLine: string
    legalLink: string
    privacyLink: string
    copyright: string
    testBanner: string
  }
}

export const translations: Record<Language, TranslationContent> = {
  nl: {
    meta: {
      homeTitle: 'Huurbaken | Directe Aankoop van Verhuurd Vastgoed in Duitsland',
      processTitle: 'Werkwijze | Huurbaken',
      criteriaTitle: 'Aankoopprofiel | Huurbaken',
      aboutTitle: 'Over Huurbaken | Duitse Directe Vastgoedkoper',
      contactTitle: 'Vrijblijvend Bod Aanvragen | Huurbaken',
      legalTitle: 'Impressum & Privacy (AVG/DSGVO) | Huurbaken',
    },
    nav: {
      skipToContent: 'Direct naar hoofdinhoud',
      home: 'Home',
      process: 'Werkwijze',
      criteria: 'Aankoopprofiel',
      about: 'Over ons',
      contact: 'Contact',
      callbackCta: 'Bel mij terug',
      primaryCta: 'Vrijblijvend bod',
      menuOpen: 'Menu openen',
      menuClose: 'Menu sluiten',
      languageLabel: 'Taal kiezen',
    },
    hero: {
      eyebrow: 'Duitse Directe Vastgoedkoper · Düsseldorf & Hamburg',
      headlineStart: 'Verkoop uw verhuurde woning ',
      headlineItalic: 'direct en discreet',
      headlineEnd: ' aan de eindbelegger.',
      subheadline:
        'Huurbaken koopt verhuurde woningen, appartementen en meergezinspanden rechtstreeks van eigenaren in Duitsland. Met eigen kapitaal, 0% makelaarskosten en volledig respect voor uw zittende huurders.',
      primaryCta: 'Ontvang binnen 48 uur een bod',
      secondaryCta: 'Bekijk onze werkwijze',
      trustLine: 'Geen openbare advertenties · Geen financieringsvoorbehoud · Notarieel in 14–21 dagen',
      cardTag: 'Direct uit eigen middelen',
      cardTitle: 'Zekerheid zonder makelaar',
      cardSubtitle: 'Wij nemen lopende huurcontracten en onderhoudsverplichtingen naadloos over (§ 566 BGB).',
      cardStatLabel: 'Gem. eerste reactie',
      cardStatValue: '< 24 uur',
      metrics: {
        volumeLabel: 'Aangekocht volume (test)',
        responseLabel: 'Persoonlijk contact',
        commissionLabel: 'Makelaarscourtage',
        closingLabel: 'Gem. tot notaris',
      },
    },
    marquee: {
      items: [
        '100% Eigen Kapitaal',
        '0% Makelaarskosten',
        'Geen Openbare Verkoop',
        'Alle Huurcontracten Behouden',
        'Overname As-Is',
        'Nederlands & Duits Spreekpunt',
        'Bindend Bod binnen 48 Uur',
      ],
    },
    why: {
      eyebrow: 'Waarom Eigenaren Kiezen voor Huurbaken',
      title: 'Rust, discretie en financiële zekerheid vanaf dag één.',
      subtitle:
        'Een verhuurd pand verkopen vraagt om een andere aanpak dan een lege woning. Wij halen elke onzekerheid uit het traject.',
      pillars: [
        {
          number: '01',
          title: 'Rechtstreekse koper, 0% courtage',
          description:
            'Wij zijn geen makelaar of bemiddelaar. Huurbaken koopt voor de eigen langetermijnportefeuille, waardoor u geen commissie betaalt en direct aan tafel zit met de beslisser.',
          detail: 'Geen tussenpersonen · Directe kapitaaltoezegging',
        },
        {
          number: '02',
          title: 'Volledige discretie & huurdersrust',
          description:
            'Uw bezit verschijnt nooit op ImmoScout24 of Funda. Geen groepsbezichtigingen, geen onrust in de buurt en volledige continuïteit voor uw huidige huurders.',
          detail: '100% off-market · § 566 BGB gewaarborgd',
        },
        {
          number: '03',
          title: 'Overname in huidige staat (as-is)',
          description:
            'Achterstallig onderhoud, verouderde verwarming, langlopende huurcontracten of een verdeelde erfenis: wij kopen het pand exact zoals het er vandaag bij staat.',
          detail: 'Geen renovatieplicht · Geen verrassingen',
        },
        {
          number: '04',
          title: 'Flexibele overdracht op uw tempo',
          description:
            'Wilt u binnen drie weken passeren bij de notaris, of liever pas volgend kwartaal vanwege fiscale planning? U bepaalt de datum van overdracht.',
          detail: 'Notaris naar keuze · Transparante afwikkeling',
        },
      ],
      comparison: {
        title: 'Direct verkopen aan Huurbaken vs. traditionele verkoop',
        traditionalLabel: 'Traditionele makelaar',
        huurbakenLabel: 'Huurbaken Direct',
        rows: [
          {
            topic: 'Makelaarskosten',
            traditional: '3,57% – 7,14% verkoopcommissie',
            huurbaken: '0% — u verkoopt rechtstreeks',
          },
          {
            topic: 'Privacy & publiciteit',
            traditional: 'Openbare advertenties & tientallen kijkers',
            huurbaken: 'Volledig discreet & maximaal één inspectie',
          },
          {
            topic: 'Financieringsrisico',
            traditional: 'Afhankelijk van bankgoedkeuring koper',
            huurbaken: 'Eigen liquide middelen, direct bewijsbaar',
          },
          {
            topic: 'Doorlooptijd tot bod',
            traditional: '3 tot 9 maanden onzekerheid',
            huurbaken: 'Persoonlijk contact in 24u, bod binnen 48u',
          },
        ],
      },
    },
    process: {
      eyebrow: 'In Vier Heldere Stappen',
      title: 'Van eerste kennismaking tot notariële zekerheid.',
      subtitle:
        'Een strak, transparant proces zonder papierrompslomp — begeleid door één vaste senior acquisitiemanager.',
      steps: [
        {
          step: '01',
          timeframe: '2 minuten',
          title: 'Laat uw gegevens achter',
          description:
            'Vul het korte formulier in met het type pand, de locatie en uw contactgegevens. Alle informatie wordt strikt vertrouwelijk behandeld.',
        },
        {
          step: '02',
          timeframe: 'Binnen 24 uur',
          title: 'Persoonlijk gesprek',
          description:
            'Uw vaste contactpersoon belt of mailt u in het Nederlands of Engels om uw wensen, huursituatie en eventuele bijzonderheden rustig door te nemen.',
        },
        {
          step: '03',
          timeframe: 'Binnen 48 uur',
          title: 'Vrijblijvend schriftelijk bod',
          description:
            'Op basis van het huuroverzicht en één korte bezichtiging ontvangt u een helder, marktconform en financieringsvrij aankoopvoorstel.',
        },
        {
          step: '04',
          timeframe: '14 – 21 dagen',
          title: 'Notaris & directe uitbetaling',
          description:
            'Akkoord? Dan stellen wij samen met uw voorkeursnotaris de koopakte op. De betaling en overname van huurders verlopen vlekkeloos.',
        },
      ],
      ctaPrompt: 'Benieuwd wat Huurbaken voor uw verhuurde pand kan bieden?',
      ctaButton: 'Start vrijblijvende aanvraag',
    },
    criteria: {
      eyebrow: 'Ons Aankoopprofiel',
      title: 'Wat Huurbaken rechtstreeks aankoopt.',
      subtitle:
        'Wij investeren voor de lange termijn in verhuurd Duits woonvastgoed — van een enkel verhuurd appartement tot complete meergezinspanden.',
      badge: 'Actief aankoopbudget 2026: €120M (testgegevens)',
      propertyTypesTitle: 'Type vastgoed',
      propertyTypes: [
        {
          name: 'Verhuurde appartementen',
          range: '1 – 5 eenheden',
          desc: 'Individuele verhuurde appartementen of etagewoningen in sterke Duitse woonsteden.',
        },
        {
          name: 'Meergezinspanden (Mehrfamilienhäuser)',
          range: '4 – 60 eenheden',
          desc: 'Klassieke Altbau-panden, naoorlogse woonblokken en verzorgde appartementencomplexen.',
        },
        {
          name: 'Woon-winkelpanden & portefeuilles',
          range: '€250k – €15M',
          desc: 'Gemengde panden met overwicht aan wonen (min. 65% woonoppervlak) of familieportefeuilles.',
        },
      ],
      regionsTitle: 'Focusregio’s in Duitsland',
      regions: [
        'Noordrijn-Westfalen (Düsseldorf, Keulen, Bonn, Essen, Münster)',
        'Hamburg & Metropoolregio Noord',
        'Berlijn, Potsdam & Leipzig',
        'Rijn-Main (Frankfurt, Wiesbaden, Mainz)',
        'Beieren & Baden-Württemberg (München, Neurenberg, Stuttgart)',
        'Duits-Nederlandse grenssteden (Aken, Kleef, Gronau, Nordhorn)',
      ],
      conditionsTitle: 'Staat & huursituatie',
      conditions: [
        'Volledig of gedeeltelijk verhuurd (ook langlopende oude contracten)',
        'Zowel gerenoveerd als met achterstallig onderhoud of verduurzamingsopgave',
        'Ook bij erfenissen, echtscheiding of vermogensoverdracht',
        'Directe aankoop via asset deal of share deal mogelijk',
      ],
      downloadNote: 'Twijfelt u of uw pand binnen ons profiel past? Wij denken graag vrijblijvend met u mee.',
      ctaButton: 'Bespreek uw pand met ons',
    },
    cases: {
      eyebrow: 'Recente Aankopen (Testgegevens)',
      title: 'Gerealiseerde overnames in verhuurde staat.',
      subtitle:
        'Een selectie uit onze geanonimiseerde test-referenties om te laten zien hoe snel en zorgvuldig Huurbaken te werk gaat.',
      unitsLabel: 'Eenheden',
      areaLabel: 'Woonoppervlak',
      rentLabel: 'Jaarhuur (netto)',
      closingLabel: 'Notaris in',
      daysUnit: 'dagen',
      testDataNotice: 'Let op: alle voorbeelden en cijfers op deze website zijn fictieve testgegevens voor Huurbaken.',
    },
    testimonials: {
      eyebrow: 'Ervaringen van Eigenaren',
      title: 'Vertrouwen gebouwd op nakomen van afspraken.',
      subtitle: 'Wat particuliere verhuurders en erfgenamen waarderen in onze directe werkwijze (testgegevens).',
    },
    faq: {
      eyebrow: 'Veelgestelde Vragen',
      title: 'Heldere antwoorden op belangrijke vragen.',
      subtitle: 'Alles wat u vooraf wilt weten over huurdersbescherming, kosten, discretie en onze waardebepaling.',
      expandAll: 'Alles openen',
      collapseAll: 'Alles sluiten',
      stillQuestions: 'Staat uw vraag er niet tussen? Wij staan u graag direct telefonisch te woord.',
      directCallCta: 'Vraag een terugbelverzoek aan',
    },
    leadForm: {
      eyebrow: 'Vrijblijvende Waardebepaling & Contact',
      title: 'Laat uw gegevens achter — wij nemen discreet contact met u op.',
      subtitle:
        'Vul uw pand- en contactgegevens in. Uw aanvraag is 100% vrijblijvend, kosteloos en wordt binnen 24 uur persoonlijk opgevolgd.',
      reassurance: [
        'Geen verplichtingen en 0% makelaarskosten',
        'Strikt vertrouwelijk behandeld conform AVG / DSGVO',
        'Direct contact met een senior acquisitiemanager',
      ],
      directDeskTitle: 'Direct contact met acquisitie',
      directDeskName: 'Hendrik Vermeer',
      directDeskRole: 'Hoofd Acquisitie · NL & DE',
      directDeskHours: 'Ma – Vr · 08:30 – 19:00 CET',
      directDeskPhone: '+49 211 890 4210',
      directDeskEmail: 'acquisitie@huurbaken.de',
      stepLabels: ['Type & Locatie', 'Huursituatie', 'Uw Gegevens'],
      step1Heading: '1. Over welk verhuurd pand gaat het?',
      step2Heading: '2. Korte indicatie van omvang & verhuur',
      step3Heading: '3. Waar mogen wij u discreet bereiken?',
      propertyTypeLabel: 'Selecteer het type vastgoed',
      propertyTypes: [
        { value: 'apartment', label: 'Verhuurd appartement', hint: 'Enkel appartement of etage' },
        { value: 'single_family', label: 'Verhuurde woning', hint: 'Eengezins- of tussenwoning' },
        { value: 'multi_family', label: 'Meergezinspand', hint: 'Mehrfamilienhaus (2+ eenheden)' },
        { value: 'mixed_use', label: 'Woon- / winkelpand', hint: 'Gecombineerd met bedrijfsruimte' },
        { value: 'portfolio', label: 'Portefeuille', hint: 'Meerdere objecten tegelijk' },
      ],
      cityLabel: 'Plaats of postcode van het pand',
      cityHint: 'Bijv. 40545 Düsseldorf, Hamburg of Keulen',
      cityPlaceholder: 'Bijv. Düsseldorf of 40545',
      unitsLabel: 'Aantal verhuurde eenheden',
      unitsHint: 'Schatting is voldoende',
      rentLabel: 'Maandelijkse netto huurinkomsten (€, optioneel)',
      rentHint: 'Nettokaltmiete per maand — helpt voor een snellere indicatie',
      rentPlaceholder: 'Bijv. 4850',
      tenancyLabel: 'Huidige huursituatie',
      tenancyOptions: [
        { value: 'fully_rented', label: 'Volledig verhuurd' },
        { value: 'partially_rented', label: 'Gedeeltelijk verhuurd' },
        { value: 'long_term_tenants', label: 'Langlopende huurders (10+ jaar)' },
        { value: 'mixed', label: 'Gemengd / bijzonder contract' },
      ],
      nameLabel: 'Uw volledige naam',
      namePlaceholder: 'Bijv. Jan van der Meer',
      emailLabel: 'E-mailadres',
      emailHint: 'Formaat: naam@voorbeeld.nl',
      emailPlaceholder: 'naam@voorbeeld.nl',
      phoneLabel: 'Telefoonnummer',
      phoneHint: 'Inclusief landcode indien buiten Duitsland (bijv. +31 of +49)',
      phonePlaceholder: '+31 6 12345678',
      preferredContactLabel: 'Voorkeur voor contact',
      contactOptions: [
        { value: 'phone', label: 'Telefonisch' },
        { value: 'email', label: 'E-mail' },
        { value: 'whatsapp', label: 'WhatsApp' },
      ],
      notesLabel: 'Aanvullende opmerkingen (optioneel)',
      notesPlaceholder: 'Bijv. gewenste verkooptermijn, onderhoudsstaat of beste tijdstip om te bellen...',
      privacyText: 'Ik ga akkoord dat Huurbaken mijn gegevens uitsluitend gebruikt om vertrouwelijk contact met mij op te nemen volgens de ',
      privacyLinkText: 'privacyverklaring (AVG/DSGVO)',
      prevButton: 'Vorige stap',
      nextButton: 'Volgende stap',
      submitButton: 'Verstuur aanvraag discreet',
      submittingButton: 'Bezig met verzenden...',
      successTitle: 'Uw aanvraag is discreet ontvangen',
      successRefLabel: 'Uw referentienummer',
      successNextSteps:
        'Een senior acquisitiemanager bekijkt uw gegevens en neemt binnen 24 uur via uw voorkeurskanaal contact met u op.',
      successAnother: 'Nog een pand aanmelden',
      validation: {
        requiredCity: 'Vul alstublieft de plaats of postcode van het pand in.',
        requiredUnits: 'Vul een geldig aantal eenheden in (minimaal 1).',
        requiredName: 'Vul alstublieft uw volledige naam in.',
        invalidEmail: 'Vul een geldig e-mailadres in, zoals naam@voorbeeld.nl.',
        invalidPhone: 'Vul een geldig telefoonnummer in zodat wij u kunnen bereiken.',
        requiredPrivacy: 'Bevestig alstublieft de privacyverklaring om uw aanvraag te versturen.',
        genericError: 'Controleer de gemarkeerde velden en probeer het opnieuw.',
      },
    },
    callbackModal: {
      title: 'Laat u terugbellen binnen 24 uur',
      subtitle: 'Laat uw naam en telefoonnummer achter. Geen keuzemenu’s — direct een adviseur aan de lijn.',
      closeLabel: 'Sluit terugbelvenster',
      nameLabel: 'Uw naam',
      phoneLabel: 'Telefoonnummer',
      cityLabel: 'Plaats van het pand (optioneel)',
      timeLabel: 'Wanneer komt het u het beste uit?',
      timeOptions: [
        { value: 'morning', label: 'Ochtend (09:00 – 12:00)' },
        { value: 'afternoon', label: 'Middag (12:00 – 17:30)' },
        { value: 'evening', label: 'Vroege avond (17:30 – 19:30)' },
        { value: 'anytime', label: 'Geen voorkeur' },
      ],
      privacyText: 'Ik stem in met eenmalig telefonisch contact door Huurbaken conform de privacyverklaring.',
      submitButton: 'Bel mij terug',
      submittingButton: 'Verzenden...',
      successTitle: 'Terugbelverzoek ingepland',
      successRefLabel: 'Referentie',
      doneButton: 'Sluiten',
    },
    about: {
      eyebrow: 'Over Huurbaken GmbH',
      title: 'Een Duits vastgoedhuis met een Nederlands oog voor helderheid.',
      subtitle:
        'Huurbaken is opgericht met één duidelijke overtuiging: het verkopen van verhuurd woonvastgoed moet rustig, transparant en respectvol verlopen — voor eigenaar én huurder.',
      storyHeading: 'Gebouwd op langetermijnbezit, niet op snelle doorverkoop.',
      storyParagraphs: [
        'Vanuit onze kantoren in Düsseldorf en Hamburg verwerft Huurbaken verhuurde woningen en meergezinspanden voor onze eigen langetermijnportefeuille. Omdat wij zelf de eindbelegger zijn, rekenen wij geen makelaarscourtage en zijn wij niet afhankelijk van externe financieringsrondes.',
        'Veel van onze verkopers zijn particuliere eigenaren, families of Nederlandse beleggers met vastgoed in Duitsland die na jaren beheer kiezen voor ontzorging. Wij combineren Duitse juridische degelijkheid met directe, transparante communicatie in zowel het Nederlands als het Engels.',
      ],
      valuesHeading: 'Onze vier vaste beloftes',
      values: [
        {
          title: 'Afspraak is afspraak',
          description: 'Wij heronderhandelen niet vlak voor de notaris. Het schriftelijke bod dat u accepteert is de prijs die wordt betaald.',
        },
        {
          title: 'Respect voor huurders',
          description: 'Goede huurders zijn het fundament van elk pand. Bestaande huurovereenkomsten blijven onveranderd van kracht.',
        },
        {
          title: 'Volledige discretie',
          description: 'Elke waardering en onderhandeling blijft binnenskamers — zonder borden in de tuin of vermelding op verkoopsites.',
        },
        {
          title: 'Eigen kapitaal & snelheid',
          description: 'Korte beslijnen binnen onze investeringscommissie zorgen voor een bindend antwoord binnen 48 uur.',
        },
      ],
      officesHeading: 'Onze Duitse vestigingen (testgegevens)',
      offices: [
        {
          city: 'Düsseldorf (Hoofdkantoor)',
          role: 'Acquisitie West & Grensregio',
          address: 'Königsallee 60F, 40212 Düsseldorf, Duitsland',
          phone: '+49 211 890 4210',
        },
        {
          city: 'Hamburg',
          role: 'Acquisitie Noord & Oost',
          address: 'Neuer Wall 42, 20354 Hamburg, Duitsland',
          phone: '+49 40 3099 8140',
        },
      ],
    },
    legal: {
      eyebrow: 'Juridische Informatie & Privacy',
      title: 'Impressum & Privacyverklaring (DSGVO / AVG)',
      subtitle: 'Transparantie en gegevensbescherming zijn essentieel in de Duitse en Nederlandse vastgoedpraktijk.',
      impressumTitle: 'Impressum (fictieve testgegevens)',
      impressumLines: [
        'Huurbaken Immobilien GmbH (Fictief bedrijf — uitsluitend testgegevens)',
        'Königsallee 60F, 40212 Düsseldorf, Bondsrepubliek Duitsland',
        'Handelsregister: Amtsgericht Düsseldorf · HRB 99412 (test)',
        'Directie: Hendrik Vermeer, Dr. Clara Lindemann',
        'E-mail: acquisitie@huurbaken.de · Tel: +49 211 890 4210',
      ],
      privacyTitle: 'Gegevensverwerking & Discretie',
      privacyParagraphs: [
        'Wanneer u via deze website uw pand- en contactgegevens achterlaat, verwerken wij deze uitsluitend om uw vastgoed te beoordelen en persoonlijk contact met u op te nemen (art. 6 lid 1 sub b AVG/DSGVO).',
        'Wij verkopen of delen uw gegevens nooit met makelaars, advertentieportalen of derden. U kunt op elk moment verzoeken om inzage of verwijdering van uw gegevens.',
      ],
      disclaimerTitle: 'Kennisgeving Testomgeving',
      disclaimerBody:
        'Huurbaken is een fictief Duits vastgoedbedrijf. Alle getoonde portefeuillecijfers, referenties, adressen en contactgegevens zijn testgegevens voor demonstratiedoeleinden.',
    },
    footer: {
      tagline:
        'Duitse directe vastgoedkoper voor verhuurde woningen en meergezinspanden. Discreet, kapitaalkrachtig en zonder makelaarskosten.',
      navigationTitle: 'Navigatie',
      acquisitionsTitle: 'Direct Contact',
      contactTitle: 'Kantoren (Duitsland)',
      officesLine: 'Düsseldorf · Hamburg',
      legalLink: 'Impressum',
      privacyLink: 'Privacy (AVG / DSGVO)',
      copyright: '© 2026 Huurbaken Immobilien GmbH. Alle rechten voorbehouden.',
      testBanner: 'Demonstratiewebsite met testgegevens · Fictief Duits vastgoedbedrijf',
    },
  },
  en: {
    meta: {
      homeTitle: 'Huurbaken | Direct Acquisition of Rented Properties in Germany',
      processTitle: 'How It Works | Huurbaken',
      criteriaTitle: 'Acquisition Profile | Huurbaken',
      aboutTitle: 'About Huurbaken | German Direct Property Buyer',
      contactTitle: 'Request a Direct Offer | Huurbaken',
      legalTitle: 'Legal Notice & Privacy (GDPR/DSGVO) | Huurbaken',
    },
    nav: {
      skipToContent: 'Skip to main content',
      home: 'Home',
      process: 'How it works',
      criteria: 'What we buy',
      about: 'About us',
      contact: 'Contact',
      callbackCta: 'Request callback',
      primaryCta: 'Get an offer',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
      languageLabel: 'Select language',
    },
    hero: {
      eyebrow: 'German Principal Property Buyer · Düsseldorf & Hamburg',
      headlineStart: 'Sell your rented home or building ',
      headlineItalic: 'directly & discreetly',
      headlineEnd: ' to the end buyer.',
      subheadline:
        'Huurbaken buys tenanted apartments, houses, and multi-family buildings directly from property owners across Germany. Backed by our own equity, 0% brokerage fees, and complete respect for sitting tenants.',
      primaryCta: 'Request a non-binding offer',
      secondaryCta: 'See how it works',
      trustLine: 'No public listings · No financing contingencies · Notary closing in 14–21 days',
      cardTag: '100% Equity Backed',
      cardTitle: 'Direct certainty, zero brokerage',
      cardSubtitle: 'We assume all existing tenancy agreements and maintenance obligations seamlessly (§ 566 BGB).',
      cardStatLabel: 'Avg. first response',
      cardStatValue: '< 24 hrs',
      metrics: {
        volumeLabel: 'Acquired volume (test)',
        responseLabel: 'Personal response',
        commissionLabel: 'Broker commission',
        closingLabel: 'Avg. notary closing',
      },
    },
    marquee: {
      items: [
        '100% Own Equity',
        '0% Brokerage Fees',
        'Strictly Off-Market',
        'All Existing Leases Honored',
        'Purchased As-Is',
        'Bilingual EN & NL Desk',
        'Written Offer Within 48 Hours',
      ],
    },
    why: {
      eyebrow: 'Why Property Owners Choose Huurbaken',
      title: 'Clarity, discretion, and capital certainty from the very first conversation.',
      subtitle:
        'Selling a rented property is fundamentally different from selling a vacant home. We remove every source of friction and delay.',
      pillars: [
        {
          number: '01',
          title: 'Principal buyer, 0% commission',
          description:
            'We are not brokers or intermediaries. Huurbaken acquires for its own long-term portfolio, meaning you pay zero commission and speak directly with decision-makers.',
          detail: 'No middlemen · Direct equity commitment',
        },
        {
          number: '02',
          title: 'Absolute discretion & tenant peace',
          description:
            'Your property never appears on ImmoScout24 or public portals. No crowds of viewers, no neighborhood gossip, and zero disruption to your tenants.',
          detail: '100% off-market · § 566 BGB protected',
        },
        {
          number: '03',
          title: 'Bought strictly as-is',
          description:
            'Deferred repairs, aging heating systems, legacy below-market leases, or shared inheritances: we buy the property in its exact current condition.',
          detail: 'No renovations required · No surprises',
        },
        {
          number: '04',
          title: 'Closing timeline on your terms',
          description:
            'Need notary execution within three weeks, or prefer a handover next quarter for tax planning? We align the closing date around your schedule.',
          detail: 'Notary of your choice · Clean execution',
        },
      ],
      comparison: {
        title: 'Selling directly to Huurbaken vs. a traditional broker sale',
        traditionalLabel: 'Traditional broker',
        huurbakenLabel: 'Huurbaken Direct',
        rows: [
          {
            topic: 'Brokerage fees',
            traditional: '3.57% – 7.14% sales commission',
            huurbaken: '0% — direct purchase with own funds',
          },
          {
            topic: 'Privacy & viewings',
            traditional: 'Public portals & repeated tenant disruptions',
            huurbaken: 'Strictly confidential & single quiet walkthrough',
          },
          {
            topic: 'Financing certainty',
            traditional: 'Dependent on buyer mortgage approval',
            huurbaken: 'Immediate equity proof, no bank contingency',
          },
          {
            topic: 'Time to binding offer',
            traditional: '3 to 9 months of uncertainty',
            huurbaken: 'Personal call within 24h, offer within 48h',
          },
        ],
      },
    },
    process: {
      eyebrow: 'Four Transparent Steps',
      title: 'From initial inquiry to notary certainty.',
      subtitle:
        'A calm, structured acquisition process without red tape — led from start to finish by one dedicated senior acquisition manager.',
      steps: [
        {
          step: '01',
          timeframe: '2 minutes',
          title: 'Leave your details',
          description:
            'Share your property type, location, and contact details via our short form. Every inquiry is handled in strict confidence.',
        },
        {
          step: '02',
          timeframe: 'Within 24 hours',
          title: 'Personal consultation',
          description:
            'Your dedicated acquisition manager calls or emails you in English or Dutch to discuss the property, tenancy setup, and your preferred timeline.',
        },
        {
          step: '03',
          timeframe: 'Within 48 hours',
          title: 'Non-binding written offer',
          description:
            'After reviewing the rent roll and a single discreet inspection, we present a clear, fair, equity-backed purchase offer.',
        },
        {
          step: '04',
          timeframe: '14 – 21 days',
          title: 'Notary signing & payout',
          description:
            'Once accepted, we prepare the purchase deed with a notary of your choice. Payment and tenant transition are completed smoothly.',
        },
      ],
      ctaPrompt: 'Curious what Huurbaken can offer for your tenanted property?',
      ctaButton: 'Start your non-binding inquiry',
    },
    criteria: {
      eyebrow: 'Our Acquisition Profile',
      title: 'What Huurbaken buys directly.',
      subtitle:
        'We invest long-term in tenanted German residential real estate — from individual rented apartments to full multi-family buildings.',
      badge: 'Active 2026 acquisition capital: €120M (test data)',
      propertyTypesTitle: 'Target asset classes',
      propertyTypes: [
        {
          name: 'Rented Apartments',
          range: '1 – 5 units',
          desc: 'Individual tenanted condominiums or rented flats in resilient German residential districts.',
        },
        {
          name: 'Multi-Family Buildings (Mehrfamilienhäuser)',
          range: '4 – 60 units',
          desc: 'Classic pre-war Altbau buildings, post-war apartment blocks, and residential complexes.',
        },
        {
          name: 'Mixed-Use & Family Portfolios',
          range: '€250k – €15M',
          desc: 'Residential-led mixed buildings (min. 65% residential area) and multi-asset family holdings.',
        },
      ],
      regionsTitle: 'Primary German regions',
      regions: [
        'North Rhine-Westphalia (Düsseldorf, Cologne, Bonn, Essen, Münster)',
        'Hamburg & Northern Metropolitan Region',
        'Berlin, Potsdam & Leipzig',
        'Rhine-Main (Frankfurt, Wiesbaden, Mainz)',
        'Bavaria & Baden-Württemberg (Munich, Nuremberg, Stuttgart)',
        'German–Dutch border corridor (Aachen, Kleve, Gronau, Nordhorn)',
      ],
      conditionsTitle: 'Condition & tenancy profile',
      conditions: [
        'Fully or partially rented (including long-standing legacy leases)',
        'Well-maintained properties as well as buildings needing CapEx or energy upgrades',
        'Inherited properties, co-ownership dissolutions, or retirement exits',
        'Flexible acquisition via asset deal or share deal',
      ],
      downloadNote: 'Unsure whether your property fits our exact criteria? Leave your details — we review every inquiry individually.',
      ctaButton: 'Discuss your property with us',
    },
    cases: {
      eyebrow: 'Recent Acquisitions (Test Data)',
      title: 'Completed off-market tenanted purchases.',
      subtitle:
        'A curated set of anonymized test-data case studies illustrating Huurbaken’s speed, discretion, and certainty of execution.',
      unitsLabel: 'Units',
      areaLabel: 'Living Area',
      rentLabel: 'Annual Net Rent',
      closingLabel: 'Notarized in',
      daysUnit: 'days',
      testDataNotice: 'Note: All case studies, portfolio figures, and names on this site are fictional test data for Huurbaken.',
    },
    testimonials: {
      eyebrow: 'Property Owner Voices',
      title: 'Trust earned by keeping every word.',
      subtitle: 'What private landlords and heirs value about selling directly to Huurbaken (test data).',
    },
    faq: {
      eyebrow: 'Frequently Asked Questions',
      title: 'Clear answers before you make a decision.',
      subtitle: 'Everything property owners ask about tenant protection, zero fees, privacy, and how we determine our offer.',
      expandAll: 'Expand all',
      collapseAll: 'Collapse all',
      stillQuestions: 'Have a specific situation in mind? Speak directly with our acquisition desk.',
      directCallCta: 'Request a direct callback',
    },
    leadForm: {
      eyebrow: 'Direct Valuation & Owner Contact',
      title: 'Leave your details — we will reach out discreetly.',
      subtitle:
        'Share a few details about your rented property and how to reach you. 100% free, non-binding, with a personal response within 24 hours.',
      reassurance: [
        'Zero obligation and 0% brokerage commission',
        'Handled strictly confidentially under GDPR / DSGVO',
        'Direct line to a senior German acquisition manager',
      ],
      directDeskTitle: 'Direct acquisition desk',
      directDeskName: 'Hendrik Vermeer',
      directDeskRole: 'Head of Acquisitions · DE & NL',
      directDeskHours: 'Mon – Fri · 08:30 – 19:00 CET',
      directDeskPhone: '+49 211 890 4210',
      directDeskEmail: 'acquisitions@huurbaken.de',
      stepLabels: ['Property & City', 'Tenancy Details', 'Your Contact'],
      step1Heading: '1. What type of rented property do you own?',
      step2Heading: '2. Brief overview of size & rental income',
      step3Heading: '3. How may we contact you discreetly?',
      propertyTypeLabel: 'Select property category',
      propertyTypes: [
        { value: 'apartment', label: 'Rented Apartment', hint: 'Single condominium or flat' },
        { value: 'single_family', label: 'Rented House', hint: 'Single-family or townhouse' },
        { value: 'multi_family', label: 'Multi-Family Building', hint: 'Mehrfamilienhaus (2+ units)' },
        { value: 'mixed_use', label: 'Mixed-Use Building', hint: 'Residential with ground-floor retail' },
        { value: 'portfolio', label: 'Portfolio', hint: 'Multiple rented properties' },
      ],
      cityLabel: 'City or postal code of the property',
      cityHint: 'E.g. 40545 Düsseldorf, Hamburg, or Munich',
      cityPlaceholder: 'E.g. Düsseldorf or 40545',
      unitsLabel: 'Number of rented units',
      unitsHint: 'An estimate is completely fine',
      rentLabel: 'Monthly net rental income (€, optional)',
      rentHint: 'Nettokaltmiete per month — helps us prepare a sharper initial range',
      rentPlaceholder: 'E.g. 4850',
      tenancyLabel: 'Current tenancy status',
      tenancyOptions: [
        { value: 'fully_rented', label: 'Fully rented' },
        { value: 'partially_rented', label: 'Partially rented' },
        { value: 'long_term_tenants', label: 'Long-term tenants (10+ years)' },
        { value: 'mixed', label: 'Mixed / special lease terms' },
      ],
      nameLabel: 'Your full name',
      namePlaceholder: 'E.g. Dr. Thomas Weber',
      emailLabel: 'Email address',
      emailHint: 'Format: name@example.com',
      emailPlaceholder: 'name@example.com',
      phoneLabel: 'Telephone number',
      phoneHint: 'Include country code if outside Germany (e.g. +49 or +31)',
      phonePlaceholder: '+49 211 1234567',
      preferredContactLabel: 'Preferred contact method',
      contactOptions: [
        { value: 'phone', label: 'Phone call' },
        { value: 'email', label: 'Email' },
        { value: 'whatsapp', label: 'WhatsApp' },
      ],
      notesLabel: 'Additional notes (optional)',
      notesPlaceholder: 'E.g. preferred closing date, maintenance notes, or best time to reach you...',
      privacyText: 'I agree that Huurbaken may use my details solely to contact me confidentially regarding my property, in accordance with the ',
      privacyLinkText: 'Privacy Notice (GDPR/DSGVO)',
      prevButton: 'Previous step',
      nextButton: 'Continue',
      submitButton: 'Submit details discreetly',
      submittingButton: 'Submitting securely...',
      successTitle: 'Your details have been received discreetly',
      successRefLabel: 'Your reference number',
      successNextSteps:
        'A senior acquisition manager is reviewing your inquiry and will reach out via your preferred channel within 24 hours.',
      successAnother: 'Submit another property',
      validation: {
        requiredCity: 'Please enter the city or postal code of the property.',
        requiredUnits: 'Please enter a valid number of units (at least 1).',
        requiredName: 'Please enter your full name.',
        invalidEmail: 'Please enter a valid email address in the format name@example.com.',
        invalidPhone: 'Please enter a valid telephone number so we can reach you.',
        requiredPrivacy: 'Please accept the privacy notice before submitting your inquiry.',
        genericError: 'Please review the highlighted fields and try again.',
      },
    },
    callbackModal: {
      title: 'Request a callback within 24 hours',
      subtitle: 'Leave your name and phone number. No call centers — speak directly with an acquisition advisor.',
      closeLabel: 'Close callback dialog',
      nameLabel: 'Your name',
      phoneLabel: 'Telephone number',
      cityLabel: 'Property city (optional)',
      timeLabel: 'Best time to reach you',
      timeOptions: [
        { value: 'morning', label: 'Morning (09:00 – 12:00)' },
        { value: 'afternoon', label: 'Afternoon (12:00 – 17:30)' },
        { value: 'evening', label: 'Early evening (17:30 – 19:30)' },
        { value: 'anytime', label: 'Anytime' },
      ],
      privacyText: 'I consent to a confidential callback from Huurbaken under the Privacy Notice.',
      submitButton: 'Call me back',
      submittingButton: 'Scheduling...',
      successTitle: 'Callback scheduled',
      successRefLabel: 'Reference',
      doneButton: 'Close',
    },
    about: {
      eyebrow: 'About Huurbaken GmbH',
      title: 'A German residential investment house built on calm certainty.',
      subtitle:
        'Huurbaken was founded around one simple principle: selling a rented property should feel discreet, transparent, and respectful — for owners and tenants alike.',
      storyHeading: 'Built for long-term stewardship, never short-term flipping.',
      storyParagraphs: [
        'Operating from Düsseldorf and Hamburg, Huurbaken acquires tenanted homes and multi-family buildings directly for our own long-term portfolio. Because we buy as principal with our own capital, sellers pay zero brokerage commission and face zero mortgage contingencies.',
        'Many of our sellers are private landlords, multi-generational heirs, or Dutch cross-border investors owning German real estate who want a clean, reliable exit. We unite German legal rigor with direct, straightforward communication in English and Dutch.',
      ],
      valuesHeading: 'Our four non-negotiable principles',
      values: [
        {
          title: 'Word as bond',
          description: 'We never renegotiate at the notary table. The written offer we agree on is the exact sum transferred.',
        },
        {
          title: 'Tenant continuity',
          description: 'Reliable tenants are the heart of every building. Existing rental contracts remain completely untouched.',
        },
        {
          title: 'Quiet execution',
          description: 'Every valuation and negotiation stays private — no public listings, no yard signs, no disruption.',
        },
        {
          title: 'Equity-backed speed',
          description: 'Short internal investment committee lines mean you receive a binding answer within 48 hours.',
        },
      ],
      officesHeading: 'Our German Offices (Test Data)',
      offices: [
        {
          city: 'Düsseldorf (Headquarters)',
          role: 'Acquisitions West & Border Corridor',
          address: 'Königsallee 60F, 40212 Düsseldorf, Germany',
          phone: '+49 211 890 4210',
        },
        {
          city: 'Hamburg',
          role: 'Acquisitions North & East',
          address: 'Neuer Wall 42, 20354 Hamburg, Germany',
          phone: '+49 40 3099 8140',
        },
      ],
    },
    legal: {
      eyebrow: 'Legal Notice & Privacy',
      title: 'Impressum & Privacy Notice (GDPR / DSGVO)',
      subtitle: 'Institutional transparency and strict data protection are foundational to German and Dutch real estate.',
      impressumTitle: 'Legal Notice / Impressum (Fictional Test Data)',
      impressumLines: [
        'Huurbaken Immobilien GmbH (Fictional company — test data only)',
        'Königsallee 60F, 40212 Düsseldorf, Federal Republic of Germany',
        'Commercial Register: Amtsgericht Düsseldorf · HRB 99412 (test)',
        'Managing Directors: Hendrik Vermeer, Dr. Clara Lindemann',
        'Email: acquisitions@huurbaken.de · Tel: +49 211 890 4210',
      ],
      privacyTitle: 'Data Protection & Discretion',
      privacyParagraphs: [
        'When you submit your property and contact details through this website, we process them exclusively to evaluate your property and contact you confidentially (Art. 6(1)(b) GDPR/DSGVO).',
        'We never sell, publish, or share your information with brokers, portals, or third parties. You may request access to or deletion of your data at any time.',
      ],
      disclaimerTitle: 'Test Data Notice',
      disclaimerBody:
        'Huurbaken is a fictional German company created for demonstration purposes. All portfolio metrics, case studies, addresses, and testimonials represent test data only.',
    },
    footer: {
      tagline:
        'German principal real estate buyer of rented homes and multi-family buildings. Discreet, equity-backed, and zero broker fees.',
      navigationTitle: 'Navigation',
      acquisitionsTitle: 'Direct Desk',
      contactTitle: 'Offices (Germany)',
      officesLine: 'Düsseldorf · Hamburg',
      legalLink: 'Impressum',
      privacyLink: 'Privacy (GDPR / DSGVO)',
      copyright: '© 2026 Huurbaken Immobilien GmbH. All rights reserved.',
      testBanner: 'Demonstration website with test data only · Fictional German real estate company',
    },
  },
}

