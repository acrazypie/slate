import type { LegalDocs } from './types';

export const fr: LegalDocs = {
  privacy: {
    description:
      'Comment Slate traite les données personnelles de ses utilisateurs, au regard du règlement (UE) 2016/679 (RGPD).',
    updated: 'Dernière mise à jour : 4 décembre 2026',
    intro: [
      'Cette politique décrit comment Slate traite les données personnelles : l’application Android et iOS et le site web de Slate. Elle est rédigée conformément à l’article 13 du règlement (UE) 2016/679 (« RGPD ») et au décret législatif italien 196/2003 modifié par le décret législatif 101/2018 (le « Code italien de la vie privée »).',
    ],
    sections: [
      {
        title: 'Comment l’application Slate traite vos données',
        blocks: [
          'L’application Slate conserve vos données sur votre téléphone. Elle n’a ni compte ni serveur géré par nous : vos blocs, postes, rotations, réglages et rappels restent uniquement sur l’appareil. Nous ne les recevons pas. L’application ne contient ni analyse, ni publicité, ni suivi.',
          [
            '**Calendriers du téléphone** (Android et iOS). Si vous autorisez l’accès au calendrier, l’application affiche les événements des calendriers du téléphone et, si vous le choisissez, copie vos blocs et postes dans un calendrier. Tout cela se passe sur l’appareil ; nous n’envoyons rien.',
            '**Rappels et notifications**. Les rappels avant les événements et les postes sont programmés et affichés par votre téléphone. Ils n’utilisent aucun serveur. Vous pouvez les modifier ou les désactiver dans Réglages › Notifications.',
            '**Vérification des mises à jour** (Android). Environ toutes les six heures, l’application demande à GitHub (api.github.com) si une version plus récente de Slate existe. Lorsque vous choisissez d’installer une mise à jour, l’APK est téléchargé depuis GitHub et sa somme SHA-256 est vérifiée avant l’installation. GitHub reçoit les données techniques qu’une telle requête transporte, comme votre adresse IP, selon sa propre politique de confidentialité.',
            'Slate peut afficher de temps en temps une notification, que vous pouvez désactiver dans Réglages › Notifications, vous invitant à soutenir l’application sur Ko-fi. La notification est créée sur votre téléphone et l’application n’envoie rien à Ko-fi. Un appui ouvre ko-fi.com dans votre navigateur. La politique de confidentialité de Ko-fi s’applique à tout don que vous y faites.',
            '**Sauvegardes**. Vous pouvez exporter vos données dans un fichier et les réimporter. Le fichier est enregistré où vous le choisissez et ne nous est jamais envoyé. Toute personne qui possède ce fichier peut le lire : conservez-le en lieu sûr.',
          ],
        ],
      },
      {
        title: 'Le site web de Slate',
        blocks: [
          'Le site web utilise le même planificateur dans votre navigateur. Il n’a ni comptes ni connexion. Vos blocs, services, rotations et réglages sont enregistrés dans le stockage local de votre navigateur et ne sont pas envoyés à nos serveurs. Le site n’envoie pas vos données de planification à nos serveurs.',
        ],
      },
      {
        title: '1. Responsable du traitement',
        blocks: [
          'Le responsable du traitement est **Matteo Genesio**, joignable par email à **egenesio@proton.me**. Pour les données qui n’existent que sur votre appareil, comme décrit ci-dessus, nous n’y avons pas accès et l’application ne nous les transmet pas.',
        ],
      },
      {
        title: '2. Données traitées',
        blocks: [
          [
            '**Données techniques** : adresse IP et données techniques des requêtes, collectées par nos prestataires d’infrastructure (Vercel) pour la sécurité et le fonctionnement du service.',
            '**Stockage** : le site conserve vos réglages et vos données de planning dans le stockage local de votre navigateur. Il ne dépose aucun cookie de suivi, d’analyse ou de marketing.',
          ],
          'Dans l’application, nous ne collectons aucune donnée personnelle. Les données que vous saisissez dans l’application sont décrites ci-dessus et restent sur votre appareil.',
        ],
      },
      {
        title: '3. Finalités et bases juridiques du traitement',
        blocks: [
          [
            '**Sécurité et prévention des abus et de la fraude** : art. 6(1)(f) RGPD, intérêt légitime du responsable.',
            '**Calendrier du téléphone et notifications dans l’application** : art. 6(1)(a) RGPD, votre consentement, donné lorsque vous accordez l’autorisation ou activez la fonction. Vous pouvez le retirer à tout moment dans l’application ou dans les réglages de votre téléphone.',
            '**Vérification des mises à jour et avis de nouvelle version** (Android) : art. 6(1)(f) RGPD, intérêt légitime à vous faire installer la version actuelle. Vous pouvez désactiver l’avis dans Réglages › Notifications.',
          ],
          'Nous ne pratiquons ni prospection directe, ni profilage, ni publicité fondés sur vos données.',
        ],
      },
      {
        title: '4. Destinataires des données et prestataires tiers',
        blocks: [
          'Nos prestataires d’hébergement et de mises à jour agissent en qualité de sous-traitants (art. 28 RGPD), liés par contrat à ne traiter les données que pour les finalités énoncées ci-dessus :',
          [
            '**Vercel Inc.** : hébergement du site web. Société basée aux États-Unis.',
            '**GitHub, Inc.** : héberge les versions de Slate et répond aux vérifications de mise à jour de l’application. Société basée aux États-Unis.',
          ],
          'Ko-fi est un site tiers. L’application ne l’ouvre que lorsque vous touchez le lien.',
        ],
      },
      {
        title: '5. Transferts de données hors de l’UE',
        blocks: [
          'Vercel Inc. et GitHub, Inc. sont basés aux États-Unis. Les transferts vers ces prestataires reposent sur des garanties appropriées au titre du chapitre V du RGPD, telles que les clauses contractuelles types approuvées par la Commission européenne et/ou l’adhésion au Data Privacy Framework UE-États-Unis, le cas échéant. Vous pouvez demander au responsable du traitement plus d’informations sur ces garanties.',
        ],
      },
      {
        title: '6. Durée de conservation',
        blocks: [
          'Les données de l’application restent sur votre appareil jusqu’à ce que vous les effaciez (Réglages › Sauvegarde › effacer toutes les données) ou que vous désinstalliez l’application. Les événements copiés dans votre agenda du téléphone y restent jusqu’à ce que vous les supprimiez dans ces services.',
        ],
      },
      {
        title: '7. Vos droits',
        blocks: [
          'En tant que personne concernée, vous avez le droit de :',
          [
            'accéder à vos données personnelles (art. 15 RGPD) ;',
            'les faire rectifier si elles sont inexactes (art. 16 RGPD) ;',
            'les faire effacer, dans les limites prévues par la loi (art. 17 RGPD) ;',
            'obtenir la limitation du traitement (art. 18 RGPD) ;',
            'recevoir vos données dans un format structuré et lisible (portabilité, art. 20 RGPD) ;',
            's’opposer au traitement fondé sur l’intérêt légitime (art. 21 RGPD) ;',
            'retirer à tout moment le consentement donné, sans remettre en cause la licéité du traitement effectué auparavant.',
          ],
          'Pour les données conservées uniquement sur votre appareil, vous pouvez exercer ces droits vous-même : exporter une sauvegarde, corriger ou supprimer des éléments dans l’application, ou effacer toutes les données. Pour tout le reste, écrivez à **egenesio@proton.me**. Vous avez également le droit d’introduire une réclamation auprès de l’autorité de contrôle compétente :',
          'Garante per la protezione dei dati personali (autorité italienne de protection des données), Piazza Venezia 11, 00187 Rome : www.garanteprivacy.it',
        ],
      },
      {
        title: '8. Mineurs',
        blocks: [
          'Le Service n’est pas destiné aux enfants de moins de 14 ans (âge du consentement numérique au titre de l’art. 2-quinquies du Code italien de la vie privée). Nous ne collectons pas sciemment de données de mineurs de cet âge ; si nous apprenions en avoir collecté, nous les supprimerions.',
        ],
      },
      {
        title: '9. Sécurité des données',
        blocks: [
          'L’application conserve ses données sur votre appareil, où les autres applications ne peuvent pas les lire. Le site utilise des connexions chiffrées (TLS/HTTPS), et l’accès à nos systèmes est limité au personnel autorisé.',
        ],
      },
      {
        title: '10. Modifications de cette politique',
        blocks: [
          'Cette politique peut être mise à jour au fil du temps, par exemple lorsqu’une nouvelle fonction change ce que fait l’application. En cas de modification substantielle, nous vous en informerons via le Service ou par email avant son entrée en vigueur.',
        ],
      },
      {
        title: '11. Contact',
        blocks: [
          'Pour toute question sur cette politique ou sur le traitement de vos données, écrivez à **egenesio@proton.me**.',
        ],
      },
    ],
  },

  terms: {
    description: 'Conditions d’utilisation de l’application et du site Slate.',
    updated: 'Dernière mise à jour : 4 décembre 2026',
    intro: [
      'Les présentes Conditions d’utilisation (« Conditions ») régissent l’utilisation de Slate (le « Service »), l’application Android et iOS et le site web, fournis par **Matteo Genesio** (« le Titulaire », « nous »). En utilisant le Service, vous acceptez intégralement les présentes Conditions.',
    ],
    sections: [
      {
        title: '1. Description du Service',
        blocks: [
          'Slate est une application et un site pour organiser votre semaine en blocs horaires (études, travail, cours et autres catégories), avec services, rotations, estimations de salaire et rappels. Les deux fonctionnent sur votre appareil sans compte. Le service est gratuit : il n’a ni fonctionnalités payantes ni abonnements. Le soutien volontaire via Ko-fi est facultatif et ne débloque rien. Le service est en développement actif : des fonctionnalités peuvent être ajoutées, modifiées ou retirées avec le temps.',
        ],
      },
      {
        title: '2. Absence de comptes et conditions requises',
        blocks: [
          'Slate n’a pas de comptes. Vos données sont conservées dans le navigateur ou l’application de l’appareil que vous utilisez, et vous êtes responsable de la sécurité de cet appareil. Effacer les données du site dans votre navigateur, ou désinstaller l’application, supprime les données conservées sur cet appareil ; comme il n’y a pas de compte, nous ne pouvons pas les récupérer pour vous.',
        ],
      },
      {
        title: '3. Utilisation autorisée',
        blocks: [
          'En utilisant Slate, vous acceptez de ne pas :',
          [
            'utiliser le Service à des fins illégales ou non autorisées ;',
            'tenter d’accéder sans autorisation aux données ou aux systèmes du Service ;',
            'perturber le fonctionnement normal du Service (par ex. par des attaques, du scraping automatisé ou une surcharge intentionnelle) ;',
            'téléverser des contenus illégaux, offensants ou portant atteinte aux droits d’autrui.',
          ],
        ],
      },
      {
        title: '4. Vos contenus',
        blocks: [
          'Vous conservez la pleine propriété des contenus que vous saisissez dans Slate (titres de blocs, heures, catégories, services). Les contenus restent sur votre appareil et ne nous sont pas transmis. Nous ne revendiquons aucun droit sur vos contenus et ne les partageons pas avec des tiers.',
        ],
      },
      {
        title: '5. Autorisations et services tiers',
        blocks: [
          'Si vous autorisez l’accès au calendrier, vous êtes responsable des autorisations accordées. GitHub et Ko-fi sont des services tiers avec leurs propres conditions et politiques de confidentialité ; l’application ne s’y connecte que dans les conditions décrites dans la [Politique de confidentialité](/privacy).',
          'Les mises à jour sont facultatives. L’application peut vous signaler qu’une nouvelle version est disponible, mais c’est vous qui décidez si et quand l’installer.',
        ],
      },
      {
        title: '6. Propriété intellectuelle du Service',
        blocks: [
          'Le code, le design, la marque « Slate » et toute autre partie du Service qui ne constitue pas vos contenus restent la propriété du Titulaire et sont protégés par les lois applicables en matière de propriété intellectuelle. Vous ne pouvez pas les copier, les modifier ni les distribuer sans autorisation écrite.',
        ],
      },
      {
        title: '7. Disponibilité du Service',
        blocks: [
          'Le Service est fourni « en l’état », sans garantie de continuité, d’absence d’erreurs ou d’adéquation à un usage particulier. Les rappels dépendent des réglages de votre téléphone et du système d’exploitation ; ils peuvent arriver en retard ou ne pas arriver. Il s’agit d’un produit en développement actif : des interruptions, des maintenances ou des changements de fonctions peuvent survenir. Ne considérez pas Slate comme votre seule source d’information critique sur vos engagements.',
        ],
      },
      {
        title: '8. Limitation de responsabilité',
        blocks: [
          'Dans la mesure maximale permise par la loi applicable, le Titulaire n’est pas responsable des dommages indirects, de la perte de données ou de la perte de bénéfices résultant de l’utilisation du Service ou de l’impossibilité de l’utiliser. Rien dans les présentes Conditions n’exclut ni ne limite une responsabilité qui ne peut être exclue ou limitée en vertu de la loi applicable, y compris les droits impératifs reconnus aux consommateurs. Effectuez des sauvegardes régulières avec la fonction d’export de l’application.',
        ],
      },
      {
        title: '9. Suspension et résiliation',
        blocks: [
          'Effacer les données du site dans votre navigateur, ou désinstaller l’application, supprime les données conservées sur votre appareil. Nous nous réservons le droit de suspendre le service ou les rappels de toute personne qui enfreint ces conditions, en la prévenant lorsque c’est raisonnablement possible.',
        ],
      },
      {
        title: '10. Modifications des Conditions',
        blocks: [
          'Nous pouvons mettre à jour les présentes Conditions au fil du temps. En cas de modification substantielle, nous vous en informerons via le Service ou par email, raisonnablement avant leur entrée en vigueur.',
        ],
      },
      {
        title: '11. Droit applicable et juridiction',
        blocks: [
          'Les présentes Conditions sont régies par le droit italien. Si vous utilisez le Service en tant que consommateur résidant dans l’Union européenne, vous avez le droit de saisir les tribunaux du lieu où vous résidez, conformément aux règles impératives de protection des consommateurs. Vous pouvez également utiliser la plateforme européenne de règlement en ligne des litiges (RLL), disponible sur [ec.europa.eu/consumers/odr](https://ec.europa.eu/consumers/odr).',
        ],
      },
      {
        title: '12. Contact',
        blocks: ['Pour toute question sur les présentes Conditions, écrivez à **egenesio@proton.me**.'],
      },
    ],
  },
};
