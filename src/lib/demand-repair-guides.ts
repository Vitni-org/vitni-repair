import type { LearningGuide } from "./learning-guides";
import { moreDemandRepairGuides } from "./more-demand-repair-guides";

export const demandRepairGuides = [
  {
    slug: "fix-running-toilet",
    sector: "Home fixtures",
    searchTerms: [
      "running toilet",
      "toilet keeps running",
      "toilet keeps running after flushing",
      "toilet won't stop running",
      "toilet constantly refills",
      "chasse d'eau qui coule",
      "wc qui coule en continu",
    ],
    datePublished: "2026-12-12",
    expertReviewed: false,
    source: {
      publisher: "Kohler",
      title: "How to Fix a Running Toilet",
      url: "https://www.kohler.com/en/inspiration/articles/how-to/how-to-fix-a-running-toilet",
    },
    additionalSources: [
      {
        publisher: "Geberit",
        title: "Manuel de montage des systèmes sanitaires",
        url: "https://www.geberit.fr/_assets/local-media/catalogues/fichiers-pdf/manuel-de-montage-systmes-sanitaires-1-3.pdf#page=194",
      },
      { publisher: "EPA WaterSense", title: "Test your toilet for leaks", url: "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1017K41.TXT" },
    ],
    relatedLinks: [{ href: "/learn/unclog-toilet/", en: "Unclog a toilet when the bowl backs up", fr: "Déboucher des WC quand l’eau remonte" }],
    en: {
      title: "How to fix a toilet that keeps running",
      description: "Use the tank water level to tell a fill-valve problem from a flush-seal leak, then check whether the toilet stops refilling.",
      answer:
        "If a toilet keeps running after a flush, look at the water level in the tank. Water flowing into the overflow tube points to the float or fill valve. If the level stays below the overflow but water trickles into the bowl, check whether the flush seal is closing fully.",
      sections: [
        {
          heading: "Watch where the tank water goes",
          text: "On an exposed cistern, lift the lid with both hands and set it flat on a towel. Flush once and watch the refill. If the water reaches the top of the overflow tube and runs into it, start with the float and fill valve. If it stays below the overflow and the bowl keeps trickling, start with the flush seal.",
        },
        {
          heading: "Check the float or the flush seal",
          text: "If the float is stuck, check whether it moves freely. Adjust the shutoff level to the tank’s marked waterline using the model’s instructions. For a flush valve that will not close, check that the lever or chain releases fully, if fitted. Close the toilet’s shutoff valve and flush to empty the tank before inspecting an accessible flapper or canister seal. A worn seal needs a model-compatible replacement.",
        },
        {
          heading: "Refill and check twice",
          text: "Reopen the shutoff valve and check that the tank stops filling below the overflow and that the bowl stays still for several minutes. Flush again to confirm. Stop if the shutoff valve is stuck, the tank is cracked, water is leaking onto the floor, or a concealed cistern needs access beyond the manufacturer’s service instructions.",
        },
      ],
      questions: [
        {
          question: "Why does my toilet refill even when nobody flushes?",
          answer:
            "A slow leak from the tank into the bowl can lower the water just enough to trigger a refill. Check the flush seal and linkage first if the tank level stays below the overflow.",
        },
        {
          question: "How can I check for a silent tank leak?",
          answer:
            "Put a few drops of food colouring in the tank after it fills. Wait 10 minutes without flushing. Colour in the bowl points to a tank-to-bowl leak. Flush immediately after the test to avoid staining.",
        },
        {
          question: "Can I leave the water off until it is repaired?",
          answer:
            "Yes, if the toilet’s own shutoff valve closes easily and stays dry. Close it gently and leave the toilet out of use until the fault is fixed. Get help if the valve is stuck or leaks.",
        },
      ],
    },
    fr: {
      title: "Comment réparer une chasse d’eau qui coule en continu",
      description: "Observez le niveau d’eau dans le réservoir pour distinguer un problème de flotteur d’une fuite au joint de chasse.",
      answer:
        "Si l’eau continue de couler après la chasse, observez le niveau dans le réservoir. Si l’eau passe par le trop-plein, vérifiez le flotteur et le robinet de remplissage. Si le niveau reste sous le trop-plein mais qu’un filet d’eau coule dans la cuvette, vérifiez que le joint de chasse ferme bien.",
      sections: [
        {
          heading: "Observer où passe l’eau",
          text: "Si le réservoir est apparent, soulevez le couvercle à deux mains et posez-le à plat sur une serviette. Tirez la chasse une fois et observez le remplissage. Si l’eau se déverse dans le tube de trop-plein, commencez par le flotteur et le robinet de remplissage. Si elle reste sous le trop-plein et coule encore dans la cuvette, vérifiez le joint de chasse.",
        },
        {
          heading: "Vérifier le flotteur ou le joint de chasse",
          text: "Si le flotteur se coince, vérifiez qu’il bouge librement. Réglez l’arrêt du remplissage au repère du réservoir en suivant la notice. Si le mécanisme de chasse ferme mal, vérifiez que la commande ou la chaînette revient bien en position de repos, selon le modèle. Fermez le robinet d’arrêt et tirez la chasse pour vider le réservoir avant d’examiner un clapet ou un joint accessible. Si le joint est usé, choisissez une pièce compatible avec le modèle.",
        },
        {
          heading: "Remplir et contrôler deux fois",
          text: "Rouvrez le robinet d’arrêt. Vérifiez que le remplissage s’arrête sous le trop-plein et que l’eau reste immobile dans la cuvette pendant quelques minutes. Tirez de nouveau la chasse pour confirmer. Arrêtez si le robinet d’arrêt est bloqué, si le réservoir est fissuré, si l’eau coule au sol ou si l’accès à un réservoir encastré dépasse ce que prévoit la notice.",
        },
      ],
      questions: [
        {
          question: "Pourquoi le réservoir se remplit-il tout seul ?",
          answer:
            "Une petite fuite vers la cuvette peut faire baisser le niveau jusqu’au déclenchement du remplissage. Si l’eau reste sous le trop-plein, vérifiez d’abord le joint et sa commande.",
        },
        {
          question: "Comment repérer une fuite silencieuse ?",
          answer:
            "Versez quelques gouttes de colorant alimentaire dans le réservoir plein. Attendez 10 minutes sans tirer la chasse. Si la couleur apparaît dans la cuvette, l’eau fuit du réservoir vers la cuvette. Tirez aussitôt la chasse après le test pour éviter les taches.",
        },
        {
          question: "Puis-je laisser l’arrivée d’eau fermée en attendant ?",
          answer:
            "Oui, si le robinet d’arrêt des WC se ferme facilement et reste sec. Fermez-le sans forcer et n’utilisez plus les WC jusqu’à la réparation. Demandez de l’aide si le robinet est bloqué ou fuit.",
        },
      ],
    },
  },
  {
    slug: "unclog-toilet",
    sector: "Home fixtures",
    searchTerms: [
      "clogged toilet",
      "how to unclog a toilet",
      "unclog toilet",
      "toilet won't flush clogged",
      "toilet bowl water rising",
      "wc bouché",
      "wc bouchés",
      "déboucher les toilettes",
      "déboucher un wc",
    ],
    datePublished: "2026-12-12",
    expertReviewed: false,
    source: {
      publisher: "American Standard",
      title: "How to Unclog a Toilet",
      url: "https://www.americanstandard.ca/blogs/how-to/how-to-unclog-a-toilet-american-standard",
    },
    additionalSources: [
      {
        publisher: "City of Madison",
        title: "Sewer Backups",
        url: "https://www.cityofmadison.com/engineering/sanitary-sewer/education/sewer-backups",
      },
    ],
    relatedLinks: [
      {
        href: "/learn/fix-running-toilet/",
        en: "Fix a toilet that keeps running after a flush",
        fr: "Réparer une chasse d’eau qui coule en continu",
      },
    ],
    en: {
      title: "How to unclog a toilet without overflowing it",
      description: "Stop the bowl from filling, use a toilet plunger, and check whether the blockage affects other drains.",
      answer:
        "If the toilet bowl rises or drains slowly after a flush, stop flushing. Close the toilet’s shutoff valve if it turns easily. Once the bowl is well below the rim, use a toilet plunger with a flange that fits the outlet. If other drains back up too, stop and call a plumber.",
      sections: [
        {
          heading: "Prevent an overflow",
          text: "Keep the toilet out of use while the water level is high. Shut off the supply at the toilet if you can turn the valve without force. Put on waterproof gloves and protect the floor. If the bowl stays close to the rim or someone has already added a chemical drain cleaner, stop and call a plumber. Tell them what was used.",
        },
        {
          heading: "Use a plunger that seals the outlet",
          text: "Place a flanged toilet plunger over the outlet with enough water to cover the cup and room below the rim for movement. Push gently at first to expel trapped air without splashing. Keep the seal and use several controlled strokes, then lift the plunger to see whether the level drops. Avoid chemical drain cleaners.",
        },
        {
          heading: "Test only after the level falls",
          text: "When the bowl has returned to its normal level, pour in a small amount of water slowly and check that it drains. If it does, reopen the valve and try one flush while you watch the bowl. Stop if the level rises again, a solid object is suspected, or several drains gurgle or back up. Repeated clogs warrant a plumber.",
        },
      ],
      questions: [
        {
          question: "What if I do not have a toilet plunger?",
          answer:
            "Leave the toilet out of use until you can get a flanged plunger or help. A flat sink plunger may have trouble sealing the curved outlet.",
        },
        {
          question: "Why does the shower gurgle when I flush?",
          answer: "Several affected fixtures can point to a shared drain problem. Stop using the affected fixtures and have the drain checked.",
        },
      ],
    },
    fr: {
      title: "Comment déboucher des WC sans faire déborder la cuvette",
      description: "Évitez le débordement, utilisez une ventouse pour WC et repérez les signes d’un bouchon dans une évacuation commune.",
      answer:
        "Si l’eau monte dans la cuvette ou s’évacue lentement après la chasse, ne tirez plus la chasse. Fermez le robinet d’arrêt des WC s’il tourne facilement. Lorsque le niveau est bien redescendu sous le bord, utilisez une ventouse à collerette. Si d’autres évacuations refoulent aussi, appelez un plombier.",
      sections: [
        {
          heading: "Éviter le débordement",
          text: "N’utilisez plus les WC tant que le niveau est haut. Coupez l’arrivée d’eau au robinet des WC s’il tourne sans forcer. Enfilez des gants étanches et protégez le sol. Si l’eau reste près du bord ou si quelqu’un a déjà versé un déboucheur chimique, arrêtez et appelez un plombier. Indiquez-lui le produit utilisé.",
        },
        {
          heading: "Poser la ventouse sur l’orifice",
          text: "Placez une ventouse à collerette sur l’orifice. Il faut assez d’eau pour recouvrir la tête et assez d’espace sous le bord pour travailler. Appuyez doucement la première fois pour chasser l’air sans éclabousser. Gardez la ventouse bien plaquée pendant plusieurs mouvements contrôlés, puis soulevez-la pour voir si le niveau baisse. Évitez les déboucheurs chimiques.",
        },
        {
          heading: "Tester une fois le niveau redescendu",
          text: "Quand la cuvette a retrouvé son niveau normal, versez lentement un peu d’eau et vérifiez qu’elle s’évacue. Si c’est le cas, rouvrez le robinet et tirez la chasse une seule fois en surveillant la cuvette. Arrêtez si le niveau remonte, si vous soupçonnez la présence d’un objet solide ou si plusieurs évacuations gargouillent ou refoulent. En cas de bouchons répétés, consultez un plombier.",
        },
      ],
      questions: [
        {
          question: "Que faire si je n’ai pas de ventouse pour WC ?",
          answer:
            "Laissez les WC hors service jusqu’à ce que vous ayez une ventouse à collerette ou de l’aide. Une ventouse plate pour évier risque d’épouser moins bien l’orifice de la cuvette.",
        },
        {
          question: "Pourquoi la douche gargouille-t-elle quand je tire la chasse ?",
          answer:
            "Si plusieurs appareils sont touchés, le problème peut se situer dans une évacuation commune. Cessez de les utiliser et faites contrôler la canalisation.",
        },
      ],
    },
  },
  {
    slug: "dishwasher-not-draining",
    sector: "Appliances & electronics",
    searchTerms: [
      "dishwasher not draining",
      "dishwasher won't drain",
      "standing water in dishwasher",
      "lave-vaisselle ne vidange plus",
      "lave-vaisselle ne se vide pas",
      "eau stagnante lave-vaisselle",
    ],
    datePublished: "2026-12-12",
    expertReviewed: false,
    source: {
      publisher: "Bosch",
      title: "L’eau de mon lave-vaisselle ne s’évacue pas",
      url: "https://www.bosch-home.fr/nos-services/aide-en-ligne/assistance-lave-vaisselle/reparer/lave-vaisselle-n-evacue-pas-eau",
    },
    additionalSources: [
      {
        publisher: "Whirlpool",
        title: "Water Remains at the End of the Dishwasher Cycle",
        url: "https://producthelp.whirlpool.com/Dishwashers/Dishwasher/Operation/Not_Draining%2F%2FWater_Remains/Not_Draining_-_Water_Remain_at_End_of_Cycle_-_Dishwasher",
      },
      {
        publisher: "Whirlpool",
        title: "Dishwasher Not Draining",
        url: "https://producthelp.whirlpool.com/Dishwashers/Product_Info/Dishwasher_Product_Assistance/Dishwasher_Not_Draining",
      },
    ],
    relatedLinks: [
      { href: "/guides/unclog-kitchen-sink/", en: "Check a slow kitchen sink drain", fr: "Vérifier un évier qui se vide lentement" },
      {
        href: "/learn/washing-machine-not-draining/",
        en: "Troubleshoot a washing machine that won’t drain",
        fr: "Diagnostiquer un lave-linge qui ne vidange plus",
      },
    ],
    en: {
      title: "Dishwasher not draining? Check the filter and drain first",
      description: "Tell normal water in the filter well from a drainage fault, then check the accessible filter, sink drain and hose.",
      answer:
        "If water covers the bottom of the dishwasher after a completed cycle, note the error code and check the manual for the drain command. If the water stays, switch off and isolate the power before inspecting the removable filter. A little water confined to the filter well can be normal on some models.",
      sections: [
        {
          heading: "Confirm the cycle finished",
          text: "Check the display for a paused programme or drain error. If there is no leak or electrical warning sign, try the model’s cancel-and-drain command once, if provided. Check the manual for the normal water level around the filter.",
        },
        {
          heading: "Clean the filter with power isolated",
          text: "Turn the dishwasher off and disconnect it at the plug or correct breaker. Let hot water cool. Wear gloves, scoop out excess water and blot the rest to see the filter. Remove and rinse only the filter assembly the manual identifies as user-removable. Watch for glass and refit the filter securely.",
        },
        {
          heading: "Check the visible drain path",
          text: "See whether the sink drains normally. Look under the sink for a visible kink in the dishwasher hose without detaching it or moving the appliance. If the problem started right after installation, ask the installer to check the drain connection and, where fitted, the waste-disposal inlet. With the filter secured, restore power and check one drain cycle. If water remains, returns, or leaks, stop and arrange service.",
        },
      ],
      questions: [
        {
          question: "Is water under the filter always a problem?",
          answer:
            "Some models retain a small amount in the filter well. Water spread across the tub floor after a finished cycle, or water returning after draining, warrants a check.",
        },
        {
          question: "Should I buy a new drain pump?",
          answer:
            "A dirty filter, slow sink drain or installation fault can cause the same symptom. If the accessible checks do not resolve it, have the appliance diagnosed before buying parts.",
        },
      ],
    },
    fr: {
      title: "Lave-vaisselle qui ne vidange plus : vérifier le filtre et l’évacuation",
      description: "Distinguez l’eau résiduelle normale d’un défaut de vidange, puis vérifiez le filtre accessible, l’évier et le tuyau.",
      answer:
        "Si de l’eau recouvre le fond du lave-vaisselle après un cycle terminé, relevez le code d’erreur et consultez la notice pour lancer une vidange. Si l’eau reste, coupez l’alimentation électrique avant d’examiner le filtre amovible. Un peu d’eau dans le puits du filtre peut être normal selon le modèle.",
      sections: [
        {
          heading: "Vérifier que le programme est terminé",
          text: "Vérifiez si l’écran indique une pause ou un défaut de vidange. En l’absence de fuite ou de signe de problème électrique, essayez une fois la commande d’annulation et de vidange si la notice la prévoit. Vérifiez aussi quel niveau d’eau est normal autour du filtre.",
        },
        {
          heading: "Nettoyer le filtre hors tension",
          text: "Éteignez le lave-vaisselle et débranchez-le ou coupez le disjoncteur correspondant. Laissez refroidir l’eau. Avec des gants, retirez le plus gros de l’eau avec un récipient, puis épongez le reste pour voir le filtre. Retirez et rincez uniquement l’ensemble filtrant indiqué comme amovible dans la notice. Prenez garde aux éclats de verre et remontez le filtre correctement.",
        },
        {
          heading: "Examiner l’évacuation visible",
          text: "Vérifiez que l’évier se vide normalement. Regardez sous l’évier si le tuyau de vidange est plié, sans le débrancher ni déplacer la machine. Si la panne date de l’installation, demandez à l’installateur de vérifier le raccord et, le cas échéant, l’entrée du broyeur d’évier. Une fois le filtre fixé, rétablissez le courant et essayez une vidange. Si l’eau reste, revient ou fuit, arrêtez et contactez le service de réparation.",
        },
      ],
      questions: [
        {
          question: "De l’eau sous le filtre indique-t-elle toujours une panne ?",
          answer:
            "Certains modèles gardent un peu d’eau dans le puits du filtre. Vérifiez la vidange si l’eau recouvre le fond après le cycle ou revient après avoir été évacuée.",
        },
        {
          question: "Faut-il acheter une pompe de vidange ?",
          answer:
            "Un filtre encrassé, un évier qui se vide mal ou un problème d’installation peut donner le même symptôme. Si les vérifications accessibles ne suffisent pas, faites établir un diagnostic avant d’acheter une pièce.",
        },
      ],
    },
  },
  {
    slug: "phone-not-charging",
    sector: "Appliances & electronics",
    searchTerms: [
      "phone not charging",
      "phone won't charge",
      "iphone not charging",
      "android phone not charging",
      "téléphone ne charge plus",
      "iphone ne charge plus",
    ],
    datePublished: "2026-12-12",
    expertReviewed: false,
    source: {
      publisher: "Apple",
      title: "If your iPhone or iPod touch won’t charge",
      url: "https://support.apple.com/en-us/108805",
    },
    additionalSources: [
      {
        publisher: "Google Pixel",
        title: "Fix a Pixel phone that won’t charge or turn on",
        url: "https://support.google.com/pixelphone/answer/7167687",
      },
      { publisher: "Apple", title: "If you see a liquid-detection alert on your iPhone", url: "https://support.apple.com/en-us/102643" },
      {
        publisher: "Google Pixel",
        title: "Fix an unplug charger or liquid or debris message",
        url: "https://support.google.com/pixelphone/answer/9280079",
      },
    ],
    relatedLinks: [
      {
        href: "/guides/sector/appliances-electronics/",
        en: "Browse appliance and electronics guides",
        fr: "Voir les guides appareils et électronique",
      },
    ],
    en: {
      title: "Phone not charging? Check the charger, cable and port",
      description: "Troubleshoot an iPhone or Android phone that won’t charge, including a black screen, loose connection or moisture alert.",
      answer:
        "If a dry, undamaged phone won’t charge, try a known-working compatible cable and adapter in a working wall outlet. Give a fully discharged battery time to show a charging icon. If the phone warns about moisture, unplug it. Stop charging and get service if the phone is swollen, unusually hot, or visibly damaged.",
      sections: [
        {
          heading: "Check for moisture and damage first",
          text: "Unplug the cable after a liquid alert or if the connector is wet. Leave the phone in a dry place with airflow at room temperature and follow the manufacturer’s guidance on when to retry. Check the port under a light. Avoid inserting anything into it, applying heat or using compressed air. Seek service for damaged pins, corrosion, swelling or unusual heat.",
        },
        {
          heading: "Test one part of the charging setup at a time",
          text: "Try a working wall outlet and a compatible cable and adapter you know work. Remove the case if it blocks the plug from seating. Test one accessory at a time if you want to isolate the fault. Stop using frayed cables or damaged adapters, and avoid forcing or wiggling a loose connector.",
        },
        {
          heading: "Allow time to charge and check the display",
          text: "Give a fully drained phone the charging time recommended for the model. Apple starts with 30 minutes for an iPhone. If the screen stays dark, follow the maker’s restart instructions. If the phone rings or vibrates but the screen stays blank, tell the repairer. If known-good accessories do not restore charging, arrange service before replacing the port or battery.",
        },
      ],
      questions: [
        {
          question: "Why does my phone stop charging at 80%?",
          answer:
            "Check for a charge limit or battery protection setting. Heat can also pause or limit charging. Let the phone return to room temperature and check the model’s charging settings.",
        },
        {
          question: "What if it charges only when I hold the cable at an angle?",
          answer: "Try one other compatible cable. If both behave the same way, stop bending the plug and get the phone’s connector checked.",
        },
      ],
    },
    fr: {
      title: "Téléphone qui ne charge plus : vérifier le chargeur, le câble et le port",
      description:
        "Vérifiez un iPhone ou un téléphone Android qui ne charge plus, même si l’écran reste noir, que la prise bouge ou qu’une alerte d’humidité apparaît.",
      answer:
        "Si votre téléphone est sec et intact, essayez un câble et un adaptateur compatibles dont vous connaissez le bon fonctionnement, sur une prise murale qui fonctionne. Attendez l’icône de charge si la batterie est vide. En cas d’alerte d’humidité, débranchez le câble. Si l’appareil gonfle, chauffe anormalement ou présente des dégâts visibles, cessez de le charger et faites-le contrôler.",
      sections: [
        {
          heading: "Vérifier l’humidité et l’état du téléphone",
          text: "Débranchez le câble si une alerte de liquide apparaît ou si le connecteur est mouillé. Laissez sécher le téléphone dans un endroit sec et aéré, à température ambiante, puis suivez le délai indiqué par le fabricant. Regardez le port à la lumière. N’y introduisez aucun objet et n’utilisez ni chaleur ni air comprimé. Consultez un réparateur si les contacts sont abîmés, si le port est corrodé ou si le téléphone gonfle ou chauffe anormalement.",
        },
        {
          heading: "Tester un seul élément à la fois",
          text: "Essayez une prise murale en état de marche et un câble et un adaptateur compatibles qui fonctionnent. Retirez la coque si elle gêne l’insertion. Pour identifier l’élément en cause, changez un seul accessoire à la fois. N’utilisez plus un câble effiloché ou un adaptateur abîmé. Ne forcez pas et ne faites pas bouger une fiche qui tient mal.",
        },
        {
          heading: "Attendre la charge et vérifier l’écran",
          text: "Si la batterie est vide, respectez le délai de charge recommandé pour le modèle. Pour un iPhone, Apple conseille d’attendre d’abord 30 minutes. Si l’écran reste noir, suivez la procédure de redémarrage du fabricant. Si le téléphone sonne ou vibre malgré l’écran noir, signalez-le au réparateur. Si les accessoires testés ne rétablissent pas la charge, demandez un diagnostic avant de changer le port ou la batterie.",
        },
      ],
      questions: [
        {
          question: "Pourquoi mon téléphone s’arrête-t-il de charger à 80 % ?",
          answer:
            "Vérifiez si une limite de charge ou une protection de la batterie est activée. La chaleur peut aussi limiter ou suspendre la charge. Laissez le téléphone revenir à température ambiante et vérifiez ses réglages.",
        },
        {
          question: "Que faire s’il charge uniquement quand je tiens le câble de biais ?",
          answer:
            "Essayez un autre câble compatible. Si le résultat est le même, cessez de tordre la fiche et faites contrôler le connecteur du téléphone.",
        },
      ],
    },
  },
  ...moreDemandRepairGuides,
] satisfies (LearningGuide & { searchTerms: string[] })[];
