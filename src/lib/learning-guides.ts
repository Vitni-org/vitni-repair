export type LearningGuide = {
  slug: string;
  relatedGuide: string;
  source: { title: string; publisher: string; url: string };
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
    relatedGuide: "bike-flat",
    source: {
      title: "Tire and Tube Removal and Installation",
      publisher: "Park Tool",
      url: "https://www.parktool.com/en-us/blog/repair-help/tire-and-tube-removal-and-installation",
    },
    en: {
      title: "Why does a bike tyre keep going flat?",
      description: "Find the cause of a repeat bicycle puncture before fitting another tube: check the tyre, rim tape, valve, and puncture pattern.",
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
      title: "Pourquoi mon pneu de vélo se dégonfle-t-il sans cesse ?",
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
    relatedGuide: "seam",
    source: {
      title: "How to Sew a Seam That Has Ripped with a Backstitch",
      publisher: "iFixit",
      url: "https://www.ifixit.com/Guide/How+to+Sew+a+Seam+That+Has+Ripped+with+a+Backstitch/171304",
    },
    en: {
      title: "Can a torn clothing seam be repaired by hand?",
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
    relatedGuide: "vacuum-filter",
    source: { title: "Vacuum filter care", publisher: "Dyson", url: "https://www.dyson.com/support/vacuum-cleaners/cordless/filter-care" },
    en: {
      title: "Can I wash my vacuum cleaner filter?",
      description: "Check whether a vacuum filter is washable, clean it as instructed, and know when it is safe to reinstall.",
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
      title: "Peut-on laver le filtre d'un aspirateur ?",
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
];

export function getLearningGuide(slug: string) {
  return learningGuides.find((guide) => guide.slug === slug) || null;
}
