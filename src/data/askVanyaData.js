export const askVanyaProductGroups = {
  masalas: [
    {
      label: 'Turmeric Powder',
      slug: 'turmeric-powder',
    },
    {
      label: 'Chilli Powder',
      slug: 'chilli-powder',
    },
    {
      label: 'Kashmiri Chili Powder',
      slug: 'kashmiri-chili-powder',
    },
    {
      label: 'Pepper Powder',
      slug: 'pepper-powder',
    },
    {
      label: 'Coriander Powder',
      slug: 'coriander-powder',
    },
    {
      label: 'Garam Masala',
      slug: 'garam-masala',
    },
    {
      label: 'Chicken Masala',
      slug: 'chicken-masala',
    },
    {
      label: 'Biriyani Masala',
      slug: 'biriyani-masala',
    },
    {
      label: 'Sambar Powder',
      slug: 'sambar-powder',
    },
    {
      label: 'Rasam Powder',
      slug: 'rasam-powder',
    },
    {
      label: 'Egg Masala',
      slug: 'egg-masala',
    },
    {
      label: 'Fish Masala',
      slug: 'fish-masala',
    },
    {
      label: 'Pickle Powder',
      slug: 'pickle-powder',
    },
  ],

  spices: [
    {
      label: 'Raw Pepper',
      slug: 'raw-pepper',
    },
    {
      label: 'Cardamom',
      slug: 'cardamom',
    },
    {
      label: 'Malabar Tamarind',
      slug: 'malabar-tamarind',
    },
    {
      label: 'Cloves',
      slug: 'cloves',
    },
    {
      label: 'Cinnamon',
      slug: 'cinnamon',
    },
    {
      label: 'Dry Ginger',
      slug: 'dry-ginger',
    },
  ],

  tea: [
    {
      label: 'Wayanad Tea',
      slug: 'wayanad-tea',
    },
    {
      label: 'Cardamom Tea',
      slug: 'cardamom-tea',
    },
    {
      label: 'Masala Tea',
      slug: 'masala-tea',
    },
    {
      label: 'Ginger Tea',
      slug: 'ginger-tea',
    },
    {
      label: 'Lemon Tea',
      slug: 'lemon-tea',
    },
    {
      label: 'Green Tea',
      slug: 'green-tea',
    },
    {
      label: 'Earl Grey Tea',
      slug: 'earl-grey-tea',
    },
  ],

  coffee: [
    {
      label: 'Wayanad Coffee',
      slug: 'wayanad-coffee',
    },
    {
      label: 'Masala Coffee',
      slug: 'masala-coffee',
    },
    {
      label: 'Ginger Coffee',
      slug: 'ginger-coffee',
    },
  ],

  nuts: [
    {
      label: 'Almond',
      slug: 'almond',
    },
    {
      label: 'Cashew',
      slug: 'cashew',
    },
    {
      label: 'Black Pepper Cashews',
      slug: 'black-pepper-cashews',
    },
  ],

  oils: [
    {
      label: 'Pure Coconut Oil',
      slug: 'pure-coconut-oil',
    },
    {
      label: 'Virgin Coconut Oil - Cold Pressed',
      slug: 'pure-virgin-coconut-oil-cold-pressed',
    },
    {
      label: 'Vendha Velichenna',
      slug:
        'vendha-velichenna-pure-virgin-coconut-oil-hot-pressed',
    },
  ],
}

