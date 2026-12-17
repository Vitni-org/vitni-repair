import { demandRepairGuides } from "./demand-repair-guides";
import type { RepairSector } from "./repair-sectors";

export type LearningGuide = {
  slug: string;
  sector?: RepairSector;
  relatedGuide?: string;
  relatedLinks?: { href: string; en: string; fr: string }[];
  datePublished?: string;
  expertReviewed?: boolean;
  source: { title: string; publisher: string; url: string };
  additionalSources?: LearningGuide["source"][];
  en: LearningGuideCopy;
  fr: LearningGuideCopy;
};

type LearningGuideCopy = {
  title: string;
  description: string;
  answer: string;
  sections: { heading: string; text: string }[];
  questions: { question: string; answer: string }[];
};

export const learningGuides: LearningGuide[] = [
  {
    slug: "why-bike-tyre-keeps-going-flat",
    sector: "Bikes & mobility",
    relatedGuide: "bike-flat",
    source: {
      title: "Tire and Tube Removal and Installation",
      publisher: "Park Tool",
      url: "https://www.parktool.com/en-us/blog/repair-help/tire-and-tube-removal-and-installation",
    },
    en: {
      title: "Bike tyre keeps going flat? Find the cause of repeat punctures",
      description: "Bike tire or tyre keeps losing air? Use the puncture pattern to check the tube, rim tape, valve and tyre before replacing another inner tube.",
      answer:
        "A repeat flat usually means the cause is still in the tyre or wheel. Match the hole in the tube to its position in the tyre and rim, then check for embedded debris, damaged rim tape, a pinched tube, or a misaligned valve before refitting it.",
      sections: [
        {
          heading: "Read the puncture pattern",
          text: "One small hole on the outer face can point to a thorn, wire, or glass in the tread. Two short parallel cuts often indicate a pinch. A hole on the rim side suggests checking rim tape and spoke holes. Mark the hole and line the tube up with the wheel to inspect the matching location.",
        },
        {
          heading: "Inspect before replacing the tube",
          text: "Remove visible debris carefully, inspect the tyre casing and rim tape, and check that the valve sits straight. Use a compatible tube and tyre size. Inflate the tube only enough to hold its shape before installation, then check that it is not trapped under the tyre bead.",
        },
        {
          heading: "Know when to stop",
          text: "A shredded tube, damaged tyre casing, exposed spoke, or damaged rim needs replacement or a bike mechanic. After refitting, check the tyre is seated evenly and the wheel and brakes work before riding.",
        },
      ],
      questions: [
        {
          question: "Can I patch every punctured inner tube?",
          answer:
            "A small puncture may be patchable, but a long tear or shredded tube is generally unsuitable. Replace the tube when the damage is large or uncertain.",
        },
        {
          question: "Why did the new tube puncture immediately?",
          answer:
            "Look again for sharp debris, failed rim tape, a tube caught beneath the bead, or an incorrectly seated tyre. Do not keep installing tubes until the cause is found.",
        },
      ],
    },
    fr: {
      title: "Pneu de vélo qui se dégonfle : causes et vérifications",
      description: "Cherchez la cause d'une crevaison répétée avant de changer la chambre à air : pneu, fond de jante, valve et forme du trou.",
      answer:
        "Une crevaison répétée indique souvent que sa cause est encore dans le pneu ou la roue. Repérez le trou sur la chambre à air, alignez-le avec le pneu et la jante, puis cherchez un débris, un fond de jante abîmé, un pincement ou une valve de travers.",
      sections: [
        {
          heading: "Observer la forme du trou",
          text: "Un petit trou côté bande de roulement peut venir d'une épine, d'un fil ou d'un éclat de verre. Deux petites entailles parallèles évoquent un pincement. Un trou côté jante invite à vérifier le fond de jante et les trous de rayons. Marquez le trou pour examiner l'endroit correspondant sur la roue.",
        },
        {
          heading: "Inspecter avant de remonter",
          text: "Retirez prudemment tout débris visible, examinez le pneu et le fond de jante, puis vérifiez que la valve est droite. Choisissez une chambre à air compatible. Gonflez-la juste assez pour lui donner forme et vérifiez qu'elle ne reste pas coincée sous la tringle du pneu.",
        },
        {
          heading: "Savoir quand arrêter",
          text: "Une chambre à air déchirée, un pneu endommagé, un rayon saillant ou une jante abîmée demandent un remplacement ou l'avis d'un réparateur vélo. Après remontage, contrôlez l'assise du pneu, la roue et les freins avant de rouler.",
        },
      ],
      questions: [
        {
          question: "Peut-on réparer toutes les chambres à air ?",
          answer:
            "Un petit trou peut parfois être réparé, mais une longue déchirure ou une chambre à air lacérée ne convient généralement pas. Remplacez-la si le dommage est important ou incertain.",
        },
        {
          question: "Pourquoi la chambre à air neuve a-t-elle crevé aussitôt ?",
          answer:
            "Recherchez un débris pointu, un fond de jante défectueux, une chambre pincée sous la tringle ou un pneu mal placé. Trouvez la cause avant d'en monter une autre.",
        },
      ],
    },
  },
  {
    slug: "repair-torn-clothing-seam",
    sector: "Clothing & textiles",
    relatedGuide: "seam",
    source: {
      title: "How to Sew a Seam That Has Ripped with a Backstitch",
      publisher: "iFixit",
      url: "https://www.ifixit.com/Guide/How+to+Sew+a+Seam+That+Has+Ripped+with+a+Backstitch/171304",
    },
    en: {
      title: "How to repair a torn clothing seam by hand",
      description: "Decide whether to backstitch a split seam, patch weak fabric, or take a garment to a tailor.",
      answer:
        "A short split along an existing seam can often be hand sewn if the fabric on both sides is still sound. Turn the garment inside out, align the original seam, and use small backstitches. If the fabric itself is thinning or torn, reinforce it with a patch or ask a tailor.",
      sections: [
        {
          heading: "Check what actually tore",
          text: "A seam that opened because stitches broke is different from fabric that has ripped beside the seam. Gently inspect both sides in good light. If the cloth is fragile, stretched, or fraying widely, stitching the same line alone may fail again.",
        },
        {
          heading: "Match the repair to the damage",
          text: "For a sound seam, match the thread and sew along the original line with close, even backstitches. For a small hole in the cloth, choose a patch with similar weight and stretch. Test the repair gently before wearing or washing the garment.",
        },
        {
          heading: "Use a tailor for stressed areas",
          text: "A large tear, delicate fabric, lining, or seam under substantial strain may need a machine stitch, reinforcement, or replacement panel. A tailor can check whether the surrounding fabric will hold.",
        },
      ],
      questions: [
        {
          question: "Do I need a sewing machine for a split seam?",
          answer: "Not always. Small, accessible splits in strong fabric can be repaired with a needle, suitable thread, and backstitch.",
        },
        {
          question: "Why does the seam reopen?",
          answer:
            "The stitches may be too loose, or the nearby fabric may be weak or under tension. Inspect the fabric rather than repeating the same stitch line.",
        },
      ],
    },
    fr: {
      title: "Peut-on recoudre une couture déchirée à la main ?",
      description: "Choisissez entre point arrière, renfort et retouche par un professionnel selon l'état du tissu.",
      answer:
        "Une courte ouverture sur une couture existante peut souvent être recousue à la main si le tissu reste solide des deux côtés. Retournez le vêtement, alignez l'ancienne couture et faites de petits points arrière. Si le tissu lui-même s'amincit ou se déchire, ajoutez un renfort ou consultez un retoucheur.",
      sections: [
        {
          heading: "Identifier ce qui a cédé",
          text: "Une couture ouverte par des fils cassés diffère d'un tissu déchiré juste à côté. Examinez doucement les deux côtés à la lumière. Si l'étoffe est usée, distendue ou très effilochée, recoudre sur la même ligne risque de ne pas tenir.",
        },
        {
          heading: "Adapter la réparation",
          text: "Sur une couture saine, choisissez un fil adapté et suivez la ligne d'origine avec des points arrière réguliers. Pour un petit trou dans le tissu, utilisez une pièce de poids et d'élasticité proches. Testez doucement la réparation avant de porter ou laver le vêtement.",
        },
        {
          heading: "Consulter un retoucheur si nécessaire",
          text: "Une grande déchirure, un tissu délicat, une doublure ou une zone très sollicitée peut demander une couture machine, un renfort ou une nouvelle pièce. Un professionnel peut vérifier la résistance du tissu voisin.",
        },
      ],
      questions: [
        {
          question: "Faut-il une machine à coudre pour une couture ouverte ?",
          answer:
            "Pas toujours. Une petite ouverture accessible dans un tissu solide peut se réparer avec une aiguille, un fil adapté et un point arrière.",
        },
        {
          question: "Pourquoi la couture se rouvre-t-elle ?",
          answer: "Les points sont peut-être trop lâches, ou le tissu voisin est usé ou tendu. Examinez le tissu avant de refaire la même couture.",
        },
      ],
    },
  },
  {
    slug: "adjust-loose-cabinet-door-hinge",
    sector: "Home fixtures",
    relatedGuide: "cabinet-hinge",
    source: {
      title: "Hinges — Adjustments",
      publisher: "Blum",
      url: "https://d2.blum.com/services/BEC003/concealedhinges_ep_dok_bus_%24sen-us_%24aof_%24v18.pdf",
    },
    en: {
      title: "How do I align a loose cabinet door?",
      description: "Diagnose a sagging cabinet door, identify its hinge adjustments, and recognise damaged fixings.",
      answer:
        "Support the door and first check whether its mounting screws are loose or the cabinet board is damaged. Many concealed hinges allow side, depth, and height adjustment, but screw positions vary by model. Make one small adjustment at a time using the hinge maker's instructions.",
      sections: [
        {
          heading: "Find the loose point",
          text: "Open the door and support its weight. Check the hinge cup, arm, mounting plate, and screws. If a screw spins without gripping or the board is split, alignment alone will not fix it. Stop and repair the fixing or ask a cabinet repairer.",
        },
        {
          heading: "Identify the hinge before turning screws",
          text: "Look for a brand or model mark. On many concealed hinges, different controls move the door sideways, in or out, or up and down. Blum's adjustment chart is an example for its own hinges; it is not a universal screw map.",
        },
        {
          heading: "Adjust and retest",
          text: "With the door supported, make a small change, then close it gently to check the gap. Repeat gradually and check both hinges. Do not force a warped door or overtighten screws in particleboard.",
        },
      ],
      questions: [
        {
          question: "Which screw moves a cabinet door sideways?",
          answer:
            "It depends on the hinge model. Check the maker's adjustment diagram before turning a screw; some screws hold the hinge to the cabinet rather than adjust it.",
        },
        {
          question: "What if a hinge screw will not tighten?",
          answer:
            "A stripped hole or damaged board needs a sound fixing. Do not rely on adjustment or a larger screw without checking the material and hinge requirements.",
        },
      ],
    },
    fr: {
      title: "Comment réaligner une porte de placard ?",
      description: "Repérez la cause d'une porte affaissée, les réglages de charnière et les fixations endommagées.",
      answer:
        "Soutenez la porte et vérifiez d'abord si les vis de fixation sont desserrées ou si le panneau est abîmé. Beaucoup de charnières invisibles offrent des réglages latéral, en profondeur et en hauteur, mais leur emplacement dépend du modèle. Faites de petits réglages en suivant la notice du fabricant.",
      sections: [
        {
          heading: "Trouver le point desserré",
          text: "Ouvrez la porte en soutenant son poids. Examinez la cuvette, le bras, l'embase et les vis de la charnière. Si une vis tourne dans le vide ou si le panneau est fendu, le réglage ne suffira pas. Faites réparer la fixation ou demandez l'avis d'un menuisier.",
        },
        {
          heading: "Identifier la charnière",
          text: "Cherchez la marque ou la référence. Sur beaucoup de charnières invisibles, des commandes distinctes déplacent la porte latéralement, vers l'intérieur ou l'extérieur, ou en hauteur. Le schéma Blum cité concerne ses propres modèles et ne s'applique pas à toutes les charnières.",
        },
        {
          heading: "Régler puis tester",
          text: "Porte soutenue, effectuez un petit réglage et refermez-la doucement pour vérifier le jeu. Progressez par étapes et contrôlez les deux charnières. Ne forcez pas une porte voilée et ne serrez pas excessivement dans l'aggloméré.",
        },
      ],
      questions: [
        {
          question: "Quelle vis déplace la porte sur le côté ?",
          answer: "Cela dépend du modèle. Consultez le schéma du fabricant : certaines vis fixent la charnière au meuble au lieu de la régler.",
        },
        {
          question: "Que faire si une vis de charnière ne serre plus ?",
          answer:
            "Un trou foiré ou un panneau abîmé demande une fixation saine. Un réglage ou une vis plus grosse ne suffit pas sans vérifier le matériau et les exigences de la charnière.",
        },
      ],
    },
  },
  {
    slug: "clean-removable-vacuum-filter",
    sector: "Appliances & electronics",
    relatedGuide: "vacuum-filter",
    source: { title: "Vacuum filter care", publisher: "Dyson", url: "https://www.dyson.com/support/vacuum-cleaners/cordless/filter-care" },
    en: {
      title: "How to clean a vacuum filter (washable or not)",
      description: "Find out if your vacuum filter is washable, how to clean it safely, how long to let it dry and when to replace it. Check your model's instructions first.",
      answer:
        "Only wash a vacuum filter if your model's manual says it is washable. Remove it using the user access point, follow the maker's cleaning directions, and let it dry completely before reinstalling. Dyson specifies at least 24 hours for the washable filters in its cordless filter care guide; other models may differ.",
      sections: [
        {
          heading: "Check the exact model first",
          text: "Find the vacuum's model number and its filter care instructions. Some filters are washable, while others must be replaced. Do not assume a filter is washable because a different model looks similar.",
        },
        {
          heading: "Clean only as the maker directs",
          text: "Turn off and unplug the machine, or remove it from its charger, before accessing a user-removable filter. Follow the specified water temperature and cleaning method. Do not put a filter in a dishwasher or use detergent unless the maker explicitly allows it.",
        },
        {
          heading: "Dry fully before refitting",
          text: "A damp filter can affect the machine. Let it dry for the full time in the model instructions, with airflow, before putting it back. If the filter is damaged, will not dry, or the machine still has poor suction, use the manufacturer support path.",
        },
      ],
      questions: [
        {
          question: "Can I run a vacuum with a damp filter?",
          answer: "No. Refit the filter only when it is completely dry according to your model's instructions.",
        },
        {
          question: "Does washing fix every loss of suction?",
          answer:
            "No. A blockage, full container, worn filter, or another fault may be responsible. Follow the maker's troubleshooting instructions if cleaning does not help.",
        },
      ],
    },
    fr: {
      title: "Comment nettoyer un filtre d’aspirateur lavable ou non ?",
      description: "Vérifiez si le filtre est lavable, nettoyez-le selon la notice et attendez qu'il soit sec avant de le remettre.",
      answer:
        "Lavez un filtre uniquement si la notice de votre modèle indique qu'il est lavable. Retirez-le par l'accès prévu pour l'utilisateur, suivez les consignes de nettoyage et laissez-le sécher complètement. Dyson demande au moins 24 heures pour les filtres lavables de son guide pour aspirateurs sans fil ; d'autres modèles peuvent différer.",
      sections: [
        {
          heading: "Vérifier le modèle exact",
          text: "Relevez la référence de l'aspirateur et consultez sa notice d'entretien. Certains filtres se lavent, d'autres doivent être remplacés. Un filtre qui ressemble à celui d'un autre modèle n'a pas nécessairement le même entretien.",
        },
        {
          heading: "Suivre la méthode du fabricant",
          text: "Éteignez et débranchez l'appareil, ou retirez-le du chargeur, avant d'accéder au filtre amovible. Respectez la température de l'eau et la méthode prescrites. N'utilisez ni lave-vaisselle ni détergent sans autorisation explicite du fabricant.",
        },
        {
          heading: "Attendre le séchage complet",
          text: "Un filtre humide peut nuire à l'appareil. Laissez-le sécher pendant toute la durée indiquée, dans un endroit aéré, avant de le remettre. Si le filtre est abîmé ou si l'aspiration reste faible, consultez l'assistance du fabricant.",
        },
      ],
      questions: [
        {
          question: "Peut-on utiliser l'aspirateur avec un filtre humide ?",
          answer: "Non. Remettez le filtre uniquement lorsqu'il est complètement sec, conformément à la notice du modèle.",
        },
        {
          question: "Le lavage résout-il toute perte d'aspiration ?",
          answer:
            "Non. Un bouchon, un bac plein, un filtre usé ou une autre panne peuvent en être la cause. Suivez le dépannage du fabricant si le nettoyage ne suffit pas.",
        },
      ],
    },
  },
  {
    slug: "zipper-separates-after-closing",
    sector: "Clothing & textiles",
    relatedGuide: "zipper",
    source: {
      title: "Plastic Tooth Zipper Issue Diagnosis",
      publisher: "iFixit and Patagonia",
      url: "https://www.ifixit.com/Guide/Plastic+Tooth+Zipper+Issue+Diagnosis/19453",
    },
    en: {
      title: "Why does a zipper separate after I close it?",
      description: "Check the slider, teeth, and fabric tape before deciding whether a separating zipper needs a new slider or a full repair.",
      answer:
        "A zipper that opens behind the slider may have a worn slider, but missing teeth or damaged tape can also stop it closing. Inspect the whole zipper in good light and identify whether it has plastic teeth, metal teeth, or a coil before buying a part. Do not force a jammed slider.",
      sections: [
        {
          heading: "Locate the first point of separation",
          text: "Close the zipper slowly and note where it first opens. Check for a bent or loose slider, missing teeth, frayed tape, and a damaged bottom box or pin on a separating jacket zipper. A replacement slider helps only when the zipper line is still sound.",
        },
        {
          heading: "Match the zipper type and size",
          text: "The source guide explains diagnosis for plastic tooth zippers; coil and metal versions differ. Read any marking on the slider and compare the tooth type and size with the replacement. A near match can jam or split the teeth.",
        },
        {
          heading: "Choose a safe next step",
          text: "If teeth or tape are damaged, ask a tailor or repairer about replacing the zipper line. If only the pull tab is missing and the slider works, the simpler pull replacement guide may be enough. Keep small replacement parts away from young children.",
        },
      ],
      questions: [
        {
          question: "Will lubricating the zipper stop it splitting?",
          answer:
            "Lubricant may help a sticky, intact zipper move, but it will not replace missing teeth or restore a worn slider. Diagnose the failure first.",
        },
        {
          question: "Do I need to replace the entire zipper?",
          answer:
            "Not always. A sound zipper line with a worn slider may need only a matching slider. Damaged teeth, tape, box, or pin may need more extensive repair.",
        },
      ],
    },
    fr: {
      title: "Pourquoi ma fermeture éclair s'ouvre-t-elle après fermeture ?",
      description: "Examinez le curseur, les dents et le ruban avant de choisir entre remplacement du curseur et réparation complète.",
      answer:
        "Une fermeture qui s'ouvre derrière le curseur peut avoir un curseur usé, mais des dents manquantes ou un ruban abîmé peuvent aussi empêcher la fermeture. Examinez toute la fermeture à la lumière et identifiez le type de dents ou de spirale avant d'acheter une pièce. Ne forcez pas un curseur bloqué.",
      sections: [
        {
          heading: "Repérer le début de l'ouverture",
          text: "Fermez lentement et notez où les deux côtés se séparent. Cherchez un curseur tordu ou lâche, des dents manquantes, un ruban effiloché et, sur une veste, un boîtier ou une tige inférieure abîmés. Un curseur neuf ne suffit que si la fermeture elle-même est intacte.",
        },
        {
          heading: "Identifier le type et la taille",
          text: "La source explique le diagnostic d'une fermeture à dents plastiques ; les modèles à spirale ou à dents métalliques diffèrent. Lisez le marquage éventuel du curseur et comparez le type et la taille. Une pièce presque compatible peut coincer ou séparer les dents.",
        },
        {
          heading: "Choisir la suite",
          text: "Si les dents ou le ruban sont abîmés, demandez à un retoucheur si la fermeture doit être remplacée. Si seule la tirette manque et que le curseur fonctionne, un remplacement de tirette peut suffire. Gardez les petites pièces hors de portée des jeunes enfants.",
        },
      ],
      questions: [
        {
          question: "Un lubrifiant empêchera-t-il la fermeture de s'ouvrir ?",
          answer:
            "Il peut aider une fermeture intacte qui accroche, mais ne remplace pas les dents manquantes et ne répare pas un curseur usé. Identifiez d'abord la panne.",
        },
        {
          question: "Faut-il remplacer toute la fermeture ?",
          answer:
            "Pas toujours. Une fermeture intacte avec un curseur usé peut demander seulement un curseur compatible. Des dents, un ruban ou des pièces basses abîmés exigent parfois une réparation plus large.",
        },
      ],
    },
  },
  {
    slug: "washing-machine-not-draining",
    sector: "Appliances & electronics",
    relatedGuide: "washer-not-draining",
    source: {
      title: "Washing Machine Not Draining",
      publisher: "Bosch Home",
      url: "https://www.bosch-home.com/us/en/c/post-purchase/blt41beeebb78e47278/owner-support/washing-machines/troubleshooting",
    },
    en: {
      title: "Why is my washing machine not draining?",
      description: "Check the error code, accessible filter, and drain hose before calling for a washing machine repair.",
      answer:
        "A blocked user-accessible pump filter or kinked drain hose can stop a washer draining, but a pump or control fault is also possible. Record the error code and use the exact model's manual. Only inspect access points the maker identifies for users; stop if water, electricity, or a seized part makes the check unsafe.",
      sections: [
        {
          heading: "Start with the model and error code",
          text: "Note the displayed code and whether the machine hums, pauses, or leaves water in the drum. Check the manual for that model rather than assuming all washers have the same filter location or drain procedure.",
        },
        {
          heading: "Check accessible causes",
          text: "If the manual permits it, inspect the external drain hose for a kink and clean a user-accessible pump filter. Unplug with dry hands and let hot water cool. Use the emergency drain method, tray, and towels specified by the maker before opening a filter.",
        },
        {
          heading: "Stop at the service boundary",
          text: "Do not remove electrical panels, open a filter against a full drum of water, or force a stuck cap. If the filter is clear but the machine still will not drain, leaks, or reports an electrical fault, contact the manufacturer or an appliance technician.",
        },
      ],
      questions: [
        {
          question: "Can I open the pump filter while the drum is full?",
          answer: "No. Follow the maker's emergency draining instructions first; opening a filter against stored water can flood the area.",
        },
        {
          question: "Does a clean filter rule out a drain fault?",
          answer: "No. A hose blockage, pump failure, or another fault can still prevent draining. Use the model's troubleshooting path.",
        },
      ],
    },
    fr: {
      title: "Pourquoi mon lave-linge ne vidange-t-il plus ?",
      description: "Vérifiez le code d'erreur, le filtre accessible et le tuyau de vidange avant de demander une réparation.",
      answer:
        "Un filtre de pompe accessible bouché ou un tuyau de vidange plié peut empêcher la vidange, mais une panne de pompe ou de commande est aussi possible. Notez le code d'erreur et consultez la notice du modèle exact. Limitez-vous aux accès prévus pour l'utilisateur et arrêtez si l'eau, l'électricité ou une pièce bloquée rend l'opération risquée.",
      sections: [
        {
          heading: "Relever le modèle et le code",
          text: "Notez le code affiché et observez si la machine bourdonne, s'arrête ou garde de l'eau dans le tambour. Consultez la notice du modèle : l'emplacement du filtre et la méthode de vidange varient.",
        },
        {
          heading: "Vérifier les causes accessibles",
          text: "Si la notice le permet, recherchez un pli du tuyau extérieur et nettoyez le filtre de pompe accessible. Débranchez avec les mains sèches et laissez refroidir l'eau chaude. Utilisez la méthode de vidange d'urgence, un bac et des serviettes avant d'ouvrir le filtre.",
        },
        {
          heading: "Respecter la limite d'intervention",
          text: "N'ouvrez pas de panneau électrique ni de filtre devant un tambour plein et ne forcez pas un bouchon coincé. Si le filtre est propre mais que la panne persiste, que l'appareil fuit ou signale un défaut électrique, contactez le fabricant ou un technicien.",
        },
      ],
      questions: [
        {
          question: "Peut-on ouvrir le filtre lorsque le tambour est plein ?",
          answer: "Non. Suivez d'abord la vidange d'urgence de la notice ; ouvrir le filtre avec de l'eau stockée peut inonder la pièce.",
        },
        {
          question: "Un filtre propre exclut-il une panne de vidange ?",
          answer: "Non. Un tuyau bouché, une pompe défaillante ou une autre panne peut encore empêcher la vidange. Suivez le dépannage du modèle.",
        },
      ],
    },
  },
  {
    slug: "bike-chain-skips-under-load",
    sector: "Bikes & mobility",
    relatedGuide: "bike-chain-care",
    source: {
      title: "When to Replace a Worn Chain",
      publisher: "Park Tool",
      url: "https://www.parktool.com/en-us/blog/repair-help/when-to-replace-a-chain-on-a-bicycle",
    },
    en: {
      title: "Why does my bike chain skip under load?",
      description: "Distinguish a slipped chain from repeated skipping and check chain wear before adjusting a bike drivetrain.",
      answer:
        "Repeated skipping when pedalling hard can indicate chain or sprocket wear, poor shifting adjustment, or a damaged drivetrain part. It is different from a chain that fell off once. Stop riding, inspect for visible damage, clean the drivetrain, and measure chain wear with a compatible gauge before choosing a repair.",
      sections: [
        {
          heading: "Describe when it skips",
          text: "Note whether the chain jumps only in one gear, during a shift, or under pedal pressure. A single dropped chain can often be reseated; recurring skipping points to a problem that needs diagnosis. Do not test it by riding hard in traffic.",
        },
        {
          heading: "Check condition before adjustment",
          text: "Look for stiff links, bent teeth, damaged chain plates, and heavy dirt. Park Tool recommends checking chain wear with a suitable indicator and using the drivetrain maker's wear limit. Cleaning and lubrication may help a dirty chain, but will not restore worn parts.",
        },
        {
          heading: "Get a mechanic when uncertain",
          text: "If the chain continues to skip, a derailleur looks bent, or teeth are damaged, keep the bike out of use and ask a bicycle mechanic. A chain replacement may also require checking cassette and chainring wear.",
        },
      ],
      questions: [
        {
          question: "Will chain lubricant fix skipping?",
          answer:
            "Lubricant can help a dry chain run smoothly, but it cannot correct worn links, sprockets, or a bent derailleur. Diagnose the cause first.",
        },
        {
          question: "Is a slipped chain the same as chain skipping?",
          answer:
            "No. A slipped chain has come off a ring or cog. Skipping usually means it remains on the drivetrain but jumps under load or during shifting.",
        },
      ],
    },
    fr: {
      title: "Pourquoi ma chaîne de vélo saute-t-elle quand je pédale ?",
      description: "Distinguez un déraillement ponctuel de sauts répétés et contrôlez l'usure de la transmission.",
      answer:
        "Des sauts répétés sous l'effort peuvent venir de l'usure de la chaîne ou des pignons, d'un mauvais réglage ou d'une pièce endommagée. Ce n'est pas la même chose qu'une chaîne tombée une seule fois. Arrêtez de rouler, cherchez les dégâts visibles, nettoyez la transmission et mesurez l'usure avec un outil adapté avant de réparer.",
      sections: [
        {
          heading: "Noter quand la chaîne saute",
          text: "Repérez si elle saute sur un seul rapport, pendant un changement de vitesse ou sous la pression des pédales. Une chaîne tombée une fois peut parfois se remettre en place ; des sauts répétés demandent un diagnostic. Ne testez pas la panne en roulant fort dans la circulation.",
        },
        {
          heading: "Examiner l'état avant de régler",
          text: "Cherchez des maillons raides, des dents tordues, des plaques de chaîne abîmées et beaucoup de saleté. Park Tool conseille de mesurer l'usure avec un indicateur adapté et de respecter la limite du fabricant de la transmission. Nettoyer et lubrifier peut aider une chaîne sale, pas une pièce usée.",
        },
        {
          heading: "Faire appel à un mécanicien",
          text: "Si la chaîne saute toujours, si le dérailleur paraît tordu ou si les dents sont abîmées, n'utilisez plus le vélo et consultez un mécanicien cycle. Un changement de chaîne peut aussi nécessiter l'examen des pignons et plateaux.",
        },
      ],
      questions: [
        {
          question: "Un lubrifiant empêchera-t-il les sauts de chaîne ?",
          answer:
            "Il peut aider une chaîne sèche à fonctionner, mais ne corrige pas des maillons ou pignons usés ni un dérailleur tordu. Identifiez d'abord la cause.",
        },
        {
          question: "Une chaîne tombée est-elle une chaîne qui saute ?",
          answer:
            "Non. Une chaîne tombée a quitté un plateau ou un pignon. Une chaîne qui saute reste sur la transmission mais saute sous l'effort ou lors du passage des vitesses.",
        },
      ],
    },
  },
  {
    slug: "dripping-tap-cartridge-or-washer",
    sector: "Home fixtures",
    relatedGuide: "fix-dripping-tap",
    source: {
      title: "DIY Home Improvement with Moen",
      publisher: "Moen",
      url: "https://www.moen.com/pages/diy",
    },
    en: {
      title: "Why does my tap drip when it is turned off?",
      description: "Locate a tap drip, identify the faucet model, and decide whether a cartridge or washer is user-serviceable.",
      answer:
        "A drip from the spout after the tap is closed can point to a worn internal sealing part, such as a cartridge or washer. First distinguish a spout drip from water leaking at the base or pipework. Find the exact tap model and maker's service instructions before buying or removing any part.",
      sections: [
        {
          heading: "Locate where the water appears",
          text: "Dry the tap and watch it while closed. A drip from the spout is different from water at the handle, base, hose, or wall. Pipework leaks need a plumber, especially if water can reach electricity or a cabinet is becoming wet.",
        },
        {
          heading: "Find the model-specific part",
          text: "Moen advises identifying the faucet model to find its cartridge. Other taps may use a washer or a different assembly. Compare the maker's part number and instructions; appearance alone does not confirm a fit.",
        },
        {
          heading: "Check isolation before service",
          text: "Only attempt a user-serviceable repair if hot and cold water can be isolated and the maker describes the procedure. If a valve is seized, the tap body is corroded, or water keeps flowing, stop and ask a plumber.",
        },
      ],
      questions: [
        {
          question: "Can I buy any cartridge that looks the same?",
          answer:
            "No. Use the exact tap model or cartridge code and the maker's compatibility information. Small differences in seals and dimensions matter.",
        },
        {
          question: "Is a leak at the tap base the same fault?",
          answer:
            "Not necessarily. Water at the base, hose, or pipe joint can have a different cause and may need a plumber rather than a spout-drip repair.",
        },
      ],
    },
    fr: {
      title: "Pourquoi mon robinet goutte-t-il une fois fermé ?",
      description: "Repérez l'origine de la fuite, identifiez le robinet et vérifiez si la cartouche ou le joint peut être remplacé.",
      answer:
        "Une goutte au bec du robinet fermé peut venir d'une pièce d'étanchéité usée, comme une cartouche ou un joint. Distinguez d'abord cette goutte d'une fuite au pied ou sur la tuyauterie. Relevez le modèle exact et consultez la notice de réparation avant d'acheter ou de retirer une pièce.",
      sections: [
        {
          heading: "Repérer l'endroit où l'eau apparaît",
          text: "Essuyez le robinet puis observez-le fermé. Une goutte au bec diffère d'une fuite à la poignée, au pied, au flexible ou dans le mur. Une fuite de tuyau demande un plombier, surtout si l'eau peut atteindre l'électricité ou mouille un meuble.",
        },
        {
          heading: "Identifier la pièce du modèle",
          text: "Moen recommande de trouver le modèle pour identifier sa cartouche. D'autres robinets utilisent un joint ou un autre ensemble. Comparez la référence et les consignes du fabricant ; la seule apparence ne prouve pas la compatibilité.",
        },
        {
          heading: "Vérifier la coupure d'eau",
          text: "Ne tentez une réparation prévue pour l'utilisateur que si l'eau chaude et froide peut être coupée et que le fabricant explique la procédure. Si une vanne est bloquée, le corps corrodé ou l'eau continue de couler, arrêtez et appelez un plombier.",
        },
      ],
      questions: [
        {
          question: "Puis-je acheter une cartouche qui semble identique ?",
          answer:
            "Non. Utilisez le modèle exact ou la référence de cartouche et les données de compatibilité du fabricant. De petites différences de joint ou de taille comptent.",
        },
        {
          question: "Une fuite au pied du robinet a-t-elle la même cause ?",
          answer:
            "Pas forcément. Une fuite au pied, au flexible ou au raccord peut avoir une autre origine et demander un plombier plutôt qu'une réparation du bec.",
        },
      ],
    },
  },
  {
    slug: "why-water-bottle-gasket-keeps-falling-out",
    sector: "Kitchen & household",
    relatedGuide: "bottle-lid-seal",
    datePublished: "2026-12-17",
    expertReviewed: false,
    source: {
      title: "How to Clean Your Flip Sip Cap",
      publisher: "Hydro Flask",
      url: "https://www.hydroflask.com/blog/clean-care/how-to-clean-your-flip-sip-cap",
    },
    additionalSources: [
      {
        title: "Frequently Asked Questions",
        publisher: "Owala",
        url: "https://checkout.owalalife.com/pages/faq",
      },
    ],
    en: {
      title: "Why does my water bottle gasket keep falling out?",
      description: "Check the lid model, gasket orientation and condition before reseating a loose silicone seal or buying a replacement.",
      answer: "A removable gasket may fall out if it is seated incorrectly, distorted or incompatible with the lid. Check the exact model and the maker’s installation instructions. If the seal is damaged or no longer fits, use an approved replacement rather than glue or a generic ring.",
      sections: [
        {
          heading: "Identify the seal and lid",
          text: "Empty the bottle and check the lid’s model. Only remove parts the manufacturer identifies as removable. Owala describes a pull tab on its removable spout gasket; Hydro Flask illustrates a different assembly for its Flip Sip Cap. Neither procedure is universal.",
        },
        {
          heading: "Check orientation and condition",
          text: "Look for tears, distortion and residue in the seating groove. Follow the specific cleaning and refitting instructions. Hydro Flask shows how its Flip Sip Cap seal tabs fit the cap. A seal that does not seat securely should not be forced or stretched.",
        },
        {
          heading: "Check for leaks",
          text: "If the lid is designed to be leakproof when inverted, test it over a sink with a little room-temperature water. If the lid is cracked or still leaks, stop using it and contact the maker for a compatible gasket or replacement lid.",
        },
      ],
      questions: [
        {
          question: "Can I use a generic silicone ring?",
          answer: "Only use a food-contact-safe part approved for the exact lid model. Similar size or appearance does not establish compatibility.",
        },
        {
          question: "Should I glue a loose gasket in place?",
          answer: "Do not glue a removable food-contact seal. Follow the maker’s instructions and replace damaged or incompatible parts.",
        },
      ],
    },
    fr: {
      title: "Pourquoi le joint de ma gourde tombe-t-il sans cesse ?",
      description: "Vérifiez le modèle du bouchon, le sens et l’état du joint en silicone avant de le remettre ou de le remplacer.",
      answer: "Un joint amovible peut tomber s’il est mal positionné, déformé ou incompatible avec le bouchon. Consultez la notice du modèle exact. Si le joint est abîmé ou ne tient plus correctement, utilisez une pièce approuvée plutôt que de la colle ou un anneau générique.",
      sections: [
        {
          heading: "Identifier le joint et le bouchon",
          text: "Videz la gourde et repérez le modèle du bouchon. Retirez uniquement les pièces prévues à cet effet. Owala décrit une languette sur son joint de bec amovible ; Hydro Flask présente un autre montage pour son bouchon Flip Sip. Ces méthodes ne sont pas universelles.",
        },
        {
          heading: "Vérifier le sens et l’état du joint",
          text: "Examinez les déchirures, les déformations et les résidus dans la rainure. Suivez la notice de nettoyage et de remontage. Hydro Flask montre comment les languettes du joint se placent dans son bouchon Flip Sip. Ne forcez pas et n’étirez pas un joint qui ne tient pas.",
        },
        {
          heading: "Vérifier l’étanchéité",
          text: "Si le bouchon est prévu pour rester étanche à l’envers, testez-le au-dessus d’un évier avec un peu d’eau à température ambiante. Si le bouchon est fissuré ou fuit encore, cessez de l’utiliser et demandez au fabricant un joint ou un bouchon compatible.",
        },
      ],
      questions: [
        {
          question: "Puis-je utiliser un joint générique en silicone ?",
          answer: "Utilisez uniquement une pièce apte au contact alimentaire approuvée pour le modèle exact. La taille ou l’apparence ne suffisent pas à établir la compatibilité.",
        },
        {
          question: "Puis-je coller le joint qui tombe ?",
          answer: "Ne collez pas un joint amovible en contact avec les aliments. Suivez la notice et remplacez les pièces abîmées ou incompatibles.",
        },
      ],
    },
  },
  ...demandRepairGuides,
];

export function getLearningGuide(slug: string) {
  return learningGuides.find((guide) => guide.slug === slug) || null;
}
