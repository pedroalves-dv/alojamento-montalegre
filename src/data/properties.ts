import type { Property } from "@/types/property";

export const properties: Property[] = [
  {
    slug: "casa-do-moinho",
    iconColor: { onDark: "text-sage", onLight: "text-fern" },
    name: { pt: "Casa do Moinho", en: "Casa do Moinho" },
    tagline: {
      pt: "Casa de férias à beira do rio Cávado",
      en: "Holiday house on the Cávado river",
    },
    description: {
      pt: "A Casa do Moinho fica à beira do rio Cávado, em Cambeses do Rio, a cinco minutos de carro do centro de Montalegre. Nasceu onde em tempos trabalhava um moinho de água: o edifício original já não existe, mas ficaram o nome, o rio e o sossego. Por dentro tem o conforto de uma casa de família, com cozinha equipada, lareira e WiFi.\n\nSão 160 m², cinco quartos e cinco casas de banho, para até dez pessoas — o tamanho certo para famílias grandes ou grupos de amigos que querem estar juntos sem estar em cima uns dos outros. Lá fora há jardim, terraço e churrasqueira, com vista para o rio e para a serra.\n\nÉ uma casa para abrandar: o som da água, um céu escuro e cheio de estrelas, a lareira ao fim do dia. Quando apetecer sair, a vila, o castelo e os trilhos do Barroso ficam perto.",
      en: "Casa do Moinho sits on the banks of the Cávado river in Cambeses do Rio, five minutes' drive from the centre of Montalegre. It stands where a water mill once worked: the original building is gone, but the name, the river and the quiet remain. Inside, it has the comforts of a family home, with a fully equipped kitchen, a fireplace and WiFi.\n\nAt 160 m², with five bedrooms and five bathrooms, it sleeps up to ten — the right size for a big family or a group of friends who want to be together without being on top of each other. Outside there's a garden, a terrace and a barbecue, with views of the river and the hills.\n\nIt's a house for slowing down: the sound of the water, a dark sky full of stars, the fire lit at the end of the day. When you feel like going out, the town, the castle and the trails of Barroso are close by.",
    },
    capacity: 10,
    rooms: 5,
    // RNAL (5 rooms, 5 beds), Booking.com ("5 full beds") and Montes de Laboreiro agree, 2026-12-02
    roomsLabel: { pt: "5 quartos de casal", en: "5 double bedrooms" },
    bathrooms: 5,
    sqm: 160,
    location: {
      pt: "Montalegre, à beira do rio Cávado",
      en: "Montalegre, beside the Cávado river",
    },
    coordinates: { lat: 41.8185444, lng: -7.8241824 },
    amenities: {
      pt: [
        "WiFi gratuito",
        "Cozinha totalmente equipada",
        "Lareira",
        "Jardim",
        "Churrasco",
        "Terraço",
        "Varanda",
        "Vista para o rio",
        "Vista para a montanha",
        "Televisão de ecrã plano",
        "Máquina de café",
        "Entrada privativa",
        "Estacionamento gratuito",
        "Roupa de cama incluída",
        "Toalhas incluídas",
      ],
      en: [
        "Free WiFi",
        "Fully equipped kitchen",
        "Fireplace",
        "Garden",
        "BBQ",
        "Terrace",
        "Balcony",
        "River view",
        "Mountain view",
        "Flat-screen TV",
        "Coffee machine",
        "Private entrance",
        "Free parking",
        "Bed linen included",
        "Towels included",
      ],
    },
    booking: {
      url: "https://www.booking.com/hotel/pt/casa-do-moinho-montalegre.html",
      score: "9.2",
      reviewCount: 5,
    },
    google: {
      score: "5.0",
      reviewCount: 4,
      url: "https://share.google/c6ZNGUsFEODd3yNOd",
    },
    airbnbUrl: null,
    facebookUrl: "https://www.facebook.com/profile.php?id=100094692040743",
    instagramUrl: "https://www.instagram.com/alojamentomoinho/",
    phone: "+351 935 663 060",
    whatsappMessage: {
      pt: "Olá, gostaria de saber mais sobre a Casa do Moinho",
      en: "Hello, I'd like to know more about Casa do Moinho",
    },
    seasonal: {
      pt: "Popular no verão — reserve com antecedência",
      en: "Popular in summer — book early",
    },
    priceFrom: 300,
    rentedBy: "house",
    currency: "EUR",
    minStay: 2,
    minStayPeakSeason: 5, // Booking.com: 5-night minimum in July and August (checked 2026-12-02)
    checkinTime: "16:00–22:00",
    checkoutTime: "08:00–11:00",
    noPartiesNote: null,
    petsAllowed: false,
    reviews: {
      allReviewsUrl: "https://share.google/c6ZNGUsFEODd3yNOd",
      items: [
        {
          author: "Manuel M.",
          text: {
            pt: "Espectacular",
            en: "Spectacular",
          },
          lang: "pt",
          platform: "Google",
          rating: 5,
        },
        {
          author: "Paulo",
          country: { pt: "Espanha", en: "Spain" },
          text: {
            pt: "A localização, a paisagem e a atenção do proprietário.",
            en: "The location, the scenery and the owner's attentiveness.",
          },
          lang: "es",
          platform: "Booking.com",
          rating: 5,
        },
        {
          author: "Sergio T.",
          text: {
            pt: "Obrigado pela simpática recepção ao sr. João e sr. Nuno.",
            en: "Thank you for the warm welcome from Mr. João and Mr. Nuno.",
          },
          lang: "pt",
          platform: "Google",
          rating: 5,
        },
        {
          author: "Lidia C.",
          text: {
            pt: "Local tranquilo para um momento de relax",
            en: "A tranquil spot for a moment of relaxation",
          },
          lang: "pt",
          platform: "Google",
          rating: 5,
        },
        {
          author: "Rafael R.",
          text: {
            pt: "Espaço incrível. A Casa dispõe de excelentes condições, muito acolhedora e confortável, limpa e equipada. Está inserido numa lindíssima paisagem, com uma energia magnifica. Óptimo refugio para convívio familiar ou entre amigos, como também para relaxar e entrar em profundo estado de conexão com natureza.",
            en: "An incredible place. The house is in excellent condition, very welcoming and comfortable, clean and well equipped. It sits in a beautiful landscape with a wonderful energy. A great refuge for time with family or friends, and also to relax and feel deeply connected with nature.",
          },
          lang: "pt",
          platform: "Facebook",
          rating: null,
        },
        {
          author: "Carlos A.",
          text: {
            pt: "A calma e o encanto da montanha numa região absolutamente a descobrir pela sua beleza natural, as suas gentes e a sua gastronomia. As instalações são super acolhedoras e estão perfeitamente cuidadas. Adoro!",
            en: "The calm and charm of the mountains, in a region well worth discovering for its natural beauty, its people and its food. The facilities are really cosy and perfectly looked after. I love it!",
          },
          lang: "fr",
          platform: "Facebook",
          rating: null,
        },
      ],
    },
    licenseNumber: "120536/AL",
    languagesSpoken: ["Português", "English", "Español", "Français"],
    nearby: [
      {
        label: { pt: "Montalegre centro", en: "Montalegre centre" },
        distance: { pt: "~5 min", en: "~5 min" },
        mode: "car",
      },
      {
        label: {
          pt: "Parque Nacional Peneda-Gerês",
          en: "Peneda-Gerês National Park",
        },
        distance: { pt: "~15 min", en: "~15 min" },
        mode: "car",
      },
      {
        label: { pt: "Barragem do Alto Rabagão", en: "Alto Rabagão Dam" },
        distance: { pt: "~20 min", en: "~20 min" },
        mode: "car",
      },
      {
        label: { pt: "Braga", en: "Braga" },
        distance: { pt: "~1h30", en: "~1h30" },
        mode: "car",
      },
      {
        label: { pt: "Porto", en: "Porto" },
        distance: { pt: "~2h", en: "~2h" },
        mode: "car",
      },
    ],
    address: {
      pt: "Cambeses do Rio, Montalegre, 5470-041",
      en: "Cambeses do Rio, Montalegre, 5470-041",
    },
    gettingHereNote: {
      pt: "O GPS leva-o até à estrada principal em Cambeses do Rio. Aí, uma placa “Casa do Moinho” indica onde virar para o caminho de terra até à casa.",
      en: "GPS takes you to the main road in Cambeses do Rio. There, a “Casa do Moinho” sign shows where to turn onto the dirt track to the house.",
    },
    seo: {
      title: {
        pt: "Casa do Moinho · Casa de férias à beira-rio em Montalegre",
        en: "Casa do Moinho · Riverside Holiday House in Montalegre",
      },
      description: {
        pt: "Casa inteira para até 10 pessoas à beira do rio Cávado, a 5 minutos de Montalegre: 5 quartos, lareira, jardim e churrasqueira. Reserve diretamente.",
        en: "A whole house for up to 10 on the Cávado river, five minutes from Montalegre: 5 bedrooms, fireplace, garden and barbecue. Book direct.",
      },
    },
    // Photo 1 is the home hero; the card shows the house from the side, with the terrace
    cardImage: "/images/casa-do-moinho/3.jpg",
    images: [
      "/images/casa-do-moinho/1.jpg",
      "/images/casa-do-moinho/2.jpg",
      "/images/casa-do-moinho/3.jpg",
      "/images/casa-do-moinho/4.jpg",
      "/images/casa-do-moinho/5.jpg",
      "/images/casa-do-moinho/6.jpg",
      "/images/casa-do-moinho/7.jpg",
      "/images/casa-do-moinho/8.jpg",
      "/images/casa-do-moinho/9.jpg",
      "/images/casa-do-moinho/10.jpg",
      "/images/casa-do-moinho/11.jpg",
      "/images/casa-do-moinho/12.jpg",
      "/images/casa-do-moinho/13.jpg",
    ],
  },
  {
    slug: "casa-de-campo-o-castelo",
    iconColor: { onDark: "text-amber-light", onLight: "text-amber" },
    // The registered name (RNET), also used on its Google profile
    name: { pt: "Casa de Campo O Castelo", en: "Casa de Campo O Castelo" },
    tagline: {
      pt: "Quartos ao pé do castelo de Montalegre",
      en: "Rooms at the foot of Montalegre castle",
    },
    description: {
      pt: "A Casa de Campo O Castelo fica no Terreiro do Açougue, no centro histórico de Montalegre, ao pé do castelo medieval. Fica mesmo encostada ao castelo: sai-se à porta e as muralhas estão ali à frente.\n\nTem quatro quartos, para até oito pessoas no total. Reserve um quarto para uma escapadinha a dois, ou vários para a família ou um grupo de amigos. Daqui faz-se a vila a pé: o castelo, a Igreja de Santa Maria do Castelo e as tascas ficam a poucos passos, e o carro fica no estacionamento gratuito até ao dia de ir ao Parque Nacional, à Serra do Larouco ou ao Alto Rabagão.\n\nÉ também a escolha certa para a Feira do Fumeiro ou uma sexta-feira 13: está no meio da festa e, quando a noite acabar, a cama fica a dois passos.",

      en: "Casa de Campo O Castelo stands on Terreiro do Açougue, in Montalegre's old town, at the foot of the medieval castle. It stands right up against the castle: step out of the door and the walls are right in front of you.\n\nIt has four rooms, sleeping up to eight in total. Book one for a short break for two, or several for a family or a group of friends. From here you can walk the whole town: the castle, the Church of Santa Maria do Castelo and the tascas are a few steps away, and the car stays in the free parking until the day you head out to the National Park, Serra do Larouco or Alto Rabagão.\n\nIt's also the place to stay for the Fumeiro Fair or a Friday the 13th: you're in the middle of it all, and when the night is over, bed is a few steps away.",
    },
    capacity: 8,
    rooms: 4,
    bathrooms: 4,
    sqm: null,
    location: {
      pt: "Montalegre, junto ao Castelo",
      en: "Montalegre, next to the Castle",
    },
    coordinates: { lat: 41.8261156, lng: -7.7915704 },
    amenities: {
      pt: [
        "Casa de banho privativa",
        "WiFi gratuito",
        "Estacionamento gratuito",
        "Varanda",
        "Ao pé do castelo",
        "Bar/lounge",
        "Serviço de quartos",
        "Restaurante no rés-do-chão",
        "Propriedade para não fumadores",
      ],
      en: [
        "Private bathroom",
        "Free WiFi",
        "Free parking",
        "Balcony",
        "At the foot of the castle",
        "Bar/lounge",
        "Room service",
        "On-site restaurant",
        "Non-smoking property",
      ],
    },
    booking: {
      url: null,
      score: null,
      reviewCount: null,
    },
    google: {
      score: "4.7",
      reviewCount: 23,
      url: "https://share.google/G2otAJCCjsx65SQcV",
    },
    airbnbUrl: null,
    facebookUrl: null,
    instagramUrl: null,
    phone: "+351 276 511 237",
    // The owner takes Casa de Campo O Castelo bookings on the landline only
    whatsappMessage: null,
    seasonal: {
      pt: "Na Feira do Fumeiro e nas noites de sexta-feira 13 a vila enche — reserve com antecedência.",
      en: "The town fills up for the Fumeiro Fair and on Friday the 13th — book early.",
    },
    showNextFriday13: true,
    priceFrom: 70,
    rentedBy: "room",
    currency: "EUR",
    minStay: 2,
    minStayPeakSeason: null,
    checkinTime: "16:00–22:00",
    checkoutTime: "11:00",
    noPartiesNote: null,
    petsAllowed: false,
    reviews: {
      allReviewsUrl: "https://share.google/G2otAJCCjsx65SQcV",
      items: [
        {
          // Google, 2026-11 (checked on the profile 2026-12-02)
          author: "Catarina P.",
          text: {
            pt: "Quarto muito limpo e cheiroso, pequeno almoço muito bom com compota de abóbora caseira.",
            en: "A very clean, fresh-smelling room, and a very good breakfast with homemade pumpkin jam.",
          },
          lang: "pt",
          platform: "Google",
          rating: 5,
        },
        {
          author: "Rui M.",
          text: {
            pt: "No restaurante as refeições são maravilhosas, e a Senhora Anabela Dias, é uma simpatia.",
            en: "The meals in the restaurant are wonderful, and Senhora Anabela Dias is a delight.",
          },
          lang: "pt",
          platform: "Google",
          rating: 5,
        },
        {
          author: "Hugo C.",
          text: {
            pt: "Adorei O Castelo...a proprietária muito simpática...quartos muito aconchegantes...fiquei com vista para a Vila do Montalegre...com terraço junto ao castelo...ficou a promessa de voltar novamente",
            en: "Loved O Castelo...the owner very friendly...very cosy rooms...mine looked out over the town of Montalegre...with a terrace by the castle...left promising to come back",
          },
          lang: "pt",
          platform: "Google",
          rating: 5,
        },
        {
          author: "António S.",
          text: {
            pt: "Achei um lugar muito acolhedor e as pessoas muito simpáticas. A localização é excelente.",
            en: "A very welcoming place, and the people are really friendly. The location is excellent.",
          },
          lang: "pt",
          platform: "Google",
          rating: 5,
        },
      ],
    },
    licenseNumber: "RNET n.º 5723",
    languagesSpoken: ["Português", "English", "Español", "Français"],
    nearby: [
      {
        label: { pt: "Tasca do Açougue", en: "Tasca do Açougue" },
        distance: { pt: "0,1 km", en: "0.1 km" },
        mode: "walk",
      },
      {
        label: { pt: "Castelo de Montalegre", en: "Montalegre Castle" },
        distance: { pt: "2 min", en: "2 min" },
        mode: "walk",
      },
      {
        label: {
          pt: "Igreja de Santa Maria do Castelo",
          en: "Church of Santa Maria do Castelo",
        },
        distance: { pt: "2 min", en: "2 min" },
        mode: "walk",
      },
      {
        label: {
          pt: "Parque Nacional Peneda-Gerês",
          en: "Peneda-Gerês National Park",
        },
        distance: { pt: "~15 min", en: "~15 min" },
        mode: "car",
      },
      {
        label: { pt: "Barragem do Alto Rabagão", en: "Alto Rabagão Dam" },
        distance: { pt: "~20 min", en: "~20 min" },
        mode: "car",
      },
      {
        label: { pt: "Braga", en: "Braga" },
        distance: { pt: "~1h30", en: "~1h30" },
        mode: "car",
      },
      {
        label: { pt: "Porto", en: "Porto" },
        distance: { pt: "~2h", en: "~2h" },
        mode: "car",
      },
    ],
    address: {
      pt: "Terreiro do Açougue n.º 1, Montalegre, 5470-250",
      en: "Terreiro do Açougue n.º 1, Montalegre, 5470-250",
    },
    gettingHereNote: {
      pt: "A casa fica no coração histórico de Montalegre, mesmo ao lado do Castelo. Estacionamento gratuito disponível no local.",
      en: "The house is in Montalegre's historic centre, right next to the Castle. Free parking available on site.",
    },
    seo: {
      title: {
        pt: "Casa de Campo O Castelo · Quartos junto ao castelo, Montalegre",
        en: "Casa de Campo O Castelo · Guest Rooms by Montalegre Castle",
      },
      description: {
        pt: "Quatro quartos no centro histórico de Montalegre, ao pé do castelo, com o Restaurante O Castelo no rés-do-chão. Estacionamento gratuito. Reserve por telefone.",
        en: "Four guest rooms in Montalegre's old town, at the foot of the castle, with O Castelo restaurant downstairs. Free parking. Book direct by phone.",
      },
    },
    restaurantInfo: {
      name: { pt: "Restaurante O Castelo", en: "O Castelo Restaurant" },
      description: {
        pt: "No rés-do-chão funciona o Restaurante O Castelo, gerido pela mesma família. Cozinha transmontana tradicional, a uma escada de distância.",
        en: "The ground floor is home to O Castelo restaurant, run by the same family. Traditional Trás-os-Montes cooking, one flight of stairs away.",
      },
    },
    images: [
      "/images/casa-do-castelo/1.jpg",
      "/images/casa-do-castelo/2.jpg",
      "/images/casa-do-castelo/3.jpg",
      "/images/casa-do-castelo/4.jpg",
      "/images/casa-do-castelo/5.jpg",
      "/images/casa-do-castelo/6.jpg",
      "/images/casa-do-castelo/7.jpg",
    ],
  },
];