export const askVanyaNodes = {
  welcome: {
    eyebrow: 'Vanya guided assistant',
    message:
      'Hello. I can help you explore Vanya products, choose what suits your needs, understand our credentials, plan a community stall, or connect with our team.',
    choices: [
      {
        label: 'Explore our products',
        target: 'explore',
      },
      {
        label: 'Help me choose',
        target: 'choose',
      },
      {
        label: 'I am a first-time buyer',
        target: 'firstBuyer',
      },
      {
        label: 'Orders and delivery',
        target: 'orders',
      },
      {
        label: 'Product use and storage',
        target: 'productCare',
      },
      {
        label: 'Certifications and registrations',
        target: 'credentials',
      },
      {
        label: 'Bring Vanya to my community',
        target: 'stallIntroduction',
      },
      {
        label: 'Bulk supply and export',
        target: 'bulkIntroduction',
      },
      {
        label: 'Speak with the Vanya team',
        action: 'whatsapp',
      },
    ],
  },

  explore: {
    eyebrow: 'Explore Vanya',
    message:
      'Which Vanya collection would you like to explore?',
    choices: [
      {
        label: 'Masalas',
        target: 'masalas',
      },
      {
        label: 'Whole spices',
        target: 'spices',
      },
      {
        label: 'Tea and coffee',
        target: 'beverages',
      },
      {
        label: 'Nuts and Forest Honey',
        target: 'nutsAndHoney',
      },
      {
        label: 'Coconut oils',
        target: 'oils',
      },
      {
        label: 'Back to main menu',
        target: 'welcome',
        secondary: true,
      },
    ],
  },

  masalas: {
    eyebrow: 'Masala collection',
    message:
      'Choose a masala to open its complete product page, ingredients, suggested uses and storage information.',
    productGroup: 'masalas',
    choices: [
      {
        label: 'Help me choose a masala',
        target: 'chooseMasala',
        featured: true,
      },
      {
        label: 'Back to collections',
        target: 'explore',
        secondary: true,
      },
    ],
  },

  spices: {
    eyebrow: 'Whole-spice collection',
    message:
      'Choose a whole spice to learn more about its character, suggested uses and storage guidance.',
    productGroup: 'spices',
    choices: [
      {
        label: 'Back to collections',
        target: 'explore',
        secondary: true,
      },
    ],
  },

  beverages: {
    eyebrow: 'Tea and coffee',
    message:
      'Would you like to explore tea, coffee or get help choosing a drink?',
    choices: [
      {
        label: 'Explore tea',
        target: 'tea',
      },
      {
        label: 'Explore coffee',
        target: 'coffee',
      },
      {
        label: 'Help me choose a drink',
        target: 'chooseDrink',
        featured: true,
      },
      {
        label: 'Back to collections',
        target: 'explore',
        secondary: true,
      },
    ],
  },

  tea: {
    eyebrow: 'Tea collection',
    message:
      'Choose a tea to open its complete product page.',
    productGroup: 'tea',
    choices: [
      {
        label: 'Back to tea and coffee',
        target: 'beverages',
        secondary: true,
      },
    ],
  },

  coffee: {
    eyebrow: 'Coffee collection',
    message:
      'Choose a coffee to open its complete product page.',
    productGroup: 'coffee',
    choices: [
      {
        label: 'Back to tea and coffee',
        target: 'beverages',
        secondary: true,
      },
    ],
  },

  nutsAndHoney: {
    eyebrow: 'Naturally enjoyable choices',
    message:
      'Would you like to explore nuts or learn more about Vanya Forest Honey?',
    choices: [
      {
        label: 'Explore nuts',
        target: 'nuts',
      },
      {
        label: 'Discover Forest Honey',
        target: 'honey',
      },
      {
        label: 'Back to collections',
        target: 'explore',
        secondary: true,
      },
    ],
  },

  nuts: {
    eyebrow: 'Nuts collection',
    message:
      'Choose the simple option you prefer or explore our pepper-seasoned cashews.',
    productGroup: 'nuts',
    choices: [
      {
        label: 'Help me choose nuts',
        target: 'chooseNuts',
        featured: true,
      },
      {
        label: 'Back',
        target: 'nutsAndHoney',
        secondary: true,
      },
    ],
  },

  chooseNuts: {
    eyebrow: 'Nut selection guide',
    message:
      'Choose Cashew for a simple cashew option, Black Pepper Cashews for a seasoned peppery snack, or Almond if you prefer almonds.',
    choices: [
      {
        label: 'View Cashew',
        product: 'cashew',
      },
      {
        label: 'View Black Pepper Cashews',
        product: 'black-pepper-cashews',
      },
      {
        label: 'View Almond',
        product: 'almond',
      },
      {
        label: 'Back',
        target: 'nuts',
        secondary: true,
      },
    ],
  },

  honey: {
    eyebrow: 'Vanya Forest Honey',
    message:
      'What would you like to understand about Forest Honey?',
    choices: [
      {
        label: 'Where does it come from?',
        target: 'honeySource',
      },
      {
        label: 'Why can colour and taste vary?',
        target: 'honeyVariation',
      },
      {
        label: 'How can I use it?',
        target: 'honeyUse',
      },
      {
        label: 'How should I store it?',
        target: 'honeyStorage',
      },
      {
        label: 'View Forest Honey',
        product: 'forest-honey',
      },
      {
        label: 'Back',
        target: 'nutsAndHoney',
        secondary: true,
      },
    ],
  },

  honeySource: {
    eyebrow: 'Forest origin',
    message:
      'Vanya Forest Honey comes from bees foraging across forest vegetation. Floral sources and seasonal conditions influence each harvest, so natural variation is expected.',
    choices: [
      {
        label: 'Why does it vary?',
        target: 'honeyVariation',
      },
      {
        label: 'How can I use it?',
        target: 'honeyUse',
      },
      {
        label: 'View Forest Honey',
        product: 'forest-honey',
      },
      {
        label: 'Back to honey topics',
        target: 'honey',
        secondary: true,
      },
    ],
  },

  honeyVariation: {
    eyebrow: 'Natural variation',
    message:
      'The colour, aroma, flavour and consistency of natural honey can vary with floral sources, season and storage conditions. Crystallisation can occur naturally and does not by itself indicate a quality problem.',
    choices: [
      {
        label: 'Storage guidance',
        target: 'honeyStorage',
      },
      {
        label: 'View Forest Honey',
        product: 'forest-honey',
      },
      {
        label: 'Back to honey topics',
        target: 'honey',
        secondary: true,
      },
    ],
  },

  honeyUse: {
    eyebrow: 'Everyday use',
    message:
      'Forest Honey can be enjoyed according to personal preference with tea, toast, breakfast dishes or other foods. Honey should not be given to children below one year of age.',
    choices: [
      {
        label: 'How should I store it?',
        target: 'honeyStorage',
      },
      {
        label: 'View Forest Honey',
        product: 'forest-honey',
      },
      {
        label: 'Back to honey topics',
        target: 'honey',
        secondary: true,
      },
    ],
  },

  honeyStorage: {
    eyebrow: 'Honey storage',
    message:
      'Keep the bottle tightly closed in a clean, dry place away from direct sunlight and moisture. Always use a clean, dry spoon.',
    choices: [
      {
        label: 'View Forest Honey',
        product: 'forest-honey',
      },
      {
        label: 'Back to honey topics',
        target: 'honey',
        secondary: true,
      },
      {
        label: 'Back to main menu',
        target: 'welcome',
        secondary: true,
      },
    ],
  },

  oils: {
    eyebrow: 'Vanya coconut oils',
    message:
      'Would you like to explore all oils or understand which preparation may suit your intended use?',
    choices: [
      {
        label: 'Show all coconut oils',
        target: 'allOils',
      },
      {
        label: 'Help me choose an oil',
        target: 'chooseOil',
        featured: true,
      },
      {
        label: 'Explain the differences',
        target: 'oilDifference',
      },
      {
        label: 'Back to collections',
        target: 'explore',
        secondary: true,
      },
    ],
  },

  allOils: {
    eyebrow: 'Coconut oil collection',
    message:
      'Choose an oil to view its preparation, product information and suggested uses.',
    productGroup: 'oils',
    choices: [
      {
        label: 'Help me choose',
        target: 'chooseOil',
        featured: true,
      },
      {
        label: 'Back',
        target: 'oils',
        secondary: true,
      },
    ],
  },

  chooseOil: {
    eyebrow: 'Oil selection guide',
    message:
      'What are you mainly looking for?',
    choices: [
      {
        label: 'Regular household cooking',
        target: 'oilRegular',
      },
      {
        label: 'Cold-pressed virgin coconut oil',
        target: 'oilColdPressed',
      },
      {
        label: 'Traditional hot-processed oil',
        target: 'oilTraditional',
      },
      {
        label: 'Personal-care use',
        target: 'oilPersonalCare',
      },
      {
        label: 'Compare all three',
        target: 'oilDifference',
      },
      {
        label: 'Back',
        target: 'oils',
        secondary: true,
      },
    ],
  },

  oilRegular: {
    eyebrow: 'Suggested starting point',
    message:
      'For regular household cooking, begin by exploring Vanya Pure Coconut Oil. Please check the product page and label guidance for complete information.',
    choices: [
      {
        label: 'View Pure Coconut Oil',
        product: 'pure-coconut-oil',
      },
      {
        label: 'Compare all oils',
        target: 'oilDifference',
      },
      {
        label: 'Back to oil guide',
        target: 'chooseOil',
        secondary: true,
      },
    ],
  },

  oilColdPressed: {
    eyebrow: 'Cold-pressed choice',
    message:
      'If you specifically want cold-pressed virgin coconut oil with its natural coconut character, explore Vanya Virgin Coconut Oil - Cold Pressed.',
    choices: [
      {
        label: 'View Virgin Coconut Oil',
        product:
          'pure-virgin-coconut-oil-cold-pressed',
      },
      {
        label: 'Compare all oils',
        target: 'oilDifference',
      },
      {
        label: 'Back to oil guide',
        target: 'chooseOil',
        secondary: true,
      },
    ],
  },

  oilTraditional: {
    eyebrow: 'Traditional preparation',
    message:
      'Vanya Vendha Velichenna is traditionally hot-processed virgin coconut oil prepared from fresh coconut milk. It is also commonly known as Ventha Velichenna or Urukku Velichenna. Explore the product page to understand its preparation, characteristic aroma, storage guidance and current ordering options.',
    choices: [
      {
        label: 'View Vendha Velichenna',
        product:
          'vendha-velichenna-pure-virgin-coconut-oil-hot-pressed',
      },
      {
        label: 'Compare all oils',
        target: 'oilDifference',
      },
      {
        label: 'Back to oil guide',
        target: 'chooseOil',
        secondary: true,
      },
    ],
  },

  oilPersonalCare: {
    eyebrow: 'Personal-care exploration',
    message:
      'For traditional personal-care use, customers commonly explore Virgin Coconut Oil or Vendha Velichenna. Choose a product to read its complete guidance. Discontinue use if irritation occurs.',
    choices: [
      {
        label: 'View Virgin Coconut Oil',
        product:
          'pure-virgin-coconut-oil-cold-pressed',
      },
      {
        label: 'View Vendha Velichenna',
        product:
          'vendha-velichenna-pure-virgin-coconut-oil-hot-pressed',
      },
      {
        label: 'Back to oil guide',
        target: 'chooseOil',
        secondary: true,
      },
    ],
  },

  oilDifference: {
    eyebrow: 'Understanding the collection',
    message:
      'Pure Coconut Oil is positioned for regular household use. Virgin Coconut Oil is prepared using a cold-pressed method. Vendha Velichenna is prepared from fresh coconut milk using a traditional hot-process method. Each oil has a different preparation style, aroma and character, so the suitable choice depends on your intended use and personal preference.',
    choices: [
      {
        label: 'Help me choose',
        target: 'chooseOil',
      },
      {
        label: 'Show all oils',
        target: 'allOils',
      },
      {
        label: 'Back to collections',
        target: 'explore',
        secondary: true,
      },
    ],
  },

  choose: {
    eyebrow: 'Personal selection guide',
    message:
      'Tell me what you would like help choosing.',
    choices: [
      {
        label: 'A masala for a dish',
        target: 'chooseMasala',
      },
      {
        label: 'Tea or coffee',
        target: 'chooseDrink',
      },
      {
        label: 'Coconut oil',
        target: 'chooseOil',
      },
      {
        label: 'Nuts',
        target: 'chooseNuts',
      },
      {
        label: 'Forest Honey',
        target: 'honey',
      },
      {
        label: 'I am a first-time buyer',
        target: 'firstBuyer',
      },
      {
        label: 'Back to main menu',
        target: 'welcome',
        secondary: true,
      },
    ],
  },

  chooseMasala: {
    eyebrow: 'Masala selection guide',
    message:
      'What are you planning to prepare?',
    choices: [
      {
        label: 'Everyday cooking',
        target: 'masalaEveryday',
      },
      {
        label: 'Chicken curry',
        target: 'masalaChicken',
      },
      {
        label: 'Biriyani',
        target: 'masalaBiriyani',
      },
      {
        label: 'Sambar',
        target: 'masalaSambar',
      },
      {
        label: 'Rasam',
        target: 'masalaRasam',
      },
      {
        label: 'Egg dishes',
        target: 'masalaEgg',
      },
      {
        label: 'Fish curry',
        target: 'masalaFish',
      },
      {
        label: 'Pickles',
        target: 'masalaPickle',
      },
      {
        label: 'Back',
        target: 'choose',
        secondary: true,
      },
    ],
  },

  masalaEveryday: {
    eyebrow: 'Everyday kitchen foundation',
    message:
      'For flexible everyday cooking, start with Turmeric Powder, Chilli Powder, Coriander Powder and Pepper Powder. Garam Masala can be added for dishes that need a warmer aromatic finish.',
    choices: [
      {
        label: 'Turmeric Powder',
        product: 'turmeric-powder',
      },
      {
        label: 'Chilli Powder',
        product: 'chilli-powder',
      },
      {
        label: 'Coriander Powder',
        product: 'coriander-powder',
      },
      {
        label: 'Pepper Powder',
        product: 'pepper-powder',
      },
      {
        label: 'Garam Masala',
        product: 'garam-masala',
      },
      {
        label: 'Choose another dish',
        target: 'chooseMasala',
        secondary: true,
      },
    ],
  },

  masalaChicken: {
    eyebrow: 'Recommended for chicken curry',
    message:
      'Vanya Chicken Masala is the most direct choice. Depending on your recipe, Turmeric Powder, Chilli Powder and Coriander Powder may also be useful.',
    choices: [
      {
        label: 'View Chicken Masala',
        product: 'chicken-masala',
      },
      {
        label: 'Explore related powders',
        target: 'masalaEveryday',
      },
      {
        label: 'Choose another dish',
        target: 'chooseMasala',
        secondary: true,
      },
    ],
  },

  masalaBiriyani: {
    eyebrow: 'Recommended for biriyani',
    message:
      'Begin with Vanya Biriyani Masala. Garam Masala and basic spice powders may be used according to your preferred recipe.',
    choices: [
      {
        label: 'View Biriyani Masala',
        product: 'biriyani-masala',
      },
      {
        label: 'View Garam Masala',
        product: 'garam-masala',
      },
      {
        label: 'Choose another dish',
        target: 'chooseMasala',
        secondary: true,
      },
    ],
  },

  masalaSambar: {
    eyebrow: 'Recommended for sambar',
    message:
      'Vanya Sambar Powder is blended specifically for preparing sambar. Follow your preferred recipe and adjust the quantity gradually to taste.',
    choices: [
      {
        label: 'View Sambar Powder',
        product: 'sambar-powder',
      },
      {
        label: 'Choose another dish',
        target: 'chooseMasala',
        secondary: true,
      },
    ],
  },

  masalaRasam: {
    eyebrow: 'Recommended for rasam',
    message:
      'Vanya Rasam Powder is the direct choice for preparing rasam. Adjust the amount according to the quantity and flavour strength you prefer.',
    choices: [
      {
        label: 'View Rasam Powder',
        product: 'rasam-powder',
      },
      {
        label: 'Choose another dish',
        target: 'chooseMasala',
        secondary: true,
      },
    ],
  },

  masalaEgg: {
    eyebrow: 'Recommended for egg dishes',
    message:
      'Vanya Egg Masala is designed for egg-based preparations. Basic spice powders can be added according to your own recipe.',
    choices: [
      {
        label: 'View Egg Masala',
        product: 'egg-masala',
      },
      {
        label: 'Choose another dish',
        target: 'chooseMasala',
        secondary: true,
      },
    ],
  },

  masalaFish: {
    eyebrow: 'Recommended for fish dishes',
    message:
      'Vanya Fish Masala is the direct blended option. Malabar Tamarind may also be explored for recipes that traditionally use its sour character.',
    choices: [
      {
        label: 'View Fish Masala',
        product: 'fish-masala',
      },
      {
        label: 'View Malabar Tamarind',
        product: 'malabar-tamarind',
      },
      {
        label: 'Choose another dish',
        target: 'chooseMasala',
        secondary: true,
      },
    ],
  },

  masalaPickle: {
    eyebrow: 'Recommended for pickles',
    message:
      'Vanya Pickle Powder is the direct option for homemade pickle preparations. Follow a suitable recipe and maintain clean, dry handling.',
    choices: [
      {
        label: 'View Pickle Powder',
        product: 'pickle-powder',
      },
      {
        label: 'Choose another dish',
        target: 'chooseMasala',
        secondary: true,
      },
    ],
  },

  chooseDrink: {
    eyebrow: 'Find your drink',
    message:
      'Which flavour direction sounds most suitable to you?',
    choices: [
      {
        label: 'Classic everyday tea',
        product: 'wayanad-tea',
      },
      {
        label: 'Classic coffee',
        product: 'wayanad-coffee',
      },
      {
        label: 'Warm ginger character',
        target: 'gingerDrinks',
      },
      {
        label: 'Aromatic cardamom tea',
        product: 'cardamom-tea',
      },
      {
        label: 'Spiced tea or coffee',
        target: 'spicedDrinks',
      },
      {
        label: 'Show all beverages',
        target: 'beverages',
      },
      {
        label: 'Back',
        target: 'choose',
        secondary: true,
      },
    ],
  },

  gingerDrinks: {
    eyebrow: 'Ginger choices',
    message:
      'Choose Ginger Tea for a tea-based option or Ginger Coffee for a coffee-based option.',
    choices: [
      {
        label: 'View Ginger Tea',
        product: 'ginger-tea',
      },
      {
        label: 'View Ginger Coffee',
        product: 'ginger-coffee',
      },
      {
        label: 'Back to drink guide',
        target: 'chooseDrink',
        secondary: true,
      },
    ],
  },

  spicedDrinks: {
    eyebrow: 'Spiced drink choices',
    message:
      'Choose Masala Tea for a tea-based blend or Masala Coffee for a coffee-based blend.',
    choices: [
      {
        label: 'View Masala Tea',
        product: 'masala-tea',
      },
      {
        label: 'View Masala Coffee',
        product: 'masala-coffee',
      },
      {
        label: 'Back to drink guide',
        target: 'chooseDrink',
        secondary: true,
      },
    ],
  },

  firstBuyer: {
    eyebrow: 'A simple place to begin',
    message:
      'Welcome to Vanya. Choose the type of starting selection you want, and I will keep the recommendation simple.',
    choices: [
      {
        label: 'Everyday cooking basics',
        target: 'masalaEveryday',
      },
      {
        label: 'A tea or coffee to begin with',
        target: 'chooseDrink',
      },
      {
        label: 'A natural pantry choice',
        target: 'firstPantry',
      },
      {
        label: 'Help me choose coconut oil',
        target: 'chooseOil',
      },
      {
        label: 'Let me explore everything',
        target: 'explore',
      },
      {
        label: 'Back to main menu',
        target: 'welcome',
        secondary: true,
      },
    ],
  },

  firstPantry: {
    eyebrow: 'Pantry starting choices',
    message:
      'You can begin with Forest Honey, Cashew or Black Pepper Cashews depending on whether you prefer a natural sweetener or a ready-to-enjoy nut option.',
    choices: [
      {
        label: 'Explore Forest Honey',
        target: 'honey',
      },
      {
        label: 'View Cashew',
        product: 'cashew',
      },
      {
        label: 'View Black Pepper Cashews',
        product: 'black-pepper-cashews',
      },
      {
        label: 'Back to first-time guide',
        target: 'firstBuyer',
        secondary: true,
      },
    ],
  },

  orders: {
    eyebrow: 'Orders and delivery',
    message:
      'What would you like help with?',
    choices: [
      {
        label: 'How do I place an order?',
        target: 'placeOrder',
      },
      {
        label: 'How do I get the current price?',
        target: 'currentPrice',
      },
      {
        label: 'India delivery',
        target: 'indiaDelivery',
      },
      {
        label: 'International delivery',
        target: 'internationalDelivery',
      },
      {
        label: 'Courier charges',
        target: 'courierCharges',
      },
      {
        label: 'Back to main menu',
        target: 'welcome',
        secondary: true,
      },
    ],
  },

  placeOrder: {
    eyebrow: 'Direct ordering',
    message:
      'Choose the products you are interested in and contact the Vanya team through WhatsApp. Our team will confirm availability, current price, delivery details and payment instructions before the order is finalised.',
    choices: [
      {
        label: 'Explore products first',
        target: 'explore',
      },
      {
        label: 'Open WhatsApp',
        action: 'whatsapp',
      },
      {
        label: 'Back to order help',
        target: 'orders',
        secondary: true,
      },
    ],
  },

  currentPrice: {
    eyebrow: 'Current pricing',
    message:
      'Prices may change between batches and sourcing periods. The Vanya team confirms the current price and availability directly before you place an order.',
    choices: [
      {
        label: 'Open WhatsApp',
        action: 'whatsapp',
      },
      {
        label: 'Explore products',
        target: 'explore',
      },
      {
        label: 'Back to order help',
        target: 'orders',
        secondary: true,
      },
    ],
  },

  indiaDelivery: {
    eyebrow: 'Delivery within India',
    message:
      'India deliveries normally take approximately 3 to 7 business days after dispatch. Actual timing can vary with destination, courier operations and local conditions.',
    choices: [
      {
        label: 'Who pays courier charges?',
        target: 'courierCharges',
      },
      {
        label: 'How do I order?',
        target: 'placeOrder',
      },
      {
        label: 'Back to order help',
        target: 'orders',
        secondary: true,
      },
    ],
  },

  internationalDelivery: {
    eyebrow: 'International delivery',
    message:
      'International deliveries normally take approximately 7 to 21 business days after dispatch. Timing can vary by destination, customs processing and courier operations.',
    choices: [
      {
        label: 'Who pays courier charges?',
        target: 'courierCharges',
      },
      {
        label: 'Bulk or export enquiry',
        target: 'bulkIntroduction',
      },
      {
        label: 'Speak with the team',
        action: 'whatsapp',
      },
      {
        label: 'Back to order help',
        target: 'orders',
        secondary: true,
      },
    ],
  },

  courierCharges: {
    eyebrow: 'Courier charges',
    message:
      'Applicable courier charges are paid by the customer. The amount depends on parcel weight, destination and the available courier service, so the team confirms it before dispatch.',
    choices: [
      {
        label: 'How do I order?',
        target: 'placeOrder',
      },
      {
        label: 'Speak with the team',
        action: 'whatsapp',
      },
      {
        label: 'Back to order help',
        target: 'orders',
        secondary: true,
      },
    ],
  },

  productCare: {
    eyebrow: 'Use and storage guidance',
    message:
      'Which type of product would you like guidance for?',
    choices: [
      {
        label: 'Masalas and spice powders',
        target: 'storePowders',
      },
      {
        label: 'Whole spices',
        target: 'storeWholeSpices',
      },
      {
        label: 'Tea and coffee',
        target: 'storeBeverages',
      },
      {
        label: 'Nuts',
        target: 'storeNuts',
      },
      {
        label: 'Forest Honey',
        target: 'honeyStorage',
      },
      {
        label: 'Coconut oils',
        target: 'storeOils',
      },
      {
        label: 'Check product ingredients',
        target: 'ingredients',
      },
      {
        label: 'Back to main menu',
        target: 'welcome',
        secondary: true,
      },
    ],
  },

  storePowders: {
    eyebrow: 'Masala and powder storage',
    message:
      'Keep the pack tightly closed in a cool, dry place away from direct sunlight, heat and moisture. Always use a clean, dry spoon and follow the storage instructions printed on the pack.',
    choices: [
      {
        label: 'Explore masalas',
        target: 'masalas',
      },
      {
        label: 'Choose another product type',
        target: 'productCare',
        secondary: true,
      },
    ],
  },

  storeWholeSpices: {
    eyebrow: 'Whole-spice storage',
    message:
      'Keep whole spices tightly closed in a cool, dry place away from sunlight, heat and moisture. Clean, dry handling helps protect their aroma and condition.',
    choices: [
      {
        label: 'Explore whole spices',
        target: 'spices',
      },
      {
        label: 'Choose another product type',
        target: 'productCare',
        secondary: true,
      },
    ],
  },

  storeBeverages: {
    eyebrow: 'Tea and coffee storage',
    message:
      'Store tightly closed away from heat, sunlight, moisture and strong surrounding odours. Use clean, dry utensils and follow the instructions printed on the pack.',
    choices: [
      {
        label: 'Explore tea and coffee',
        target: 'beverages',
      },
      {
        label: 'Choose another product type',
        target: 'productCare',
        secondary: true,
      },
    ],
  },

  storeNuts: {
    eyebrow: 'Nut storage',
    message:
      'Keep nuts tightly closed in a cool, dry place away from heat, moisture and direct sunlight. Follow the pack guidance and check allergen information before consumption.',
    choices: [
      {
        label: 'Explore nuts',
        target: 'nuts',
      },
      {
        label: 'Choose another product type',
        target: 'productCare',
        secondary: true,
      },
    ],
  },

  storeOils: {
    eyebrow: 'Coconut oil storage',
    message:
      'Keep the container closed, clean and dry, away from direct sunlight and excessive heat. Natural changes in appearance can occur with temperature. Follow the product label for complete guidance.',
    choices: [
      {
        label: 'Explore coconut oils',
        target: 'oils',
      },
      {
        label: 'Choose another product type',
        target: 'productCare',
        secondary: true,
      },
    ],
  },

  ingredients: {
    eyebrow: 'Product ingredients',
    message:
      'Choose a collection and then select the product. Its product page contains the relevant ingredient and product-information section.',
    choices: [
      {
        label: 'Masalas',
        target: 'masalas',
      },
      {
        label: 'Whole spices',
        target: 'spices',
      },
      {
        label: 'Tea and coffee',
        target: 'beverages',
      },
      {
        label: 'Nuts and Forest Honey',
        target: 'nutsAndHoney',
      },
      {
        label: 'Coconut oils',
        target: 'allOils',
      },
      {
        label: 'Back to product guidance',
        target: 'productCare',
        secondary: true,
      },
    ],
  },

  credentials: {
    eyebrow: 'Trust and compliance',
    message:
      'Vanya’s displayed credentials cover food-business licensing, food-safety and quality-management systems, business registrations, export readiness and brand protection. Which area would you like to understand?',
    choices: [
      {
        label: 'Food safety credentials',
        target: 'foodSafetyCredentials',
      },
      {
        label: 'Quality management',
        target: 'qualityCredentials',
      },
      {
        label: 'Business registrations',
        target: 'businessRegistrations',
      },
      {
        label: 'Import and export registration',
        target: 'exportRegistration',
      },
      {
        label: 'Trademark status',
        target: 'trademarkStatus',
      },
      {
        label: 'Why do these credentials matter?',
        target: 'credentialImportance',
      },
      {
        label: 'Back to main menu',
        target: 'welcome',
        secondary: true,
      },
    ],
  },

  foodSafetyCredentials: {
    eyebrow: 'Food safety credentials',
    message:
      'Vanya displays FSSAI licensing together with ISO 22000:2018, HACCP and WHO-GMP certification information. Choose one to understand what it represents.',
    choices: [
      {
        label: 'FSSAI licence',
        target: 'fssai',
      },
      {
        label: 'ISO 22000:2018',
        target: 'iso22000',
      },
      {
        label: 'HACCP',
        target: 'haccp',
      },
      {
        label: 'WHO-GMP',
        target: 'whoGmp',
      },
      {
        label: 'Back to credentials',
        target: 'credentials',
        secondary: true,
      },
    ],
  },

  fssai: {
    eyebrow: 'FSSAI licensed food business',
    message:
      'FSSAI is India’s statutory food-safety authority. Vanya’s FSSAI licence identifies the business within the applicable food regulatory system and represents responsibility for meeting relevant licensing, hygiene, labelling and food-safety requirements. Licence number: 21325247000571.',
    choices: [
      {
        label: 'Explore other food-safety credentials',
        target: 'foodSafetyCredentials',
      },
      {
        label: 'Why do credentials matter?',
        target: 'credentialImportance',
      },
      {
        label: 'Back to main menu',
        target: 'welcome',
        secondary: true,
      },
    ],
  },

  iso22000: {
    eyebrow: 'ISO 22000:2018',
    message:
      'ISO 22000:2018 is a food-safety management-system standard. It represents a structured approach to identifying, controlling, monitoring and improving food-safety processes across operations. It supports consistency and documented responsibility, but it is not a guarantee about every individual product on its own.',
    choices: [
      {
        label: 'What is HACCP?',
        target: 'haccp',
      },
      {
        label: 'What is IAF recognition?',
        target: 'iafRecognition',
      },
      {
        label: 'Back to food safety',
        target: 'foodSafetyCredentials',
        secondary: true,
      },
    ],
  },

  haccp: {
    eyebrow: 'HACCP food-safety system',
    message:
      'HACCP stands for Hazard Analysis and Critical Control Points. It is a preventive system used to identify potential food-safety hazards, decide where controls are important, monitor those controls and take corrective action when necessary.',
    choices: [
      {
        label: 'What is ISO 22000?',
        target: 'iso22000',
      },
      {
        label: 'What is WHO-GMP?',
        target: 'whoGmp',
      },
      {
        label: 'Back to food safety',
        target: 'foodSafetyCredentials',
        secondary: true,
      },
    ],
  },

  whoGmp: {
    eyebrow: 'WHO-GMP',
    message:
      'The WHO-GMP credential displayed by Vanya relates to Good Manufacturing Practice principles. It represents attention to hygienic conditions, controlled processes, documentation and consistent handling. The applicable scope should always be understood from the issued certificate.',
    choices: [
      {
        label: 'What is HACCP?',
        target: 'haccp',
      },
      {
        label: 'Why does this matter?',
        target: 'credentialImportance',
      },
      {
        label: 'Back to food safety',
        target: 'foodSafetyCredentials',
        secondary: true,
      },
    ],
  },

  qualityCredentials: {
    eyebrow: 'Quality management',
    message:
      'Vanya displays ISO 9001:2015 quality-management certification and IAF accreditation recognition associated with applicable certification. Choose what you would like to understand.',
    choices: [
      {
        label: 'ISO 9001:2015',
        target: 'iso9001',
      },
      {
        label: 'IAF accreditation recognition',
        target: 'iafRecognition',
      },
      {
        label: 'Back to credentials',
        target: 'credentials',
        secondary: true,
      },
    ],
  },

  iso9001: {
    eyebrow: 'ISO 9001:2015',
    message:
      'ISO 9001:2015 is a quality-management-system standard. It represents organised processes, customer focus, defined responsibilities, performance review and continual improvement. It supports consistent management practices rather than acting as a product-quality guarantee by itself.',
    choices: [
      {
        label: 'What is IAF recognition?',
        target: 'iafRecognition',
      },
      {
        label: 'Why does this matter?',
        target: 'credentialImportance',
      },
      {
        label: 'Back to quality management',
        target: 'qualityCredentials',
        secondary: true,
      },
    ],
  },

  iafRecognition: {
    eyebrow: 'IAF accreditation recognition',
    message:
      'IAF is the International Accreditation Forum. IAF recognition is not a separate product certificate. It indicates that an applicable management-system certificate was issued within an internationally recognised accreditation framework, subject to the certificate’s scope and issuing body.',
    choices: [
      {
        label: 'ISO 9001:2015',
        target: 'iso9001',
      },
      {
        label: 'ISO 22000:2018',
        target: 'iso22000',
      },
      {
        label: 'Back to quality management',
        target: 'qualityCredentials',
        secondary: true,
      },
    ],
  },

  businessRegistrations: {
    eyebrow: 'Business registrations',
    message:
      'Vanya is GST registered in Kerala and Karnataka and is recognised under Udyam MSME. Choose a registration to understand its purpose.',
    choices: [
      {
        label: 'GST registrations',
        target: 'gstRegistration',
      },
      {
        label: 'Udyam MSME',
        target: 'udyamRegistration',
      },
      {
        label: 'Import Export Code',
        target: 'exportRegistration',
      },
      {
        label: 'Trademark application',
        target: 'trademarkStatus',
      },
      {
        label: 'Back to credentials',
        target: 'credentials',
        secondary: true,
      },
    ],
  },

  gstRegistration: {
    eyebrow: 'GST registered',
    message:
      'GST registration supports compliant invoicing and taxation for business transactions. Vanya is registered in Kerala under 32DZEPK4981E1ZE and Karnataka under 29DZEPK4981E1Z1.',
    choices: [
      {
        label: 'What is Udyam MSME?',
        target: 'udyamRegistration',
      },
      {
        label: 'Back to business registrations',
        target: 'businessRegistrations',
        secondary: true,
      },
    ],
  },

  udyamRegistration: {
    eyebrow: 'Udyam MSME recognition',
    message:
      'Udyam is the Government of India registration framework for micro, small and medium enterprises. It identifies Vanya within the MSME system. Registration number: UDYAM-KL-14-0022806.',
    choices: [
      {
        label: 'What is GST registration?',
        target: 'gstRegistration',
      },
      {
        label: 'What is the Import Export Code?',
        target: 'exportRegistration',
      },
      {
        label: 'Back to business registrations',
        target: 'businessRegistrations',
        secondary: true,
      },
    ],
  },

  exportRegistration: {
    eyebrow: 'Import Export Code',
    message:
      'The Import Export Code is issued through DGFT under India’s Ministry of Commerce and Industry. It identifies the business for applicable import and export activities. Vanya’s IEC is DZEPK4981E. Individual shipments may still require destination-specific documents and compliance.',
    choices: [
      {
        label: 'I have a bulk or export enquiry',
        target: 'bulkIntroduction',
      },
      {
        label: 'Explore business registrations',
        target: 'businessRegistrations',
      },
      {
        label: 'Back to credentials',
        target: 'credentials',
        secondary: true,
      },
    ],
  },

  trademarkStatus: {
    eyebrow: 'Trademark application',
    message:
      'Vanya’s trademark application is currently in process. This represents an active effort to protect the brand identity. It should not be described as a registered trademark until registration is formally granted.',
    choices: [
      {
        label: 'Explore business registrations',
        target: 'businessRegistrations',
      },
      {
        label: 'Why do credentials matter?',
        target: 'credentialImportance',
      },
      {
        label: 'Back to credentials',
        target: 'credentials',
        secondary: true,
      },
    ],
  },

  credentialImportance: {
    eyebrow: 'Why credentials matter',
    message:
      'Together, these credentials show that Vanya has invested in legal registration, food-safety controls, documented management systems, business accountability and export readiness. Each credential has a defined scope, so it represents a specific system or registration rather than an unlimited endorsement of every claim.',
    choices: [
      {
        label: 'Food safety credentials',
        target: 'foodSafetyCredentials',
      },
      {
        label: 'Quality management',
        target: 'qualityCredentials',
      },
      {
        label: 'Business registrations',
        target: 'businessRegistrations',
      },
      {
        label: 'Import Export Code',
        target: 'exportRegistration',
      },
      {
        label: 'Back to main menu',
        target: 'welcome',
        secondary: true,
      },
    ],
  },

  stallIntroduction: {
    eyebrow: 'Vanya community experience',
    message:
      'A Vanya community stall brings our products and team directly to an apartment or residential community. Residents can discover the range, understand products, ask questions and continue future orders directly with Vanya.',
    choices: [
      {
        label: 'How does a stall work?',
        target: 'stallJourney',
      },
      {
        label: 'Is my community suitable?',
        target: 'stallSuitability',
      },
      {
        label: 'What information does Vanya need?',
        target: 'stallRequirements',
      },
      {
        label: 'I want to suggest Vanya to my apartment',
        target: 'stallRole',
      },
      {
        label: 'What happens after I request?',
        target: 'stallAfterRequest',
      },
      {
        label: 'Back to main menu',
        target: 'welcome',
        secondary: true,
      },
    ],
  },

  stallJourney: {
    eyebrow: 'How the experience works',
    message:
      'First, Vanya discusses the community, expected families, preferred date and available space. After coordination with the authorised representative, the team plans the display and visit. During the stall, residents can explore products and speak directly with the team. Future support and reorders can continue through Vanya’s direct channels.',
    choices: [
      {
        label: 'Is my community suitable?',
        target: 'stallSuitability',
      },
      {
        label: 'What does Vanya need from us?',
        target: 'stallRequirements',
      },
      {
        label: 'I am ready to plan a stall',
        target: 'stallRole',
      },
      {
        label: 'Back to stall guide',
        target: 'stallIntroduction',
        secondary: true,
      },
    ],
  },

  stallSuitability: {
    eyebrow: 'Community suitability',
    message:
      'Apartment communities, gated residential communities and suitable resident events can enquire. Final suitability depends on management approval, available space, expected participation, location, date and operational feasibility.',
    choices: [
      {
        label: 'I represent the community',
        target: 'stallRepresentative',
      },
      {
        label: 'I am a resident',
        target: 'stallResident',
      },
      {
        label: 'What information is required?',
        target: 'stallRequirements',
      },
      {
        label: 'Back to stall guide',
        target: 'stallIntroduction',
        secondary: true,
      },
    ],
  },

  stallRequirements: {
    eyebrow: 'Planning information',
    message:
      'To begin the discussion, Vanya needs the apartment or community name, location, approximate number of families, preferred date, contact person and contact number. The team will then discuss availability and practical arrangements.',
    choices: [
      {
        label: 'Why is this information needed?',
        target: 'stallWhyDetails',
      },
      {
        label: 'What happens next?',
        target: 'stallAfterRequest',
      },
      {
        label: 'I am ready to plan a stall',
        target: 'stallRole',
      },
      {
        label: 'Back to stall guide',
        target: 'stallIntroduction',
        secondary: true,
      },
    ],
  },

  stallWhyDetails: {
    eyebrow: 'Thoughtful preparation',
    message:
      'Community size and location help the team consider stock planning and logistics. The preferred date helps check availability. An authorised contact helps coordinate approval, access, stall space and resident communication clearly.',
    choices: [
      {
        label: 'What happens after the request?',
        target: 'stallAfterRequest',
      },
      {
        label: 'I am ready to continue',
        target: 'stallRole',
      },
      {
        label: 'Back to stall guide',
        target: 'stallIntroduction',
        secondary: true,
      },
    ],
  },

  stallRole: {
    eyebrow: 'Your connection to the community',
    message:
      'Which option best describes you?',
    choices: [
      {
        label: 'I represent or manage the community',
        target: 'stallRepresentative',
      },
      {
        label: 'I am a resident suggesting Vanya',
        target: 'stallResident',
      },
      {
        label: 'I am exploring for a community event',
        target: 'stallEvent',
      },
      {
        label: 'I only need more information',
        target: 'stallIntroduction',
        secondary: true,
      },
    ],
  },

  stallRepresentative: {
    eyebrow: 'Community representative',
    message:
      'You can share the community details through Vanya’s stall request form. Submitting the request does not automatically confirm a booking. The team will contact you to discuss approval, availability and arrangements.',
    choices: [
      {
        label: 'Open the stall request form',
        section: 'community-stall',
      },
      {
        label: 'What happens after submission?',
        target: 'stallAfterRequest',
      },
      {
        label: 'Speak with the Vanya team',
        action: 'whatsapp',
      },
      {
        label: 'Back to stall guide',
        target: 'stallIntroduction',
        secondary: true,
      },
    ],
  },

  stallResident: {
    eyebrow: 'Resident recommendation',
    message:
      'A helpful first step is to speak with your apartment association or authorised manager. If they are interested, you or the representative can share the community details with Vanya so the team can discuss the possibility properly.',
    choices: [
      {
        label: 'What details are needed?',
        target: 'stallRequirements',
      },
      {
        label: 'Open the request form',
        section: 'community-stall',
      },
      {
        label: 'Speak with the Vanya team',
        action: 'whatsapp',
      },
      {
        label: 'Back to stall guide',
        target: 'stallIntroduction',
        secondary: true,
      },
    ],
  },

  stallEvent: {
    eyebrow: 'Community event enquiry',
    message:
      'Vanya can review suitable residential community events based on location, expected participation, available space, date and practical feasibility. Share the event details so the team can understand the opportunity.',
    choices: [
      {
        label: 'What details are needed?',
        target: 'stallRequirements',
      },
      {
        label: 'Open the request form',
        section: 'community-stall',
      },
      {
        label: 'Speak with the Vanya team',
        action: 'whatsapp',
      },
      {
        label: 'Back to stall guide',
        target: 'stallIntroduction',
        secondary: true,
      },
    ],
  },

  stallAfterRequest: {
    eyebrow: 'After your request',
    message:
      'The Vanya team reviews the submitted information, checks availability and contacts the representative. The team may discuss date, timing, location, expected participation, stall space and community requirements. A stall is confirmed only after both sides agree on the arrangements.',
    choices: [
      {
        label: 'I represent the community',
        target: 'stallRepresentative',
      },
      {
        label: 'I am a resident',
        target: 'stallResident',
      },
      {
        label: 'Open the request form',
        section: 'community-stall',
      },
      {
        label: 'Back to stall guide',
        target: 'stallIntroduction',
        secondary: true,
      },
    ],
  },

  bulkIntroduction: {
    eyebrow: 'Business enquiries',
    message:
      'Vanya welcomes suitable enquiries for bulk supply, distribution, packaging discussions and international trade. What would you like to explore?',
    choices: [
      {
        label: 'Bulk product supply',
        target: 'bulkSupply',
      },
      {
        label: 'Retail or distribution enquiry',
        target: 'distribution',
      },
      {
        label: 'International export enquiry',
        target: 'exportEnquiry',
      },
      {
        label: 'Packaging discussion',
        target: 'packagingDiscussion',
      },
      {
        label: 'What information should I prepare?',
        target: 'bulkRequirements',
      },
      {
        label: 'Back to main menu',
        target: 'welcome',
        secondary: true,
      },
    ],
  },

  bulkSupply: {
    eyebrow: 'Bulk product supply',
    message:
      'For a useful discussion, share the product, expected quantity, destination, required timeline and whether you need standard Vanya packaging or a separate packaging discussion. Availability and commercial terms are confirmed after review.',
    choices: [
      {
        label: 'What information should I prepare?',
        target: 'bulkRequirements',
      },
      {
        label: 'Packaging options',
        target: 'packagingDiscussion',
      },
      {
        label: 'Email the business team',
        action: 'email',
      },
      {
        label: 'Speak with the team',
        action: 'whatsapp',
      },
      {
        label: 'Back to business enquiries',
        target: 'bulkIntroduction',
        secondary: true,
      },
    ],
  },

  distribution: {
    eyebrow: 'Retail and distribution',
    message:
      'Vanya reviews retail and distribution opportunities individually. Please share your business name, market, location, products of interest, expected volume and proposed sales model so the team can assess alignment.',
    choices: [
      {
        label: 'What information should I prepare?',
        target: 'bulkRequirements',
      },
      {
        label: 'Email the business team',
        action: 'email',
      },
      {
        label: 'Speak with the team',
        action: 'whatsapp',
      },
      {
        label: 'Back to business enquiries',
        target: 'bulkIntroduction',
        secondary: true,
      },
    ],
  },

  exportEnquiry: {
    eyebrow: 'International trade',
    message:
      'For an export discussion, share the destination country, products, approximate quantity, packaging requirement, expected timeline and any buyer-specific documentation needs. Feasibility depends on product, destination and applicable compliance.',
    choices: [
      {
        label: 'View Import Export Code information',
        target: 'exportRegistration',
      },
      {
        label: 'What information should I prepare?',
        target: 'bulkRequirements',
      },
      {
        label: 'Email the business team',
        action: 'email',
      },
      {
        label: 'Speak with the team',
        action: 'whatsapp',
      },
      {
        label: 'Back to business enquiries',
        target: 'bulkIntroduction',
        secondary: true,
      },
    ],
  },

  packagingDiscussion: {
    eyebrow: 'Packaging discussion',
    message:
      'Packaging possibilities depend on the product, quantity, destination, branding requirement, material availability and applicable labelling rules. Share your requirement so the team can review what is practical.',
    choices: [
      {
        label: 'What information should I prepare?',
        target: 'bulkRequirements',
      },
      {
        label: 'Email the business team',
        action: 'email',
      },
      {
        label: 'Speak with the team',
        action: 'whatsapp',
      },
      {
        label: 'Back to business enquiries',
        target: 'bulkIntroduction',
        secondary: true,
      },
    ],
  },

  bulkRequirements: {
    eyebrow: 'Prepare your enquiry',
    message:
      'Please prepare your name, company, country or city, products of interest, approximate quantity, packaging expectation, target timeline and preferred contact details. Clear information helps the team respond meaningfully.',
    choices: [
      {
        label: 'Email the business team',
        action: 'email',
      },
      {
        label: 'Speak with the team',
        action: 'whatsapp',
      },
      {
        label: 'Explore products',
        target: 'explore',
      },
      {
        label: 'Back to business enquiries',
        target: 'bulkIntroduction',
        secondary: true,
      },
    ],
  },
}