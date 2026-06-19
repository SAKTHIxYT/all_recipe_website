// ============================================
// AllRecipe — Recipe Data (40+ Recipes)
// ============================================

export const recipes = [
    // ── ITALY ──
    {
        title: 'Classic Margherita Pizza',
        slug: 'classic-margherita-pizza',
        country: 'Italy',
        cuisine: 'Italian',
        mealType: 'Dinner',
        difficulty: 'Medium',
        prepTime: 30,
        cookTime: 15,
        servings: 4,
        dietary: ['Vegetarian'],
        image: 'photo-1574071318508-1cdbab80d002',
        description: 'A timeless Neapolitan classic with San Marzano tomatoes, fresh mozzarella di bufala, and fragrant basil on a perfectly charred crust.',
        ingredients: [
            { amount: '500g', item: 'Tipo 00 flour' },
            { amount: '325ml', item: 'Warm water' },
            { amount: '7g', item: 'Active dry yeast' },
            { amount: '10g', item: 'Fine sea salt' },
            { amount: '2 tbsp', item: 'Extra virgin olive oil' },
            { amount: '400g', item: 'San Marzano tomatoes (1 can)' },
            { amount: '250g', item: 'Fresh mozzarella di bufala' },
            { amount: '1 handful', item: 'Fresh basil leaves' },
            { amount: '1 clove', item: 'Garlic, minced' }
        ],
        steps: [
            'Combine flour, yeast, salt, and warm water in a large bowl. Knead for 10 minutes until the dough is smooth, elastic, and springs back when pressed.',
            'Cover the dough with a damp cloth and let it rise in a warm place for 1-2 hours until it has doubled in size.',
            'Crush the San Marzano tomatoes by hand into a bowl. Mix with minced garlic, a generous drizzle of olive oil, and a pinch of salt.',
            'Preheat your oven to the highest setting (250°C/480°F) with a pizza stone or inverted baking sheet inside for at least 30 minutes.',
            'Divide the dough into 4 equal balls. On a well-floured surface, stretch each ball into a thin round using your fingertips, working from center to edge.',
            'Spread a thin layer of tomato sauce, tear the mozzarella over the top, and finish with a drizzle of extra virgin olive oil.',
            'Transfer to the preheated stone and bake for 8-12 minutes until the crust is beautifully charred and the cheese is bubbling.',
            'Remove from oven, top with fresh basil leaves and an extra drizzle of olive oil. Serve immediately while hot.'
        ],
        nutrition: { calories: 285, protein: '12g', carbs: '38g', fat: '10g', fiber: '2g' },
        chefTips: [
            'Let the dough cold-ferment in the fridge overnight for deeper, more complex flavor.',
            'Don\'t overload with toppings — simplicity is the hallmark of a true Margherita.',
            'If you don\'t have a pizza stone, a preheated cast-iron skillet works great.'
        ],
        tags: ['pizza', 'italian', 'vegetarian', 'classic']
    },
    {
        title: 'Spaghetti Carbonara',
        slug: 'spaghetti-carbonara',
        country: 'Italy',
        cuisine: 'Italian',
        mealType: 'Dinner',
        difficulty: 'Medium',
        prepTime: 10,
        cookTime: 20,
        servings: 4,
        dietary: [],
        image: 'photo-1612874742237-6526221588e3',
        description: 'The authentic Roman carbonara — silky egg and Pecorino Romano sauce clings to perfectly al dente spaghetti with crispy guanciale.',
        ingredients: [
            { amount: '400g', item: 'Spaghetti' },
            { amount: '200g', item: 'Guanciale (or pancetta)' },
            { amount: '4 large', item: 'Egg yolks' },
            { amount: '2 whole', item: 'Eggs' },
            { amount: '100g', item: 'Pecorino Romano, finely grated' },
            { amount: 'To taste', item: 'Freshly cracked black pepper' }
        ],
        steps: [
            'Bring a large pot of well-salted water to a rolling boil.',
            'Cut guanciale into small strips or cubes. Cook in a cold pan over medium heat until the fat renders and the meat is golden and crispy, about 8 minutes.',
            'In a bowl, whisk together egg yolks, whole eggs, and most of the Pecorino Romano. Add generous black pepper.',
            'Cook spaghetti until al dente (1 minute less than package directions). Reserve 1 cup of pasta water before draining.',
            'Remove guanciale pan from heat. Add drained spaghetti to the pan and toss well to coat in the rendered fat.',
            'Working quickly off the heat, pour the egg mixture over the pasta and toss vigorously. The residual heat will cook the eggs into a creamy sauce.',
            'Add splashes of pasta water as needed to achieve a silky, coating consistency. The sauce should be glossy, not scrambled.',
            'Serve immediately topped with remaining Pecorino and a generous grinding of black pepper.'
        ],
        nutrition: { calories: 520, protein: '22g', carbs: '48g', fat: '26g', fiber: '2g' },
        chefTips: [
            'Never add cream — authentic carbonara gets its creaminess from eggs and cheese alone.',
            'The key is tossing off the heat to prevent scrambling the eggs.',
            'Use Pecorino Romano, not Parmesan, for true Roman flavor.'
        ],
        tags: ['pasta', 'italian', 'classic', 'quick']
    },
    {
        title: 'Risotto ai Funghi Porcini',
        slug: 'risotto-funghi-porcini',
        country: 'Italy',
        cuisine: 'Italian',
        mealType: 'Dinner',
        difficulty: 'Medium',
        prepTime: 15,
        cookTime: 35,
        servings: 4,
        dietary: ['Vegetarian'],
        image: 'photo-1476124369491-e7addf5db371',
        description: 'Luxuriously creamy risotto infused with the earthy, intoxicating aroma of dried porcini mushrooms, finished with butter and Parmigiano-Reggiano.',
        ingredients: [
            { amount: '30g', item: 'Dried porcini mushrooms' },
            { amount: '320g', item: 'Arborio or Carnaroli rice' },
            { amount: '1 liter', item: 'Hot vegetable stock' },
            { amount: '1 medium', item: 'Onion, finely diced' },
            { amount: '2 cloves', item: 'Garlic, minced' },
            { amount: '120ml', item: 'Dry white wine' },
            { amount: '60g', item: 'Parmigiano-Reggiano, grated' },
            { amount: '30g', item: 'Cold butter' },
            { amount: '2 tbsp', item: 'Extra virgin olive oil' },
            { amount: '2 tbsp', item: 'Fresh parsley, chopped' }
        ],
        steps: [
            'Soak dried porcini in 250ml hot water for 20 minutes. Strain through a fine sieve, reserving the soaking liquid. Roughly chop the rehydrated mushrooms.',
            'Heat olive oil in a wide, heavy-bottomed pan. Sauté onion until translucent, about 5 minutes. Add garlic and cook for 1 minute.',
            'Add the rice and toast for 2 minutes, stirring constantly, until the edges become translucent.',
            'Pour in the white wine and stir until fully absorbed.',
            'Add the chopped porcini and begin adding hot stock one ladle at a time, stirring frequently. Wait until each addition is absorbed before adding the next.',
            'After about 15 minutes, add the reserved porcini soaking liquid. Continue adding stock and stirring for another 5-8 minutes.',
            'When the rice is al dente and the risotto is creamy, remove from heat. Stir in cold butter and Parmigiano-Reggiano vigorously — this is the mantecatura.',
            'Let rest for 2 minutes. The risotto should flow like lava when plated. Garnish with parsley and extra Parmigiano.'
        ],
        nutrition: { calories: 420, protein: '14g', carbs: '52g', fat: '16g', fiber: '3g' },
        chefTips: [
            'Never rinse the rice — the starch is essential for creaminess.',
            'The mantecatura (final butter and cheese addition) is what makes risotto luxuriously silky.',
            'Use Carnaroli rice for the best texture — it\'s more forgiving than Arborio.'
        ],
        tags: ['risotto', 'italian', 'vegetarian', 'mushroom']
    },
    {
        title: 'Tiramisu',
        slug: 'tiramisu',
        country: 'Italy',
        cuisine: 'Italian',
        mealType: 'Desserts',
        difficulty: 'Easy',
        prepTime: 30,
        cookTime: 0,
        servings: 8,
        dietary: ['Vegetarian'],
        image: 'photo-1571877227200-a0d98ea607e9',
        description: 'The iconic Italian dessert — layers of espresso-soaked ladyfingers and cloud-like mascarpone cream, dusted with bittersweet cocoa.',
        ingredients: [
            { amount: '6', item: 'Egg yolks' },
            { amount: '150g', item: 'Granulated sugar' },
            { amount: '500g', item: 'Mascarpone cheese' },
            { amount: '300ml', item: 'Heavy cream' },
            { amount: '300ml', item: 'Strong espresso, cooled' },
            { amount: '3 tbsp', item: 'Marsala wine or coffee liqueur' },
            { amount: '300g', item: 'Savoiardi (ladyfinger biscuits)' },
            { amount: '3 tbsp', item: 'Unsweetened cocoa powder' }
        ],
        steps: [
            'Whisk egg yolks and sugar until thick, pale, and ribbony — about 5 minutes with an electric mixer.',
            'Gently fold in the mascarpone cheese until smooth and combined.',
            'In a separate bowl, whip the heavy cream to stiff peaks. Fold into the mascarpone mixture in two additions.',
            'Mix the cooled espresso with Marsala wine in a shallow dish.',
            'Quickly dip each ladyfinger into the espresso mixture — don\'t soak, just a quick 1-second dip on each side.',
            'Arrange a layer of dipped ladyfingers in the bottom of your serving dish. Spread half the mascarpone cream evenly over the top.',
            'Repeat with a second layer of dipped ladyfingers and remaining cream. Smooth the top.',
            'Cover and refrigerate for at least 6 hours, ideally overnight. Dust generously with cocoa powder just before serving.'
        ],
        nutrition: { calories: 380, protein: '8g', carbs: '32g', fat: '24g', fiber: '1g' },
        chefTips: [
            'The quick dip is crucial — over-soaked ladyfingers make soggy tiramisu.',
            'Overnight refrigeration transforms the texture and allows flavors to meld beautifully.',
            'Use the best quality espresso and mascarpone you can find.'
        ],
        tags: ['dessert', 'italian', 'no-bake', 'classic']
    },

    // ── JAPAN ──
    {
        title: 'Chicken Katsu Curry',
        slug: 'chicken-katsu-curry',
        country: 'Japan',
        cuisine: 'Japanese',
        mealType: 'Dinner',
        difficulty: 'Medium',
        prepTime: 20,
        cookTime: 40,
        servings: 4,
        dietary: [],
        image: 'photo-1604908176997-125f25cc6f3d',
        description: 'Crispy panko-crusted chicken cutlet served over fluffy steamed rice and smothered in a rich, mildly spiced Japanese curry sauce.',
        ingredients: [
            { amount: '4', item: 'Chicken breast fillets' },
            { amount: '100g', item: 'Plain flour' },
            { amount: '2', item: 'Eggs, beaten' },
            { amount: '200g', item: 'Panko breadcrumbs' },
            { amount: '2 medium', item: 'Onions, sliced' },
            { amount: '2 medium', item: 'Carrots, cubed' },
            { amount: '2 medium', item: 'Potatoes, cubed' },
            { amount: '2 tbsp', item: 'Curry powder' },
            { amount: '1 tbsp', item: 'Garam masala' },
            { amount: '600ml', item: 'Chicken stock' },
            { amount: '2 tbsp', item: 'Soy sauce' },
            { amount: '1 tbsp', item: 'Honey' },
            { amount: '400g', item: 'Steamed Japanese rice' }
        ],
        steps: [
            'For the curry sauce: sauté sliced onions in oil until deeply caramelized, about 15 minutes. Add carrots and potatoes, cook for 5 minutes.',
            'Stir in curry powder and garam masala, cook for 1 minute until fragrant. Add chicken stock, soy sauce, and honey.',
            'Simmer for 20-25 minutes until vegetables are tender. Blend half the sauce for a smooth-chunky texture, then combine.',
            'Meanwhile, prepare the katsu: flatten chicken breasts to even thickness. Season with salt and pepper.',
            'Set up breading station: flour, beaten eggs, panko breadcrumbs. Coat each chicken piece in that order, pressing panko firmly.',
            'Heat oil to 170°C (340°F). Deep-fry chicken for 5-6 minutes until golden and cooked through. Rest on a wire rack.',
            'Serve steamed rice on a plate, slice the katsu and arrange alongside, then pour the curry sauce generously over everything.',
            'Garnish with pickled ginger and a sprinkle of sesame seeds.'
        ],
        nutrition: { calories: 580, protein: '38g', carbs: '62g', fat: '18g', fiber: '5g' },
        chefTips: [
            'Japanese curry is milder and sweeter than Indian curry — the honey and caramelized onions are key.',
            'Press panko firmly to ensure maximum crunch.',
            'Let the katsu rest for 2 minutes before slicing for the cleanest cut.'
        ],
        tags: ['curry', 'japanese', 'fried', 'comfort-food']
    },
    {
        title: 'Miso Ramen',
        slug: 'miso-ramen',
        country: 'Japan',
        cuisine: 'Japanese',
        mealType: 'Dinner',
        difficulty: 'Advanced',
        prepTime: 30,
        cookTime: 60,
        servings: 4,
        dietary: [],
        image: 'photo-1557872943-16a5ac26437e',
        description: 'Rich, umami-packed miso broth with springy noodles, chashu pork belly, soft-boiled eggs, and an array of traditional toppings.',
        ingredients: [
            { amount: '1.5 liters', item: 'Chicken or pork stock' },
            { amount: '4 tbsp', item: 'White miso paste' },
            { amount: '2 tbsp', item: 'Soy sauce' },
            { amount: '1 tbsp', item: 'Mirin' },
            { amount: '1 tbsp', item: 'Sesame oil' },
            { amount: '400g', item: 'Fresh ramen noodles' },
            { amount: '300g', item: 'Pork belly, for chashu' },
            { amount: '4', item: 'Soft-boiled eggs (6.5 min)' },
            { amount: '200g', item: 'Sweet corn kernels' },
            { amount: '4 sheets', item: 'Nori seaweed' },
            { amount: '4 stalks', item: 'Green onions, sliced' },
            { amount: '2 cloves', item: 'Garlic, minced' },
            { amount: '1 thumb', item: 'Ginger, grated' }
        ],
        steps: [
            'For chashu: roll pork belly tightly and tie with kitchen string. Braise in soy sauce, mirin, sake, and water for 2 hours until tender. Slice when cooled.',
            'Prepare ajitama (marinated eggs): soft-boil eggs for exactly 6.5 minutes. Ice bath immediately. Peel and marinate in soy sauce and mirin for at least 2 hours.',
            'For the broth: sauté garlic and ginger in sesame oil until fragrant. Add stock and bring to a simmer.',
            'Dissolve miso paste into the broth — do not boil after adding miso, as it kills the beneficial cultures and dulls the flavor.',
            'Season broth with soy sauce and mirin. Taste and adjust — it should be rich, savory, and slightly sweet.',
            'Cook ramen noodles according to package directions — usually 2-3 minutes. Drain well.',
            'Divide noodles among warmed bowls. Ladle hot miso broth over the noodles.',
            'Arrange toppings artfully: sliced chashu, halved marinated egg, sweet corn, nori, and green onions. Serve immediately.'
        ],
        nutrition: { calories: 620, protein: '32g', carbs: '58g', fat: '28g', fiber: '4g' },
        chefTips: [
            'Never boil the broth after adding miso — keep it at a gentle simmer.',
            'The 6.5-minute egg is the sweet spot for a perfectly jammy yolk.',
            'Warm your bowls before serving — cold bowls cool the broth too quickly.'
        ],
        tags: ['ramen', 'japanese', 'soup', 'comfort-food']
    },
    {
        title: 'Teriyaki Salmon Bowl',
        slug: 'teriyaki-salmon-bowl',
        country: 'Japan',
        cuisine: 'Japanese',
        mealType: 'Dinner',
        difficulty: 'Easy',
        prepTime: 15,
        cookTime: 15,
        servings: 2,
        dietary: ['Gluten-Free'],
        image: 'photo-1467003909585-2f8a72700288',
        description: 'Glistening teriyaki-glazed salmon fillet over warm sushi rice with avocado, edamame, pickled ginger, and a sesame drizzle.',
        ingredients: [
            { amount: '2 fillets', item: 'Salmon (skin-on)' },
            { amount: '3 tbsp', item: 'Soy sauce (tamari for GF)' },
            { amount: '2 tbsp', item: 'Mirin' },
            { amount: '1 tbsp', item: 'Honey' },
            { amount: '1 tsp', item: 'Sesame oil' },
            { amount: '300g', item: 'Sushi rice, cooked' },
            { amount: '1', item: 'Avocado, sliced' },
            { amount: '100g', item: 'Edamame, shelled' },
            { amount: '2 tbsp', item: 'Pickled ginger' },
            { amount: '1 tbsp', item: 'Sesame seeds' },
            { amount: '2 stalks', item: 'Green onions, sliced' }
        ],
        steps: [
            'Mix soy sauce, mirin, honey, and sesame oil to make the teriyaki glaze.',
            'Pat salmon fillets dry with paper towels and season with salt.',
            'Heat a non-stick pan over medium-high heat. Place salmon skin-side down and cook for 4 minutes until skin is crispy.',
            'Flip salmon and pour teriyaki glaze into the pan. Cook for 3-4 minutes, basting the salmon with the thickening glaze.',
            'Divide warm sushi rice between bowls. Arrange avocado slices, edamame, and pickled ginger around the rice.',
            'Place the teriyaki salmon on top of the rice, spooning any remaining glaze from the pan over it.',
            'Garnish with sesame seeds, sliced green onions, and an extra drizzle of soy sauce if desired.',
            'Serve immediately while the salmon is hot and glossy.'
        ],
        nutrition: { calories: 480, protein: '34g', carbs: '42g', fat: '18g', fiber: '6g' },
        chefTips: [
            'Start with the salmon skin-side down for the crispiest skin.',
            'Don\'t move the salmon while it\'s cooking — let it develop a proper crust.',
            'Use tamari instead of regular soy sauce for a gluten-free version.'
        ],
        tags: ['salmon', 'japanese', 'bowl', 'healthy']
    },

    // ── MEXICO ──
    {
        title: 'Street-Style Carne Asada Tacos',
        slug: 'carne-asada-tacos',
        country: 'Mexico',
        cuisine: 'Mexican',
        mealType: 'Dinner',
        difficulty: 'Easy',
        prepTime: 20,
        cookTime: 15,
        servings: 4,
        dietary: ['Gluten-Free'],
        image: 'photo-1565299585323-38d6b0865b47',
        description: 'Authentic Mexican street tacos with perfectly charred carne asada, fresh pico de gallo, and creamy guacamole on warm corn tortillas.',
        ingredients: [
            { amount: '700g', item: 'Flank or skirt steak' },
            { amount: '3', item: 'Limes, juiced' },
            { amount: '4 cloves', item: 'Garlic, minced' },
            { amount: '1 bunch', item: 'Fresh cilantro, chopped' },
            { amount: '12', item: 'Small corn tortillas' },
            { amount: '1 medium', item: 'White onion, diced' },
            { amount: '3 medium', item: 'Tomatoes, diced' },
            { amount: '2', item: 'Jalapeños, minced' },
            { amount: '2', item: 'Ripe avocados' },
            { amount: '2 tbsp', item: 'Olive oil' },
            { amount: 'To taste', item: 'Salt, cumin, chili powder' }
        ],
        steps: [
            'Marinate the steak in lime juice, garlic, olive oil, cumin, chili powder, and half the cilantro for at least 1 hour (or overnight).',
            'Make pico de gallo: combine diced tomatoes, onion, jalapeño, remaining cilantro, lime juice, and salt.',
            'Make guacamole: mash avocados with lime juice, salt, minced garlic, and a pinch of cumin.',
            'Preheat grill or cast-iron pan to very high heat. Remove steak from marinade and pat dry.',
            'Grill steak for 4-5 minutes per side for medium-rare. Let rest for 10 minutes, then slice thinly against the grain.',
            'Warm corn tortillas on the grill or in a dry pan until lightly charred and pliable.',
            'Assemble tacos: pile sliced carne asada on warm tortillas, top with pico de gallo, guacamole, and extra cilantro.',
            'Serve with lime wedges, sliced radishes, and your favorite salsa.'
        ],
        nutrition: { calories: 420, protein: '32g', carbs: '30g', fat: '20g', fiber: '6g' },
        chefTips: [
            'Slice against the grain for the most tender bites.',
            'Double-stack your tortillas — that\'s the authentic street-style way.',
            'A cast-iron skillet can achieve better char than most home grills.'
        ],
        tags: ['tacos', 'mexican', 'grilled', 'street-food']
    },
    {
        title: 'Chicken Enchiladas Verdes',
        slug: 'chicken-enchiladas-verdes',
        country: 'Mexico',
        cuisine: 'Mexican',
        mealType: 'Dinner',
        difficulty: 'Medium',
        prepTime: 25,
        cookTime: 30,
        servings: 6,
        dietary: ['Gluten-Free'],
        image: 'photo-1534352956036-cd81e27dd615',
        description: 'Tender shredded chicken wrapped in corn tortillas, smothered in vibrant tomatillo salsa verde, and baked with melty cheese until bubbly.',
        ingredients: [
            { amount: '500g', item: 'Chicken thighs, boneless' },
            { amount: '500g', item: 'Tomatillos, husked' },
            { amount: '2', item: 'Jalapeño peppers' },
            { amount: '1 medium', item: 'Onion, quartered' },
            { amount: '3 cloves', item: 'Garlic' },
            { amount: '1 bunch', item: 'Fresh cilantro' },
            { amount: '12', item: 'Corn tortillas' },
            { amount: '200g', item: 'Monterey Jack cheese, shredded' },
            { amount: '120ml', item: 'Sour cream' },
            { amount: '1', item: 'Lime, juiced' }
        ],
        steps: [
            'Poach chicken thighs in salted water for 20 minutes until cooked through. Shred with two forks.',
            'Roast tomatillos, jalapeños, onion, and garlic under the broiler for 8-10 minutes until charred.',
            'Blend roasted vegetables with cilantro, lime juice, and salt to make salsa verde.',
            'Warm tortillas briefly in oil to make them pliable. Fill each with shredded chicken and a sprinkle of cheese, then roll tightly.',
            'Spread a thin layer of salsa verde on the bottom of a baking dish. Arrange enchiladas seam-side down.',
            'Pour remaining salsa verde over the enchiladas and top with the rest of the cheese.',
            'Bake at 190°C (375°F) for 20-25 minutes until cheese is melted and edges are bubbly.',
            'Top with sour cream, sliced avocado, extra cilantro, and a squeeze of lime.'
        ],
        nutrition: { calories: 380, protein: '28g', carbs: '25g', fat: '18g', fiber: '4g' },
        chefTips: [
            'Charring the tomatillos is essential — it adds a smoky depth to the salsa verde.',
            'Warm the tortillas in oil to prevent cracking when rolling.',
            'Make the salsa verde a day ahead for even better flavor.'
        ],
        tags: ['enchiladas', 'mexican', 'chicken', 'cheese']
    },
    {
        title: 'Classic Guacamole',
        slug: 'classic-guacamole',
        country: 'Mexico',
        cuisine: 'Mexican',
        mealType: 'Snacks',
        difficulty: 'Easy',
        prepTime: 10,
        cookTime: 0,
        servings: 4,
        dietary: ['Vegan', 'Gluten-Free'],
        image: 'photo-1600803907087-f56d462fd26b',
        description: 'Perfectly chunky guacamole with ripe Hass avocados, fresh lime, cilantro, and just the right amount of heat from jalapeño.',
        ingredients: [
            { amount: '3 large', item: 'Ripe Hass avocados' },
            { amount: '1', item: 'Lime, juiced' },
            { amount: '1/4 cup', item: 'Fresh cilantro, chopped' },
            { amount: '1/4', item: 'Red onion, finely diced' },
            { amount: '1', item: 'Jalapeño, seeded and minced' },
            { amount: '1', item: 'Roma tomato, diced' },
            { amount: '1/2 tsp', item: 'Sea salt' },
            { amount: '1 pinch', item: 'Cumin' }
        ],
        steps: [
            'Cut avocados in half, remove pits, and scoop the flesh into a bowl.',
            'Add lime juice and salt immediately to prevent browning.',
            'Mash with a fork to your preferred consistency — leave it chunky for best texture.',
            'Fold in diced onion, jalapeño, tomato, and cilantro.',
            'Add a pinch of cumin and taste for seasoning. Adjust lime, salt, and heat as needed.',
            'Serve immediately with warm tortilla chips, or press plastic wrap directly against the surface to store.'
        ],
        nutrition: { calories: 160, protein: '2g', carbs: '9g', fat: '14g', fiber: '7g' },
        chefTips: [
            'Use avocados that yield slightly to gentle pressure — firm ones won\'t have enough flavor.',
            'Press plastic wrap directly against the surface to prevent browning when storing.',
            'Add the tomato last so it doesn\'t make the guacamole watery.'
        ],
        tags: ['guacamole', 'mexican', 'vegan', 'dip', 'quick']
    },

    // ── INDIA ──
    {
        title: 'Butter Chicken (Murgh Makhani)',
        slug: 'butter-chicken',
        country: 'India',
        cuisine: 'Indian',
        mealType: 'Dinner',
        difficulty: 'Medium',
        prepTime: 30,
        cookTime: 40,
        servings: 6,
        dietary: ['Gluten-Free'],
        image: 'photo-1603894584373-5ac82b2ae398',
        description: 'India\'s most beloved dish — succulent tandoori chicken pieces swimming in a luxurious, velvety tomato-butter sauce with aromatic spices.',
        ingredients: [
            { amount: '800g', item: 'Chicken thighs, boneless' },
            { amount: '200ml', item: 'Yogurt' },
            { amount: '2 tbsp', item: 'Garam masala' },
            { amount: '1 tbsp', item: 'Turmeric' },
            { amount: '1 tbsp', item: 'Chili powder' },
            { amount: '400g', item: 'Canned tomatoes' },
            { amount: '50g', item: 'Butter' },
            { amount: '150ml', item: 'Heavy cream' },
            { amount: '1 tbsp', item: 'Fresh ginger, grated' },
            { amount: '4 cloves', item: 'Garlic, minced' },
            { amount: '1 tsp', item: 'Fenugreek leaves (kasuri methi)' },
            { amount: '2 tbsp', item: 'Vegetable oil' },
            { amount: '1 tsp', item: 'Sugar' }
        ],
        steps: [
            'Marinate chicken in yogurt, half the garam masala, turmeric, and chili powder for at least 2 hours, ideally overnight.',
            'Cook marinated chicken in a hot pan or under the broiler until lightly charred on the outside (it doesn\'t need to be cooked through). Set aside.',
            'In a heavy pot, heat butter and oil. Sauté ginger and garlic until golden, about 2 minutes.',
            'Add canned tomatoes and remaining garam masala. Simmer for 15 minutes, stirring occasionally, until the sauce thickens.',
            'Blend the sauce until completely smooth, then return to the pot.',
            'Add the charred chicken pieces and simmer in the sauce for 15-20 minutes until chicken is cooked through.',
            'Stir in heavy cream, crushed fenugreek leaves, and sugar. Simmer for 5 more minutes. Season with salt.',
            'Finish with an extra knob of butter and serve with basmati rice or warm naan bread.'
        ],
        nutrition: { calories: 450, protein: '35g', carbs: '12g', fat: '28g', fiber: '3g' },
        chefTips: [
            'The overnight yogurt marinade tenderizes the chicken beautifully.',
            'Kasuri methi (dried fenugreek leaves) is the secret ingredient — don\'t skip it.',
            'Blend the sauce for the signature silky-smooth texture.'
        ],
        tags: ['curry', 'indian', 'chicken', 'comfort-food']
    },
    {
        title: 'Vegetable Biryani',
        slug: 'vegetable-biryani',
        country: 'India',
        cuisine: 'Indian',
        mealType: 'Dinner',
        difficulty: 'Advanced',
        prepTime: 30,
        cookTime: 45,
        servings: 6,
        dietary: ['Vegetarian'],
        image: 'photo-1563379091339-03b21ab4a4f8',
        description: 'Fragrant layers of saffron-infused basmati rice and spiced vegetables, slow-cooked in the dum style for an aromatic one-pot masterpiece.',
        ingredients: [
            { amount: '400g', item: 'Basmati rice, soaked 30 min' },
            { amount: '1 large', item: 'Onion, thinly sliced' },
            { amount: '200g', item: 'Mixed vegetables (carrots, peas, beans, potatoes)' },
            { amount: '200g', item: 'Paneer, cubed' },
            { amount: '200ml', item: 'Yogurt' },
            { amount: '1/2 tsp', item: 'Saffron threads in 3 tbsp warm milk' },
            { amount: '2 tbsp', item: 'Biryani masala' },
            { amount: '4', item: 'Green cardamom pods' },
            { amount: '2', item: 'Bay leaves' },
            { amount: '1 stick', item: 'Cinnamon' },
            { amount: '3 tbsp', item: 'Ghee' },
            { amount: '1/4 cup', item: 'Fresh mint and cilantro' },
            { amount: '2 tbsp', item: 'Fried onions (birista)' }
        ],
        steps: [
            'Rinse and soak basmati rice for 30 minutes. Parboil in salted water with whole spices until 70% cooked. Drain.',
            'Fry sliced onions in ghee until deep golden brown. Remove half for garnish (birista).',
            'In the same pot, add ginger-garlic paste, cook for 1 minute. Add vegetables and paneer, sauté for 5 minutes.',
            'Add biryani masala and yogurt. Cook until the masala is fragrant and oil separates, about 8 minutes.',
            'Layer the rice over the vegetable mixture. Drizzle saffron milk, scatter mint, cilantro, and fried onions on top.',
            'Seal the pot with aluminum foil and a tight-fitting lid. Cook on very low heat (dum) for 25 minutes.',
            'Let rest without opening for 5 minutes. Then gently mix the layers from bottom to top.',
            'Serve hot with raita (yogurt sauce) and pickle on the side.'
        ],
        nutrition: { calories: 380, protein: '14g', carbs: '52g', fat: '14g', fiber: '4g' },
        chefTips: [
            'The dum (slow steam) cooking is what makes biryani special — don\'t lift the lid.',
            'Parboiling the rice to 70% ensures perfectly separate grains in the final dish.',
            'Saffron must be soaked in warm milk to release its full color and aroma.'
        ],
        tags: ['biryani', 'indian', 'vegetarian', 'rice']
    },
    {
        title: 'Palak Paneer',
        slug: 'palak-paneer',
        country: 'India',
        cuisine: 'Indian',
        mealType: 'Dinner',
        difficulty: 'Easy',
        prepTime: 15,
        cookTime: 25,
        servings: 4,
        dietary: ['Vegetarian', 'Gluten-Free'],
        image: 'photo-1601050690597-df0568f70950',
        description: 'Silky spinach curry studded with golden-seared paneer cubes — a north Indian classic that\'s both nutritious and deeply satisfying.',
        ingredients: [
            { amount: '300g', item: 'Fresh spinach' },
            { amount: '250g', item: 'Paneer, cubed' },
            { amount: '1 large', item: 'Onion, chopped' },
            { amount: '2', item: 'Tomatoes, chopped' },
            { amount: '3 cloves', item: 'Garlic, minced' },
            { amount: '1 inch', item: 'Ginger, grated' },
            { amount: '2', item: 'Green chilies' },
            { amount: '1 tsp', item: 'Cumin seeds' },
            { amount: '1 tsp', item: 'Garam masala' },
            { amount: '2 tbsp', item: 'Cream' },
            { amount: '2 tbsp', item: 'Ghee or oil' }
        ],
        steps: [
            'Blanch spinach in boiling water for 2 minutes. Transfer immediately to ice water. Blend into a smooth puree.',
            'Pan-fry paneer cubes in ghee until golden on all sides. Set aside on paper towels.',
            'In the same pan, add cumin seeds and let them crackle. Sauté onion until translucent.',
            'Add ginger, garlic, and green chilies. Cook for 2 minutes until fragrant.',
            'Add chopped tomatoes and cook until soft, about 5 minutes. Add garam masala and salt.',
            'Pour in the spinach puree and simmer for 8-10 minutes until the flavors meld.',
            'Add the fried paneer cubes and cream. Stir gently and cook for 3 more minutes.',
            'Serve hot with naan, roti, or steamed basmati rice.'
        ],
        nutrition: { calories: 280, protein: '16g', carbs: '12g', fat: '18g', fiber: '5g' },
        chefTips: [
            'Blanching and ice-bathing the spinach preserves its vibrant green color.',
            'Don\'t overcook the spinach puree — it will turn army green.',
            'Adding a touch of cream at the end rounds out the flavors beautifully.'
        ],
        tags: ['curry', 'indian', 'vegetarian', 'spinach']
    },

    // ── FRANCE ──
    {
        title: 'Coq au Vin',
        slug: 'coq-au-vin',
        country: 'France',
        cuisine: 'French',
        mealType: 'Dinner',
        difficulty: 'Advanced',
        prepTime: 30,
        cookTime: 90,
        servings: 6,
        dietary: ['Gluten-Free'],
        image: 'photo-1547592166-23ac45744acd',
        description: 'The quintessential French braise — chicken slow-simmered in Burgundy wine with pearl onions, mushrooms, and lardons until fork-tender.',
        ingredients: [
            { amount: '1.5 kg', item: 'Chicken pieces (thighs and legs)' },
            { amount: '750ml', item: 'Burgundy red wine' },
            { amount: '150g', item: 'Lardons (thick-cut bacon)' },
            { amount: '200g', item: 'Pearl onions, peeled' },
            { amount: '250g', item: 'Button mushrooms' },
            { amount: '2', item: 'Carrots, chunked' },
            { amount: '3 cloves', item: 'Garlic, minced' },
            { amount: '2 tbsp', item: 'Tomato paste' },
            { amount: '2 sprigs', item: 'Fresh thyme' },
            { amount: '2', item: 'Bay leaves' },
            { amount: '2 tbsp', item: 'Butter' },
            { amount: '2 tbsp', item: 'Flour' },
            { amount: '2 tbsp', item: 'Cognac (optional)' }
        ],
        steps: [
            'Season chicken generously with salt and pepper. In a heavy Dutch oven, brown chicken pieces in oil until deep golden on all sides. Set aside.',
            'In the same pot, render lardons until crispy. Remove. Sauté pearl onions until golden, then add mushrooms and cook until browned. Remove.',
            'Add carrots and garlic to the pot, cook for 2 minutes. Stir in tomato paste and cook for 1 minute.',
            'If using cognac, deglaze the pot and flambe carefully. Then add the red wine, scraping up all the fond from the bottom.',
            'Return chicken to the pot. Add thyme and bay leaves. The wine should almost cover the chicken. Bring to a simmer.',
            'Cover and braise in a 160°C (320°F) oven for 1 hour until the chicken is very tender.',
            'Remove chicken. Strain the sauce, return to pot, and simmer until reduced by half. Make a beurre manié (butter-flour paste) and whisk in to thicken.',
            'Return chicken, lardons, onions, and mushrooms to the sauce. Heat through and serve with crusty bread or mashed potatoes.'
        ],
        nutrition: { calories: 520, protein: '38g', carbs: '15g', fat: '28g', fiber: '3g' },
        chefTips: [
            'Use a wine you would actually drink — cheap wine makes cheap-tasting coq au vin.',
            'Marinating the chicken in wine overnight makes the flavor even deeper.',
            'This dish is even better the next day as the flavors continue to develop.'
        ],
        tags: ['french', 'braised', 'wine', 'classic']
    },
    {
        title: 'Classic French Onion Soup',
        slug: 'french-onion-soup',
        country: 'France',
        cuisine: 'French',
        mealType: 'Lunch',
        difficulty: 'Medium',
        prepTime: 15,
        cookTime: 75,
        servings: 4,
        dietary: ['Vegetarian'],
        image: 'photo-1547592166-23ac45744acd',
        description: 'Deeply caramelized onions in rich beef broth, topped with crusty bread and a bubbling cap of Gruyère cheese — the ultimate comfort soup.',
        ingredients: [
            { amount: '6 large', item: 'Yellow onions, thinly sliced' },
            { amount: '3 tbsp', item: 'Butter' },
            { amount: '1 tbsp', item: 'Olive oil' },
            { amount: '1 tsp', item: 'Sugar' },
            { amount: '120ml', item: 'Dry white wine' },
            { amount: '1.2 liters', item: 'Beef or vegetable stock' },
            { amount: '2 sprigs', item: 'Fresh thyme' },
            { amount: '1', item: 'Bay leaf' },
            { amount: '4 slices', item: 'Crusty baguette' },
            { amount: '200g', item: 'Gruyère cheese, grated' }
        ],
        steps: [
            'Melt butter with olive oil in a large heavy pot. Add all the sliced onions and a pinch of salt.',
            'Cook onions on medium-low heat, stirring every 10 minutes, for 45-50 minutes until deeply golden brown and caramelized.',
            'Add sugar in the last 10 minutes to help the caramelization. Deglaze with white wine, scraping up any fond.',
            'Add stock, thyme, and bay leaf. Simmer for 20 minutes.',
            'Toast baguette slices under the broiler until golden on both sides.',
            'Ladle soup into oven-safe bowls. Place a toast on top of each and pile generously with Gruyère.',
            'Broil for 3-5 minutes until the cheese is melted, bubbling, and golden brown.',
            'Let cool for a moment (it\'s volcanic!) and serve immediately.'
        ],
        nutrition: { calories: 340, protein: '16g', carbs: '30g', fat: '18g', fiber: '3g' },
        chefTips: [
            'Low and slow is the key to caramelizing onions — do not rush this step.',
            'The onions should be a deep mahogany brown, not just translucent.',
            'Use Gruyère for the most authentic flavor — it melts beautifully.'
        ],
        tags: ['soup', 'french', 'comfort-food', 'cheese']
    },
    {
        title: 'Crème Brûlée',
        slug: 'creme-brulee',
        country: 'France',
        cuisine: 'French',
        mealType: 'Desserts',
        difficulty: 'Medium',
        prepTime: 15,
        cookTime: 45,
        servings: 6,
        dietary: ['Vegetarian', 'Gluten-Free'],
        image: 'photo-1470124182917-cc6e71b22ecc',
        description: 'The classic French custard with a shatteringly crisp caramelized sugar top that cracks perfectly under a spoon.',
        ingredients: [
            { amount: '600ml', item: 'Heavy cream' },
            { amount: '1', item: 'Vanilla bean (or 2 tsp extract)' },
            { amount: '6', item: 'Egg yolks' },
            { amount: '100g', item: 'Caster sugar, plus extra for topping' },
            { amount: '1 pinch', item: 'Fine sea salt' }
        ],
        steps: [
            'Split vanilla bean lengthwise and scrape seeds into cream. Heat cream with the pod to just below boiling, then remove from heat and steep for 15 minutes.',
            'Whisk egg yolks and sugar until pale and thick, about 3 minutes.',
            'Slowly pour the warm cream into the yolk mixture, whisking constantly to temper without scrambling.',
            'Strain through a fine sieve into a jug. Divide among six ramekins.',
            'Place ramekins in a deep baking pan. Pour hot water into the pan to come halfway up the sides of the ramekins.',
            'Bake at 150°C (300°F) for 40-45 minutes until the custard is set around the edges but still jiggles slightly in the center.',
            'Cool completely, then refrigerate for at least 4 hours (or overnight).',
            'Just before serving, sprinkle a thin, even layer of caster sugar on top and caramelize with a kitchen torch until amber and crackling.'
        ],
        nutrition: { calories: 380, protein: '5g', carbs: '22g', fat: '30g', fiber: '0g' },
        chefTips: [
            'The water bath ensures gentle, even cooking — no cracks!',
            'The custard should jiggle like jelly when done — it firms up as it chills.',
            'For the crispest top, torch the sugar just before serving.'
        ],
        tags: ['dessert', 'french', 'custard', 'classic']
    },

    // ── THAILAND ──
    {
        title: 'Pad Thai',
        slug: 'pad-thai',
        country: 'Thailand',
        cuisine: 'Thai',
        mealType: 'Dinner',
        difficulty: 'Medium',
        prepTime: 20,
        cookTime: 10,
        servings: 4,
        dietary: ['Gluten-Free'],
        image: 'photo-1559314809-0d155014e29e',
        description: 'Thailand\'s iconic stir-fried noodle dish — rice noodles tossed in a sweet-sour tamarind sauce with shrimp, tofu, egg, and crunchy peanuts.',
        ingredients: [
            { amount: '250g', item: 'Flat rice noodles' },
            { amount: '200g', item: 'Shrimp, peeled and deveined' },
            { amount: '150g', item: 'Firm tofu, cubed' },
            { amount: '3 tbsp', item: 'Tamarind paste' },
            { amount: '2 tbsp', item: 'Fish sauce' },
            { amount: '1 tbsp', item: 'Palm sugar (or brown sugar)' },
            { amount: '2', item: 'Eggs' },
            { amount: '1 cup', item: 'Bean sprouts' },
            { amount: '3 stalks', item: 'Garlic chives, cut into 2-inch pieces' },
            { amount: '3 cloves', item: 'Garlic, minced' },
            { amount: '1/3 cup', item: 'Roasted peanuts, crushed' },
            { amount: '1', item: 'Lime, cut into wedges' },
            { amount: '2 tbsp', item: 'Vegetable oil' }
        ],
        steps: [
            'Soak rice noodles in warm water for 20-30 minutes until pliable but not soft. Drain.',
            'Mix tamarind paste, fish sauce, and palm sugar to make the pad thai sauce. Stir until sugar dissolves.',
            'Heat oil in a wok over very high heat. Fry tofu until golden, about 3 minutes. Remove and set aside.',
            'In the same wok, cook shrimp until pink, about 2 minutes. Push to one side. Crack eggs into the wok and scramble.',
            'Add garlic and cook for 30 seconds. Add drained noodles and the pad thai sauce.',
            'Toss everything together vigorously for 2-3 minutes until noodles absorb the sauce and are tender.',
            'Add bean sprouts, garlic chives, and tofu. Toss for 30 seconds — the sprouts should stay crunchy.',
            'Serve topped with crushed peanuts, extra bean sprouts, lime wedges, and a pinch of chili flakes.'
        ],
        nutrition: { calories: 420, protein: '22g', carbs: '48g', fat: '16g', fiber: '3g' },
        chefTips: [
            'Don\'t over-soak the noodles — they should be pliable, not mushy. They\'ll finish cooking in the wok.',
            'Wok hei (breath of the wok) comes from extreme heat — get your wok smoking hot.',
            'Balance the sauce to your taste: more tamarind for sour, more sugar for sweet, more fish sauce for salt.'
        ],
        tags: ['noodles', 'thai', 'stir-fry', 'classic']
    },
    {
        title: 'Green Curry with Chicken',
        slug: 'green-curry-chicken',
        country: 'Thailand',
        cuisine: 'Thai',
        mealType: 'Dinner',
        difficulty: 'Easy',
        prepTime: 15,
        cookTime: 25,
        servings: 4,
        dietary: ['Gluten-Free'],
        image: 'photo-1455619452474-d2be8b1e70cd',
        description: 'Aromatic Thai green curry with tender chicken, Thai basil, and vegetables in a creamy coconut milk sauce — fragrant, spicy, and deeply satisfying.',
        ingredients: [
            { amount: '500g', item: 'Chicken thighs, sliced' },
            { amount: '4 tbsp', item: 'Green curry paste' },
            { amount: '400ml', item: 'Coconut milk' },
            { amount: '200ml', item: 'Coconut cream' },
            { amount: '2 tbsp', item: 'Fish sauce' },
            { amount: '1 tbsp', item: 'Palm sugar' },
            { amount: '4', item: 'Kaffir lime leaves' },
            { amount: '1 cup', item: 'Thai basil leaves' },
            { amount: '1', item: 'Red bell pepper, sliced' },
            { amount: '100g', item: 'Thai eggplant (or regular)' },
            { amount: '2', item: 'Long red chilies, sliced' },
            { amount: '1 cup', item: 'Bamboo shoots' }
        ],
        steps: [
            'Heat coconut cream in a wok over medium-high heat until it starts to separate and become fragrant.',
            'Add green curry paste and fry in the coconut cream for 2 minutes until the oils bloom and the aroma is incredible.',
            'Add chicken pieces and cook for 5 minutes, stirring to coat in the paste.',
            'Pour in coconut milk, add kaffir lime leaves, and bring to a gentle simmer.',
            'Add eggplant, bell pepper, and bamboo shoots. Cook for 10 minutes until vegetables are tender.',
            'Season with fish sauce and palm sugar. The balance should be salty, sweet, and spicy.',
            'Add Thai basil and sliced chilies. Remove from heat — the basil will wilt perfectly in the residual heat.',
            'Serve over steamed jasmine rice in deep bowls.'
        ],
        nutrition: { calories: 440, protein: '28g', carbs: '12g', fat: '32g', fiber: '3g' },
        chefTips: [
            'Frying the paste in coconut cream (not milk) is the key to developing deep flavor.',
            'Kaffir lime leaves are essential — there is no substitute for their unique citrus aroma.',
            'Add Thai basil at the very end to preserve its color and fragrance.'
        ],
        tags: ['curry', 'thai', 'coconut', 'spicy']
    },
    {
        title: 'Tom Yum Goong',
        slug: 'tom-yum-goong',
        country: 'Thailand',
        cuisine: 'Thai',
        mealType: 'Dinner',
        difficulty: 'Easy',
        prepTime: 10,
        cookTime: 20,
        servings: 4,
        dietary: ['Gluten-Free'],
        image: 'photo-1548943487-a2e4e43b4853',
        description: 'Thailand\'s famous hot and sour shrimp soup — a steaming bowl of lemongrass, galangal, lime, and plump shrimp in a spicy, aromatic broth.',
        ingredients: [
            { amount: '500g', item: 'Large shrimp, shell on' },
            { amount: '1 liter', item: 'Chicken stock' },
            { amount: '3 stalks', item: 'Lemongrass, bruised and cut' },
            { amount: '5 slices', item: 'Galangal' },
            { amount: '5', item: 'Kaffir lime leaves, torn' },
            { amount: '200g', item: 'Straw mushrooms (or button)' },
            { amount: '3 tbsp', item: 'Fish sauce' },
            { amount: '3 tbsp', item: 'Lime juice' },
            { amount: '2 tbsp', item: 'Thai chili paste (nam prik pao)' },
            { amount: '3', item: 'Thai bird\'s eye chilies, crushed' },
            { amount: '2 tbsp', item: 'Fresh cilantro' }
        ],
        steps: [
            'Bring chicken stock to a boil. Add lemongrass, galangal, and kaffir lime leaves. Simmer for 10 minutes to infuse.',
            'Add mushrooms and chili paste, stir to dissolve. Simmer for 3 minutes.',
            'Add shrimp and cook for 2-3 minutes until they turn pink and curl.',
            'Remove from heat. Add fish sauce and lime juice — add off the heat to preserve the fresh citrus zing.',
            'Add crushed bird\'s eye chilies to taste. The soup should be intensely sour, salty, and spicy.',
            'Ladle into bowls and garnish with fresh cilantro leaves. Serve immediately.'
        ],
        nutrition: { calories: 180, protein: '24g', carbs: '8g', fat: '5g', fiber: '1g' },
        chefTips: [
            'Shell-on shrimp add more flavor to the broth — peel at the table.',
            'Add the lime juice off the heat so it stays bright and fresh.',
            'The aromatics (lemongrass, galangal) are for flavor — don\'t eat them.'
        ],
        tags: ['soup', 'thai', 'shrimp', 'spicy']
    },

    // ── MOROCCO ──
    {
        title: 'Chicken Tagine with Preserved Lemons',
        slug: 'chicken-tagine-preserved-lemons',
        country: 'Morocco',
        cuisine: 'Moroccan',
        mealType: 'Dinner',
        difficulty: 'Medium',
        prepTime: 20,
        cookTime: 60,
        servings: 6,
        dietary: ['Gluten-Free'],
        image: 'photo-1511690743698-d9d18f7e20f1',
        description: 'A fragrant Moroccan tagine with chicken, preserved lemons, and green olives — slow-cooked with saffron, ginger, and a bouquet of North African spices.',
        ingredients: [
            { amount: '1.5 kg', item: 'Chicken pieces (thighs and drumsticks)' },
            { amount: '2', item: 'Preserved lemons, quartered' },
            { amount: '150g', item: 'Green olives, pitted' },
            { amount: '1 large', item: 'Onion, grated' },
            { amount: '3 cloves', item: 'Garlic, minced' },
            { amount: '1/2 tsp', item: 'Saffron threads' },
            { amount: '1 tsp', item: 'Ground ginger' },
            { amount: '1 tsp', item: 'Ground cumin' },
            { amount: '1 bunch', item: 'Fresh cilantro and parsley' },
            { amount: '3 tbsp', item: 'Olive oil' },
            { amount: '250ml', item: 'Chicken stock' }
        ],
        steps: [
            'Season chicken with salt, pepper, saffron, ginger, and cumin. Let marinate for 30 minutes.',
            'Heat olive oil in a tagine or heavy pot. Brown chicken on all sides, about 8 minutes total. Remove.',
            'Sauté grated onion until soft and golden, about 8 minutes. Add garlic and cook 1 minute.',
            'Return chicken to the pot. Add stock, half the cilantro and parsley tied in a bundle. Cover and simmer.',
            'Cook on low heat for 40 minutes until chicken is very tender and the sauce has reduced.',
            'Add preserved lemons and olives in the last 10 minutes of cooking.',
            'Remove herb bundle. Garnish with remaining fresh cilantro and parsley.',
            'Serve directly from the tagine with warm couscous or crusty bread to soak up the sauce.'
        ],
        nutrition: { calories: 380, protein: '32g', carbs: '8g', fat: '24g', fiber: '2g' },
        chefTips: [
            'Preserved lemons are the soul of this dish — they add a unique salty-floral intensity.',
            'Grating the onion (rather than chopping) creates a silky sauce base.',
            'Low and slow cooking is essential — don\'t rush the braise.'
        ],
        tags: ['tagine', 'moroccan', 'chicken', 'braised']
    },
    {
        title: 'Moroccan Lamb Couscous',
        slug: 'moroccan-lamb-couscous',
        country: 'Morocco',
        cuisine: 'Moroccan',
        mealType: 'Dinner',
        difficulty: 'Medium',
        prepTime: 25,
        cookTime: 90,
        servings: 6,
        dietary: [],
        image: 'photo-1541518763-27a02f17b87c',
        description: 'Tender slow-cooked lamb stew served over fluffy steamed couscous with chickpeas, root vegetables, and aromatic Moroccan spices.',
        ingredients: [
            { amount: '800g', item: 'Lamb shoulder, cubed' },
            { amount: '400g', item: 'Couscous' },
            { amount: '400g', item: 'Chickpeas, cooked' },
            { amount: '2', item: 'Carrots, chunked' },
            { amount: '2', item: 'Turnips, chunked' },
            { amount: '1', item: 'Zucchini, chunked' },
            { amount: '1 large', item: 'Onion, quartered' },
            { amount: '400g', item: 'Canned tomatoes' },
            { amount: '2 tbsp', item: 'Ras el Hanout' },
            { amount: '1 tsp', item: 'Cinnamon' },
            { amount: '2 tbsp', item: 'Olive oil' },
            { amount: '1 tbsp', item: 'Honey' },
            { amount: '1/4 cup', item: 'Fresh cilantro' }
        ],
        steps: [
            'Season lamb with ras el hanout and salt. Brown in olive oil in a large pot on all sides. Remove.',
            'Sauté onion in the same pot until softened. Add canned tomatoes, cinnamon, and remaining ras el hanout.',
            'Return lamb to pot, cover with water. Bring to a boil, then reduce to a simmer. Cook covered for 1 hour.',
            'Add carrots and turnips. Cook for 20 more minutes.',
            'Add zucchini and chickpeas. Cook for 10 more minutes. Stir in honey.',
            'Meanwhile, prepare couscous: pour boiling broth over couscous, cover, and let steam for 5 minutes. Fluff with a fork and add butter.',
            'Serve the lamb and vegetables over the couscous, ladling the spiced broth generously.',
            'Garnish with fresh cilantro and serve with harissa on the side.'
        ],
        nutrition: { calories: 520, protein: '36g', carbs: '48g', fat: '20g', fiber: '8g' },
        chefTips: [
            'Ras el hanout is a complex spice blend — buy a good quality one from a specialty store.',
            'The honey added at the end balances the earthy spices beautifully.',
            'Traditionally, couscous is steamed in a couscoussier, but the quick method works well at home.'
        ],
        tags: ['couscous', 'moroccan', 'lamb', 'stew']
    },

    // ── PERU ──
    {
        title: 'Classic Ceviche',
        slug: 'classic-ceviche',
        country: 'Peru',
        cuisine: 'Peruvian',
        mealType: 'Lunch',
        difficulty: 'Easy',
        prepTime: 25,
        cookTime: 0,
        servings: 4,
        dietary: ['Gluten-Free'],
        image: 'photo-1535399831218-d5bd36d1a6b3',
        description: 'Peru\'s national dish — the freshest white fish "cooked" in vibrant lime juice with red onion, aji peppers, and cilantro, served with sweet potato and corn.',
        ingredients: [
            { amount: '500g', item: 'Fresh white fish (sea bass), diced' },
            { amount: '8', item: 'Limes, juiced (about 200ml)' },
            { amount: '1', item: 'Red onion, thinly sliced' },
            { amount: '1', item: 'Aji limo pepper (or habanero), minced' },
            { amount: '1 stalk', item: 'Celery, diced' },
            { amount: '1/4 cup', item: 'Fresh cilantro, chopped' },
            { amount: '1', item: 'Sweet potato, boiled and sliced' },
            { amount: '1 ear', item: 'Corn on the cob, boiled' },
            { amount: 'To taste', item: 'Sea salt and white pepper' }
        ],
        steps: [
            'Ensure your fish is the freshest possible — sushi-grade is ideal. Cut into 2cm cubes.',
            'Soak sliced red onion in ice water for 10 minutes to remove the harsh bite. Drain well.',
            'In a glass bowl, combine fish cubes with a generous pinch of salt.',
            'Pour fresh lime juice over the fish — enough to fully submerge. Let it "cook" for 3-5 minutes only.',
            'Add minced aji pepper, celery, drained red onion, and cilantro. Toss gently.',
            'Taste the leche de tigre (tiger\'s milk — the citrus marinade) and adjust salt and pepper.',
            'Serve immediately on a cold plate with sliced boiled sweet potato and corn.',
            'Spoon extra leche de tigre over the top — this is the best part.'
        ],
        nutrition: { calories: 220, protein: '28g', carbs: '18g', fat: '3g', fiber: '3g' },
        chefTips: [
            'The fish should only sit in the lime juice for 3-5 minutes for true Peruvian style — not overnight.',
            'The leche de tigre is traditionally drunk as a shot or hangover cure.',
            'Freshness is everything — never make ceviche with anything less than pristine fish.'
        ],
        tags: ['ceviche', 'peruvian', 'seafood', 'raw']
    },
    {
        title: 'Lomo Saltado',
        slug: 'lomo-saltado',
        country: 'Peru',
        cuisine: 'Peruvian',
        mealType: 'Dinner',
        difficulty: 'Easy',
        prepTime: 15,
        cookTime: 15,
        servings: 4,
        dietary: ['Gluten-Free'],
        image: 'photo-1544025162-d76694265947',
        description: 'A sizzling Peruvian-Chinese fusion stir-fry with beef tenderloin, tomatoes, onions, and aji amarillo, served with french fries and rice.',
        ingredients: [
            { amount: '600g', item: 'Beef tenderloin, cut into strips' },
            { amount: '2', item: 'Red onions, cut into wedges' },
            { amount: '3', item: 'Tomatoes, cut into wedges' },
            { amount: '1', item: 'Aji amarillo pepper, sliced' },
            { amount: '3 tbsp', item: 'Soy sauce' },
            { amount: '2 tbsp', item: 'Red wine vinegar' },
            { amount: '300g', item: 'French fries, freshly fried' },
            { amount: '400g', item: 'Steamed white rice' },
            { amount: '3 cloves', item: 'Garlic, minced' },
            { amount: '1/4 cup', item: 'Fresh cilantro' },
            { amount: '2 tbsp', item: 'Vegetable oil' }
        ],
        steps: [
            'Season beef strips with salt and pepper. Heat oil in a very hot wok or skillet.',
            'Sear beef in batches for 1-2 minutes per batch — you want deep color, not steaming. Set aside.',
            'In the same hot wok, stir-fry onion wedges for 2 minutes until slightly charred.',
            'Add garlic and aji amarillo, cook 30 seconds. Add tomato wedges and toss for 1 minute.',
            'Return beef to the wok. Add soy sauce and red wine vinegar. Toss everything together over high heat for 1 minute.',
            'Fold in freshly fried french fries and most of the cilantro.',
            'Serve immediately alongside steamed white rice, garnished with remaining cilantro.',
            'The fries should be partially in the stir-fry — absorbing the sauce while staying slightly crispy.'
        ],
        nutrition: { calories: 520, protein: '36g', carbs: '38g', fat: '24g', fiber: '4g' },
        chefTips: [
            'This dish is Chifa — Peruvian-Chinese fusion — so wok technique and high heat are essential.',
            'Don\'t crowd the wok — cook beef in small batches for proper searing.',
            'The french fries mixed into the stir-fry are not optional — they\'re the soul of the dish.'
        ],
        tags: ['stir-fry', 'peruvian', 'beef', 'fusion']
    },

    // ── GREECE ──
    {
        title: 'Traditional Moussaka',
        slug: 'traditional-moussaka',
        country: 'Greece',
        cuisine: 'Greek',
        mealType: 'Dinner',
        difficulty: 'Advanced',
        prepTime: 40,
        cookTime: 60,
        servings: 8,
        dietary: [],
        image: 'photo-1585937421612-70a008356fbe',
        description: 'The crown jewel of Greek cuisine — layers of silky eggplant, seasoned lamb, and golden béchamel baked to perfection.',
        ingredients: [
            { amount: '3 large', item: 'Eggplants, sliced 1cm thick' },
            { amount: '500g', item: 'Ground lamb' },
            { amount: '1 large', item: 'Onion, diced' },
            { amount: '3 cloves', item: 'Garlic, minced' },
            { amount: '400g', item: 'Canned tomatoes' },
            { amount: '2 tbsp', item: 'Tomato paste' },
            { amount: '1 tsp', item: 'Cinnamon' },
            { amount: '1/2 tsp', item: 'Allspice' },
            { amount: '120ml', item: 'Red wine' },
            { amount: '60g', item: 'Butter' },
            { amount: '60g', item: 'Flour' },
            { amount: '600ml', item: 'Warm milk' },
            { amount: '2', item: 'Egg yolks' },
            { amount: '100g', item: 'Kefalotyri or Parmesan, grated' },
            { amount: '1/4 tsp', item: 'Nutmeg' }
        ],
        steps: [
            'Salt eggplant slices and let them sit for 30 minutes to draw out moisture. Pat dry and brush with olive oil.',
            'Grill or bake eggplant slices at 200°C (400°F) for 15 minutes until golden and tender.',
            'For the meat sauce: brown lamb in a pot, then add onion and garlic. Cook until soft.',
            'Add wine, tomatoes, tomato paste, cinnamon, and allspice. Simmer for 20 minutes until thick.',
            'For béchamel: melt butter, whisk in flour, cook 2 minutes. Gradually add warm milk, whisking constantly. Cook until thick.',
            'Remove from heat, stir in egg yolks, nutmeg, and half the cheese.',
            'Layer in a deep baking dish: eggplant → meat sauce → eggplant → meat sauce → béchamel → remaining cheese.',
            'Bake at 180°C (350°F) for 45 minutes until the top is deeply golden. Let rest 20 minutes before cutting.'
        ],
        nutrition: { calories: 420, protein: '24g', carbs: '22g', fat: '26g', fiber: '5g' },
        chefTips: [
            'Salting the eggplant removes bitterness and excess moisture — don\'t skip this step.',
            'The 20-minute rest after baking is crucial — it allows the layers to set for clean slicing.',
            'Use a combination of lamb and beef for a lighter version.'
        ],
        tags: ['greek', 'baked', 'eggplant', 'classic']
    },
    {
        title: 'Greek Salad (Horiatiki)',
        slug: 'greek-salad-horiatiki',
        country: 'Greece',
        cuisine: 'Greek',
        mealType: 'Lunch',
        difficulty: 'Easy',
        prepTime: 15,
        cookTime: 0,
        servings: 4,
        dietary: ['Vegetarian', 'Gluten-Free'],
        image: 'photo-1540189549336-e6e99c3679fe',
        description: 'A true Horiatiki — chunky tomatoes, cucumbers, bell peppers, red onion, Kalamata olives, and a generous slab of creamy feta dressed in olive oil.',
        ingredients: [
            { amount: '4 large', item: 'Ripe tomatoes, cut in chunks' },
            { amount: '1', item: 'Cucumber, chunked' },
            { amount: '1', item: 'Green bell pepper, chunked' },
            { amount: '1/2', item: 'Red onion, thinly sliced' },
            { amount: '200g', item: 'Feta cheese (block)' },
            { amount: '100g', item: 'Kalamata olives' },
            { amount: '4 tbsp', item: 'Extra virgin olive oil' },
            { amount: '1 tbsp', item: 'Red wine vinegar' },
            { amount: '1 tsp', item: 'Dried oregano' },
            { amount: 'To taste', item: 'Sea salt' }
        ],
        steps: [
            'Cut tomatoes into large, rustic chunks. Cut cucumber into thick half-moons.',
            'Slice green bell pepper into rings or chunks. Thinly slice the red onion.',
            'Combine all vegetables in a large bowl or platter.',
            'Add Kalamata olives. Place the whole block of feta on top — do not crumble it.',
            'Drizzle generously with extra virgin olive oil and red wine vinegar.',
            'Sprinkle with dried oregano and sea salt.',
            'Serve immediately with crusty bread to soak up the juices. Each person breaks off their own feta.'
        ],
        nutrition: { calories: 260, protein: '10g', carbs: '12g', fat: '20g', fiber: '3g' },
        chefTips: [
            'A true Greek salad has no lettuce — it\'s all about the chunky vegetables.',
            'The feta should be a whole block, not crumbled. Each person breaks off their portion.',
            'Use the best quality extra virgin olive oil you can find — it makes all the difference.'
        ],
        tags: ['salad', 'greek', 'vegetarian', 'fresh']
    },

    // ── SOUTH KOREA ──
    {
        title: 'Bibimbap',
        slug: 'bibimbap',
        country: 'South Korea',
        cuisine: 'Korean',
        mealType: 'Dinner',
        difficulty: 'Medium',
        prepTime: 30,
        cookTime: 20,
        servings: 4,
        dietary: [],
        image: 'photo-1553163147-622ab57be1c7',
        description: 'Korea\'s iconic mixed rice bowl — a rainbow of seasoned vegetables, gochujang sauce, a runny egg, and optional bulgogi over sizzling rice.',
        ingredients: [
            { amount: '400g', item: 'Steamed short-grain rice' },
            { amount: '200g', item: 'Beef bulgogi (thinly sliced)' },
            { amount: '100g', item: 'Spinach, blanched and seasoned' },
            { amount: '1', item: 'Carrot, julienned and sautéed' },
            { amount: '100g', item: 'Bean sprouts, blanched' },
            { amount: '1', item: 'Zucchini, julienned and sautéed' },
            { amount: '100g', item: 'Shiitake mushrooms, sliced and sautéed' },
            { amount: '4', item: 'Eggs (for sunny-side up)' },
            { amount: '4 tbsp', item: 'Gochujang (Korean chili paste)' },
            { amount: '2 tbsp', item: 'Sesame oil' },
            { amount: '1 tbsp', item: 'Soy sauce' },
            { amount: '1 tbsp', item: 'Sesame seeds' },
            { amount: '100g', item: 'Kimchi' }
        ],
        steps: [
            'Prepare each vegetable topping separately: blanch spinach and bean sprouts, sauté carrots, zucchini, and mushrooms with a touch of sesame oil and salt.',
            'Marinate beef in soy sauce, sesame oil, garlic, sugar, and pepper. Sauté until caramelized.',
            'Make the bibimbap sauce: mix gochujang with sesame oil, a little sugar, and rice vinegar.',
            'For dolsot (hot stone bowl) style: heat stone bowls with sesame oil until very hot. Add rice and press down.',
            'Arrange all toppings artfully in sections over the rice — the visual presentation is part of the experience.',
            'Place a sunny-side up egg in the center. Add kimchi on the side.',
            'Drizzle with gochujang sauce and sesame oil.',
            'Mix everything together vigorously before eating. The crispy rice on the bottom of the stone bowl (nurungji) is the best part.'
        ],
        nutrition: { calories: 520, protein: '28g', carbs: '58g', fat: '18g', fiber: '5g' },
        chefTips: [
            'Season each vegetable separately for the best flavor in every bite.',
            'The stone bowl creates a crispy rice crust (nurungji) — it\'s the soul of dolsot bibimbap.',
            'Mix everything together just before eating — that\'s the whole point of bibimbap ("mixed rice").'
        ],
        tags: ['rice', 'korean', 'mixed-bowl', 'colorful']
    },
    {
        title: 'Korean Fried Chicken',
        slug: 'korean-fried-chicken',
        country: 'South Korea',
        cuisine: 'Korean',
        mealType: 'Dinner',
        difficulty: 'Medium',
        prepTime: 20,
        cookTime: 25,
        servings: 4,
        dietary: [],
        image: 'photo-1575932444877-5106bee2a599',
        description: 'Shatteringly crispy double-fried chicken coated in a sticky, sweet, spicy gochujang glaze — impossibly crunchy on the outside, juicy within.',
        ingredients: [
            { amount: '1 kg', item: 'Chicken wings and drumettes' },
            { amount: '100g', item: 'Cornstarch' },
            { amount: '50g', item: 'Rice flour' },
            { amount: '1 tsp', item: 'Baking powder' },
            { amount: '3 tbsp', item: 'Gochujang' },
            { amount: '3 tbsp', item: 'Honey' },
            { amount: '2 tbsp', item: 'Soy sauce' },
            { amount: '2 tbsp', item: 'Rice vinegar' },
            { amount: '2 cloves', item: 'Garlic, minced' },
            { amount: '1 tbsp', item: 'Ginger, grated' },
            { amount: '1 tbsp', item: 'Sesame oil' },
            { amount: '1 tbsp', item: 'Sesame seeds' },
            { amount: '2 stalks', item: 'Green onions, sliced' }
        ],
        steps: [
            'Pat chicken pieces completely dry. Season with salt and pepper.',
            'Mix cornstarch, rice flour, and baking powder. Toss chicken in the mixture until evenly coated.',
            'Heat oil to 160°C (320°F). Fry chicken in batches for 8 minutes until pale golden. Remove and rest 10 minutes.',
            'Increase oil to 190°C (375°F). Fry chicken a second time for 3-4 minutes until deeply golden and shatteringly crispy.',
            'For the glaze: combine gochujang, honey, soy sauce, rice vinegar, garlic, ginger, and sesame oil in a saucepan. Simmer until slightly thickened.',
            'Toss the hot fried chicken in the glaze until every piece is glossy and coated.',
            'Garnish with sesame seeds and sliced green onions.',
            'Serve immediately with pickled radish (danmuji) on the side. Best enjoyed with an ice-cold beer.'
        ],
        nutrition: { calories: 480, protein: '32g', carbs: '28g', fat: '26g', fiber: '1g' },
        chefTips: [
            'Double frying is the secret — the first fry cooks through, the second creates the crunch.',
            'The rest between fries lets moisture come to the surface, ensuring the second fry gets extra crispy.',
            'Toss in the glaze right before serving to keep maximum crunch.'
        ],
        tags: ['fried-chicken', 'korean', 'spicy', 'crispy']
    },

    // ── CHINA ──
    {
        title: 'Kung Pao Chicken',
        slug: 'kung-pao-chicken',
        country: 'China',
        cuisine: 'Chinese',
        mealType: 'Dinner',
        difficulty: 'Easy',
        prepTime: 15,
        cookTime: 10,
        servings: 4,
        dietary: [],
        image: 'photo-1525755662778-989d0524087e',
        description: 'Sichuan\'s legendary wok-fired dish — tender chicken with roasted peanuts, dried chilies, and Sichuan peppercorns in a glossy savory-sweet sauce.',
        ingredients: [
            { amount: '500g', item: 'Chicken thighs, diced' },
            { amount: '1/2 cup', item: 'Roasted peanuts' },
            { amount: '8-10', item: 'Dried red chilies' },
            { amount: '1 tsp', item: 'Sichuan peppercorns' },
            { amount: '3 stalks', item: 'Green onions, cut into 2cm pieces' },
            { amount: '3 cloves', item: 'Garlic, minced' },
            { amount: '1 thumb', item: 'Ginger, minced' },
            { amount: '2 tbsp', item: 'Soy sauce' },
            { amount: '1 tbsp', item: 'Dark soy sauce' },
            { amount: '2 tbsp', item: 'Chinese black vinegar' },
            { amount: '1 tbsp', item: 'Sugar' },
            { amount: '1 tbsp', item: 'Cornstarch (for slurry)' },
            { amount: '2 tbsp', item: 'Shaoxing wine' }
        ],
        steps: [
            'Marinate diced chicken with 1 tbsp soy sauce, Shaoxing wine, and a pinch of cornstarch for 15 minutes.',
            'Mix the sauce: combine remaining soy sauce, dark soy sauce, black vinegar, sugar, and cornstarch slurry.',
            'Heat wok until smoking. Add oil and fry dried chilies and Sichuan peppercorns until fragrant (about 15 seconds — don\'t burn).',
            'Add chicken and stir-fry over high heat for 3-4 minutes until golden and cooked through.',
            'Add garlic and ginger, toss for 30 seconds.',
            'Pour in the sauce mixture. Stir rapidly until the sauce thickens and glazes the chicken.',
            'Toss in roasted peanuts and green onions. Stir for 30 seconds.',
            'Serve immediately over steamed rice. The dish should be glossy, slightly sticky, and intensely flavorful.'
        ],
        nutrition: { calories: 380, protein: '30g', carbs: '18g', fat: '20g', fiber: '2g' },
        chefTips: [
            'Don\'t eat the whole dried chilies — they\'re for flavor and aroma, not direct consumption.',
            'Sichuan peppercorns create a unique numbing sensation (ma la) that\'s essential to the dish.',
            'Chinese black vinegar adds a complex, malty tang that rice vinegar can\'t replicate.'
        ],
        tags: ['stir-fry', 'chinese', 'spicy', 'sichuan']
    },
    {
        title: 'Mapo Tofu',
        slug: 'mapo-tofu',
        country: 'China',
        cuisine: 'Chinese',
        mealType: 'Dinner',
        difficulty: 'Easy',
        prepTime: 10,
        cookTime: 15,
        servings: 4,
        dietary: [],
        image: 'photo-1582452919408-aca3c85c8250',
        description: 'The iconic Sichuan dish — silky soft tofu in a fiery, numbing sauce of doubanjiang, Sichuan peppercorns, and minced pork.',
        ingredients: [
            { amount: '400g', item: 'Soft (silken) tofu, cubed' },
            { amount: '150g', item: 'Ground pork' },
            { amount: '2 tbsp', item: 'Doubanjiang (chili bean paste)' },
            { amount: '1 tbsp', item: 'Fermented black beans' },
            { amount: '1 tsp', item: 'Sichuan peppercorns, ground' },
            { amount: '3 cloves', item: 'Garlic, minced' },
            { amount: '1 tbsp', item: 'Ginger, minced' },
            { amount: '200ml', item: 'Chicken stock' },
            { amount: '1 tbsp', item: 'Soy sauce' },
            { amount: '1 tbsp', item: 'Cornstarch (slurry)' },
            { amount: '2 stalks', item: 'Green onions, sliced' },
            { amount: '1 tsp', item: 'Sesame oil' }
        ],
        steps: [
            'Gently poach tofu cubes in salted water for 2 minutes to firm them up. Drain carefully.',
            'Heat oil in a wok. Brown ground pork, breaking it into small bits, until crispy.',
            'Push pork to the side. Add doubanjiang and fermented black beans. Fry for 1 minute until the oil turns red.',
            'Add garlic and ginger, cook 30 seconds. Pour in chicken stock and soy sauce.',
            'Gently slide in the poached tofu. Simmer for 5 minutes, gently stirring occasionally.',
            'Add cornstarch slurry and stir gently until the sauce thickens and coats the tofu.',
            'Finish with ground Sichuan peppercorn, sesame oil, and sliced green onions.',
            'Serve immediately over steamed rice. The tofu should be silky and barely holding together.'
        ],
        nutrition: { calories: 280, protein: '20g', carbs: '10g', fat: '18g', fiber: '2g' },
        chefTips: [
            'Handle the tofu very gently — it should be soft and silky, not broken into pieces.',
            'Doubanjiang (Pixian brand) is the key ingredient — there\'s no substitute.',
            'Add more Sichuan peppercorn at the end for an extra numbing kick.'
        ],
        tags: ['tofu', 'chinese', 'sichuan', 'spicy']
    },

    // ── TURKEY ──
    {
        title: 'Adana Kebab',
        slug: 'adana-kebab',
        country: 'Turkey',
        cuisine: 'Turkish',
        mealType: 'Dinner',
        difficulty: 'Medium',
        prepTime: 20,
        cookTime: 15,
        servings: 4,
        dietary: ['Gluten-Free'],
        image: 'photo-1599487488170-d11ec9c172f0',
        description: 'Spiced hand-minced lamb kebabs from Adana — grilled over charcoal until charred outside and juicy within, served with warm flatbread and grilled vegetables.',
        ingredients: [
            { amount: '700g', item: 'Ground lamb (fatty cut)' },
            { amount: '1', item: 'Onion, very finely grated' },
            { amount: '2 tbsp', item: 'Turkish pepper flakes (pul biber)' },
            { amount: '1 tsp', item: 'Cumin' },
            { amount: '1 tsp', item: 'Sumac' },
            { amount: '1/2 tsp', item: 'Black pepper' },
            { amount: '3 cloves', item: 'Garlic, minced' },
            { amount: '1/4 cup', item: 'Fresh parsley, chopped' },
            { amount: '4', item: 'Turkish flatbreads (pide or lavash)' },
            { amount: '4', item: 'Grilled tomatoes' },
            { amount: '4', item: 'Grilled long green peppers' },
            { amount: '1/2 cup', item: 'Sumac onions (onion + sumac + parsley)' }
        ],
        steps: [
            'Squeeze excess moisture from grated onion. Mix lamb with onion, pepper flakes, cumin, sumac, garlic, and parsley.',
            'Knead the mixture vigorously for 5 minutes — this develops the proteins and helps the meat stick to the skewers.',
            'Refrigerate for at least 1 hour to let flavors meld.',
            'Mold the meat onto wide, flat metal skewers, pressing firmly into elongated shapes.',
            'Grill over hot charcoal (or a very hot grill) for 12-15 minutes, turning every 3-4 minutes.',
            'Grill tomatoes and long green peppers alongside until charred.',
            'Make sumac onions: toss sliced onion with sumac, lemon juice, and parsley.',
            'Serve kebabs on warm flatbread with grilled vegetables, sumac onions, and a squeeze of lemon.'
        ],
        nutrition: { calories: 420, protein: '30g', carbs: '18g', fat: '26g', fiber: '2g' },
        chefTips: [
            'The key to Adana kebab is using fatty lamb — lean meat will dry out.',
            'Kneading the meat develops myosin, which acts as a natural binder for the skewers.',
            'Pul biber (Turkish red pepper flakes) is milder and more flavorful than regular chili flakes.'
        ],
        tags: ['kebab', 'turkish', 'grilled', 'lamb']
    },
    {
        title: 'Baklava',
        slug: 'baklava',
        country: 'Turkey',
        cuisine: 'Turkish',
        mealType: 'Desserts',
        difficulty: 'Advanced',
        prepTime: 40,
        cookTime: 45,
        servings: 20,
        dietary: ['Vegetarian'],
        image: 'photo-1519676867240-f03562e64548',
        description: 'Layer upon layer of paper-thin phyllo, butter, and finely chopped pistachios, soaked in fragrant sugar syrup — Turkey\'s most legendary sweet.',
        ingredients: [
            { amount: '500g', item: 'Phyllo dough (about 30 sheets)' },
            { amount: '300g', item: 'Pistachios, finely chopped' },
            { amount: '250g', item: 'Unsalted butter, melted' },
            { amount: '400g', item: 'Sugar' },
            { amount: '300ml', item: 'Water' },
            { amount: '1 tbsp', item: 'Lemon juice' },
            { amount: '1 tbsp', item: 'Rose water' },
            { amount: '1 tsp', item: 'Cinnamon (optional)' }
        ],
        steps: [
            'Make syrup first: boil sugar, water, and lemon juice until slightly thickened (about 10 minutes). Add rose water. Cool completely — this must be cold.',
            'Preheat oven to 170°C (340°F). Brush a baking pan generously with butter.',
            'Layer 10 sheets of phyllo, brushing each generously with melted butter.',
            'Spread half the chopped pistachios evenly over the phyllo.',
            'Layer 10 more sheets with butter, then add remaining pistachios.',
            'Layer the final 10 sheets, each brushed with butter. Brush the top layer extra generously.',
            'Using a sharp knife, cut into diamond shapes all the way through the layers before baking.',
            'Bake for 40-45 minutes until deeply golden and crispy. Immediately pour cold syrup over the hot baklava. Let it absorb for at least 4 hours.'
        ],
        nutrition: { calories: 280, protein: '5g', carbs: '28g', fat: '18g', fiber: '2g' },
        chefTips: [
            'The cardinal rule: hot baklava, cold syrup. Or cold baklava, hot syrup. Never both the same temperature.',
            'Cut before baking — cutting after will shatter the delicate layers.',
            'Turkish baklava uses pistachios, not walnuts — that\'s the Greek variation.'
        ],
        tags: ['dessert', 'turkish', 'pastry', 'pistachio']
    },

    // ── ADDITIONAL QUICK RECIPES ──
    {
        title: 'Japanese Gyoza',
        slug: 'japanese-gyoza',
        country: 'Japan',
        cuisine: 'Japanese',
        mealType: 'Snacks',
        difficulty: 'Medium',
        prepTime: 30,
        cookTime: 10,
        servings: 4,
        dietary: [],
        image: 'photo-1529692236671-f1f6cf9683ba',
        description: 'Crispy-bottomed pan-fried dumplings filled with seasoned pork, cabbage, ginger, and garlic — irresistibly addictive Japanese comfort food.',
        ingredients: [
            { amount: '300g', item: 'Ground pork' },
            { amount: '200g', item: 'Napa cabbage, finely chopped' },
            { amount: '2 stalks', item: 'Green onions, minced' },
            { amount: '2 cloves', item: 'Garlic, minced' },
            { amount: '1 tbsp', item: 'Ginger, grated' },
            { amount: '1 tbsp', item: 'Soy sauce' },
            { amount: '1 tsp', item: 'Sesame oil' },
            { amount: '30', item: 'Gyoza wrappers' },
            { amount: '2 tbsp', item: 'Vegetable oil' }
        ],
        steps: [
            'Salt the chopped cabbage and let sit 10 minutes. Squeeze out all excess moisture.',
            'Mix pork, cabbage, green onions, garlic, ginger, soy sauce, and sesame oil.',
            'Place a tablespoon of filling in the center of each wrapper. Wet the edges and fold into pleated crescents.',
            'Heat oil in a non-stick pan. Place gyoza flat-side down and cook until the bottoms are golden brown.',
            'Add 60ml water and immediately cover. Steam for 4 minutes.',
            'Remove lid and let water evaporate completely. The bottoms will crisp up again.',
            'Serve with dipping sauce: soy sauce, rice vinegar, chili oil, and sesame seeds.'
        ],
        nutrition: { calories: 320, protein: '18g', carbs: '28g', fat: '15g', fiber: '2g' },
        chefTips: [
            'Squeeze every drop of water from the cabbage — wet filling makes soggy gyoza.',
            'The steam-then-crisp technique creates the signature crispy bottom and tender top.',
            'Freeze uncooked gyoza on a tray before bagging — they cook from frozen perfectly.'
        ],
        tags: ['dumplings', 'japanese', 'fried', 'snack']
    },
    {
        title: 'Greek Spanakopita',
        slug: 'spanakopita',
        country: 'Greece',
        cuisine: 'Greek',
        mealType: 'Lunch',
        difficulty: 'Medium',
        prepTime: 25,
        cookTime: 40,
        servings: 8,
        dietary: ['Vegetarian'],
        image: 'photo-1601050690117-94f5f5d087ff',
        description: 'Flaky, golden phyllo pastry filled with a luscious mixture of spinach, feta cheese, dill, and scallions — Greek bakery perfection.',
        ingredients: [
            { amount: '500g', item: 'Fresh spinach, chopped' },
            { amount: '250g', item: 'Feta cheese, crumbled' },
            { amount: '3', item: 'Eggs, beaten' },
            { amount: '1 bunch', item: 'Dill, chopped' },
            { amount: '6', item: 'Scallions, sliced' },
            { amount: '12 sheets', item: 'Phyllo dough' },
            { amount: '120g', item: 'Butter, melted' },
            { amount: '1/4 tsp', item: 'Nutmeg' }
        ],
        steps: [
            'Wilt spinach in a pan, cool, and squeeze out all excess moisture.',
            'Mix spinach with crumbled feta, eggs, dill, scallions, and nutmeg. Season with pepper (the feta provides salt).',
            'Brush a baking dish with butter. Layer 6 sheets of phyllo, brushing each with melted butter.',
            'Spread the spinach-feta filling evenly over the phyllo.',
            'Top with remaining 6 sheets of phyllo, each brushed with butter.',
            'Score the top layers into squares or diamonds before baking.',
            'Bake at 180°C (350°F) for 35-40 minutes until deeply golden and crispy.',
            'Let cool for 10 minutes before cutting. Serve warm or at room temperature.'
        ],
        nutrition: { calories: 290, protein: '12g', carbs: '18g', fat: '20g', fiber: '3g' },
        chefTips: [
            'Squeezing every drop of moisture from the spinach is the key to crispy spanakopita.',
            'Work quickly with phyllo and keep unused sheets under a damp towel to prevent drying.',
            'Room temperature spanakopita is actually the traditional way to eat it in Greece.'
        ],
        tags: ['pastry', 'greek', 'vegetarian', 'spinach']
    },
    {
        title: 'Thai Mango Sticky Rice',
        slug: 'thai-mango-sticky-rice',
        country: 'Thailand',
        cuisine: 'Thai',
        mealType: 'Desserts',
        difficulty: 'Easy',
        prepTime: 15,
        cookTime: 25,
        servings: 4,
        dietary: ['Vegan', 'Gluten-Free'],
        image: 'photo-1621293954908-907159247fc8',
        description: 'Thailand\'s most beloved dessert — sweet coconut-infused sticky rice paired with perfectly ripe mango slices and a drizzle of coconut cream.',
        ingredients: [
            { amount: '300g', item: 'Thai sticky (glutinous) rice' },
            { amount: '400ml', item: 'Coconut milk' },
            { amount: '100g', item: 'Sugar' },
            { amount: '1/2 tsp', item: 'Salt' },
            { amount: '2', item: 'Ripe mangoes, sliced' },
            { amount: '2 tbsp', item: 'Toasted sesame seeds or mung beans' },
            { amount: '1 tbsp', item: 'Coconut cream (thick part)' }
        ],
        steps: [
            'Soak sticky rice in water for at least 4 hours, ideally overnight.',
            'Steam the rice in a steamer basket lined with cheesecloth for 20-25 minutes until translucent and sticky.',
            'While rice steams, warm coconut milk with sugar and salt until dissolved. Do not boil.',
            'Pour about 2/3 of the sweetened coconut milk over the hot rice. Stir and let it absorb for 15 minutes.',
            'Slice ripe mangoes into elegant fan shapes.',
            'Serve sticky rice on plates, arrange mango alongside.',
            'Drizzle with remaining coconut milk and a spoonful of thick coconut cream.',
            'Sprinkle with toasted sesame seeds or mung beans for crunch.'
        ],
        nutrition: { calories: 380, protein: '5g', carbs: '62g', fat: '14g', fiber: '2g' },
        chefTips: [
            'The rice must soak — there\'s no shortcut. Unsoaked sticky rice will be hard and chewy.',
            'Use Thai Nam Doc Mai mangoes if available — they\'re sweeter and more fragrant.',
            'The rice should be warm and the mango should be cold for the best contrast.'
        ],
        tags: ['dessert', 'thai', 'mango', 'vegan']
    },
    {
        title: 'Indian Masala Chai',
        slug: 'masala-chai',
        country: 'India',
        cuisine: 'Indian',
        mealType: 'Beverages',
        difficulty: 'Easy',
        prepTime: 5,
        cookTime: 10,
        servings: 2,
        dietary: ['Vegetarian', 'Gluten-Free'],
        image: 'photo-1571934811356-5cc061b6211f',
        description: 'Authentic spiced Indian tea — strong black tea simmered with cardamom, cinnamon, ginger, cloves, and whole milk for a warming, aromatic brew.',
        ingredients: [
            { amount: '2 cups', item: 'Water' },
            { amount: '1 cup', item: 'Whole milk' },
            { amount: '2 tbsp', item: 'Loose black tea (CTC Assam)' },
            { amount: '4', item: 'Green cardamom pods, crushed' },
            { amount: '1 inch', item: 'Cinnamon stick' },
            { amount: '3 slices', item: 'Fresh ginger' },
            { amount: '3', item: 'Whole cloves' },
            { amount: '2-3 tbsp', item: 'Sugar (to taste)' }
        ],
        steps: [
            'Crush cardamom pods and cloves lightly in a mortar or with the back of a knife.',
            'Add water and all spices to a saucepan. Bring to a rolling boil.',
            'Add tea leaves and boil for 2-3 minutes until the water turns dark.',
            'Add milk and sugar. Bring to a boil again, watching carefully as it will rise quickly.',
            'Let it boil and rise 2-3 times, reducing heat each time it rises. This develops the creamy texture.',
            'Strain through a fine mesh strainer into cups.',
            'Serve piping hot — chai should be sipped slowly and savored.'
        ],
        nutrition: { calories: 90, protein: '3g', carbs: '14g', fat: '3g', fiber: '0g' },
        chefTips: [
            'Boiling the tea and milk together is essential — adding milk to brewed tea is NOT chai.',
            'CTC Assam tea is ideal — it\'s strong enough to stand up to the milk and spices.',
            'The "rise and reduce" technique extracts maximum flavor and creates a creamy body.'
        ],
        tags: ['beverage', 'indian', 'tea', 'spiced']
    },
    {
        title: 'Mexican Churros',
        slug: 'mexican-churros',
        country: 'Mexico',
        cuisine: 'Mexican',
        mealType: 'Desserts',
        difficulty: 'Medium',
        prepTime: 15,
        cookTime: 15,
        servings: 6,
        dietary: ['Vegetarian'],
        image: 'photo-1624371414361-092e52f6f485',
        description: 'Crispy, golden churros rolled in cinnamon sugar — the ultimate Mexican street dessert, best served with rich chocolate dipping sauce.',
        ingredients: [
            { amount: '250ml', item: 'Water' },
            { amount: '60g', item: 'Butter' },
            { amount: '1 tbsp', item: 'Sugar' },
            { amount: '1/4 tsp', item: 'Salt' },
            { amount: '150g', item: 'Plain flour' },
            { amount: '2', item: 'Eggs' },
            { amount: '1 tsp', item: 'Vanilla extract' },
            { amount: '100g', item: 'Sugar (for coating)' },
            { amount: '2 tsp', item: 'Cinnamon' },
            { amount: '200g', item: 'Dark chocolate' },
            { amount: '120ml', item: 'Heavy cream' }
        ],
        steps: [
            'Heat water, butter, sugar, and salt in a saucepan until the butter melts and it comes to a boil.',
            'Remove from heat and stir in flour all at once. Mix vigorously until a smooth dough forms and pulls away from the sides.',
            'Let cool slightly, then beat in eggs one at a time. Add vanilla. The dough should be smooth and pipeable.',
            'Transfer dough to a piping bag fitted with a large star tip.',
            'Heat oil to 180°C (350°F). Pipe 15cm lengths of dough directly into the oil, cutting with scissors.',
            'Fry for 3-4 minutes, turning once, until deep golden brown and cooked through.',
            'Mix sugar and cinnamon. Roll hot churros in the cinnamon-sugar mixture immediately.',
            'For dipping sauce: heat cream, pour over chopped chocolate, and stir until smooth. Serve warm alongside churros.'
        ],
        nutrition: { calories: 310, protein: '5g', carbs: '38g', fat: '16g', fiber: '2g' },
        chefTips: [
            'The star tip is essential — it creates the ridges that hold more cinnamon sugar.',
            'Fry at the right temperature — too hot and they\'ll be raw inside, too cool and they\'ll be greasy.',
            'Roll in cinnamon sugar while still hot so it sticks properly.'
        ],
        tags: ['dessert', 'mexican', 'fried', 'sweet']
    },
    {
        title: 'Chinese Dan Dan Noodles',
        slug: 'dan-dan-noodles',
        country: 'China',
        cuisine: 'Chinese',
        mealType: 'Lunch',
        difficulty: 'Easy',
        prepTime: 10,
        cookTime: 15,
        servings: 4,
        dietary: [],
        image: 'photo-1569718212165-3a8278d5f624',
        description: 'Sichuan street food classic — springy wheat noodles in a spicy, numbing sauce with seasoned pork, preserved vegetables, and roasted peanuts.',
        ingredients: [
            { amount: '400g', item: 'Chinese wheat noodles' },
            { amount: '200g', item: 'Ground pork' },
            { amount: '2 tbsp', item: 'Ya cai (preserved mustard greens)' },
            { amount: '3 tbsp', item: 'Chinese sesame paste (or tahini)' },
            { amount: '2 tbsp', item: 'Chili oil with sediment' },
            { amount: '2 tbsp', item: 'Soy sauce' },
            { amount: '1 tbsp', item: 'Chinese black vinegar' },
            { amount: '1 tsp', item: 'Sichuan peppercorn oil' },
            { amount: '2 cloves', item: 'Garlic, minced' },
            { amount: '1 tbsp', item: 'Shaoxing wine' },
            { amount: '2 tbsp', item: 'Roasted peanuts, crushed' },
            { amount: '2 stalks', item: 'Green onions, sliced' }
        ],
        steps: [
            'Brown ground pork in a wok until crispy. Add ya cai and Shaoxing wine, cook 2 more minutes. Set aside.',
            'Mix the sauce in each bowl: sesame paste, chili oil, soy sauce, black vinegar, Sichuan peppercorn oil, and minced garlic.',
            'Cook noodles according to package directions. Reserve some cooking water.',
            'Add a splash of noodle cooking water to each sauce bowl and stir to create a smooth, coating consistency.',
            'Drain noodles and divide among bowls, tossing with the sauce.',
            'Top each bowl with seasoned pork, crushed peanuts, and sliced green onions.',
            'Mix everything together before eating — the magic is in the combination.'
        ],
        nutrition: { calories: 480, protein: '22g', carbs: '52g', fat: '20g', fiber: '3g' },
        chefTips: [
            'The sauce is mixed in the bowl, not cooked — the hot noodle water activates it.',
            'Ya cai (preserved mustard greens) adds an umami depth that\'s essential.',
            'Adjust chili oil and Sichuan peppercorn oil to your heat preference.'
        ],
        tags: ['noodles', 'chinese', 'sichuan', 'street-food']
    },
    {
        title: 'Turkish Eggs (Cilbir)',
        slug: 'turkish-eggs-cilbir',
        country: 'Turkey',
        cuisine: 'Turkish',
        mealType: 'Breakfast',
        difficulty: 'Easy',
        prepTime: 5,
        cookTime: 10,
        servings: 2,
        dietary: ['Vegetarian', 'Gluten-Free'],
        image: 'photo-1525351484163-7529414344d8',
        description: 'An Ottoman breakfast masterpiece — perfectly poached eggs nestled in garlicky yogurt, drizzled with sizzling Aleppo pepper butter.',
        ingredients: [
            { amount: '4', item: 'Eggs' },
            { amount: '300g', item: 'Greek yogurt' },
            { amount: '1 clove', item: 'Garlic, minced' },
            { amount: '40g', item: 'Butter' },
            { amount: '1 tsp', item: 'Aleppo pepper (pul biber)' },
            { amount: '1 tbsp', item: 'White vinegar (for poaching)' },
            { amount: '1 tbsp', item: 'Fresh dill' },
            { amount: 'To taste', item: 'Flaky sea salt' }
        ],
        steps: [
            'Mix yogurt with minced garlic and a pinch of salt. Let come to room temperature.',
            'Bring a pot of water to a gentle simmer. Add white vinegar.',
            'Create a gentle whirlpool and poach eggs one at a time, 2.5-3 minutes for runny yolks.',
            'Spread garlicky yogurt on warm plates.',
            'Melt butter in a small pan until foaming. Add Aleppo pepper and swirl for 30 seconds — don\'t burn it.',
            'Place poached eggs on the yogurt beds.',
            'Drizzle the sizzling pepper butter over everything.',
            'Garnish with fresh dill and flaky sea salt. Serve immediately with crusty bread.'
        ],
        nutrition: { calories: 320, protein: '18g', carbs: '6g', fat: '26g', fiber: '0g' },
        chefTips: [
            'Room temperature yogurt is essential — cold yogurt will cool the eggs too fast.',
            'The pepper butter should be sizzling when it hits the eggs — the sound and aroma are part of the experience.',
            'Use the freshest eggs possible for the best poaching results.'
        ],
        tags: ['breakfast', 'turkish', 'eggs', 'vegetarian']
    },
    {
        title: 'French Croissants',
        slug: 'french-croissants',
        country: 'France',
        cuisine: 'French',
        mealType: 'Breakfast',
        difficulty: 'Advanced',
        prepTime: 60,
        cookTime: 18,
        servings: 12,
        dietary: ['Vegetarian'],
        image: 'photo-1555507036-ab1f4038024a',
        description: 'The pinnacle of French baking — layers of buttery, flaky pastry rolled and shaped into golden crescents with a shattering crust and honeycomb interior.',
        ingredients: [
            { amount: '500g', item: 'Strong bread flour' },
            { amount: '10g', item: 'Fine salt' },
            { amount: '80g', item: 'Caster sugar' },
            { amount: '10g', item: 'Instant yeast' },
            { amount: '300ml', item: 'Whole milk, cold' },
            { amount: '280g', item: 'Unsalted butter (cold, for lamination)' },
            { amount: '1', item: 'Egg + 1 tbsp milk (egg wash)' }
        ],
        steps: [
            'Mix flour, salt, sugar, and yeast. Add cold milk and mix until a shaggy dough forms. Knead briefly — don\'t develop gluten fully. Refrigerate 1 hour.',
            'Pound cold butter between parchment into a 15x15cm square. It should be pliable but cold.',
            'Roll dough into a rectangle. Place butter in the center and fold dough over it, sealing edges — this is the "lock-in."',
            'Roll out to a long rectangle. Fold into thirds (like a letter) — this is fold 1. Refrigerate 30 minutes.',
            'Repeat rolling and folding two more times (3 folds total), chilling 30 minutes between each.',
            'Roll out to 5mm thickness. Cut into triangles. Stretch slightly and roll from base to tip.',
            'Place on parchment-lined trays. Proof at room temperature for 2 hours until doubled and jiggly.',
            'Brush with egg wash. Bake at 200°C (400°F) for 15-18 minutes until deeply golden and flaky.'
        ],
        nutrition: { calories: 290, protein: '5g', carbs: '28g', fat: '18g', fiber: '1g' },
        chefTips: [
            'Temperature control is everything — the butter and dough must stay cold during lamination.',
            'If the butter breaks through or the dough gets warm, stop and refrigerate immediately.',
            'A properly laminated croissant will have visible layers when you tear it open.'
        ],
        tags: ['breakfast', 'french', 'pastry', 'baking']
    },
    {
        title: 'Korean Japchae',
        slug: 'korean-japchae',
        country: 'South Korea',
        cuisine: 'Korean',
        mealType: 'Dinner',
        difficulty: 'Easy',
        prepTime: 20,
        cookTime: 15,
        servings: 4,
        dietary: ['Gluten-Free'],
        image: 'photo-1583224994076-3c28aa87228b',
        description: 'Glass noodles stir-fried with colorful vegetables, beef, and a savory-sweet soy-sesame sauce — a beloved Korean celebration dish.',
        ingredients: [
            { amount: '200g', item: 'Sweet potato glass noodles (dangmyeon)' },
            { amount: '150g', item: 'Beef sirloin, thinly sliced' },
            { amount: '1', item: 'Carrot, julienned' },
            { amount: '1', item: 'Red bell pepper, julienned' },
            { amount: '100g', item: 'Spinach, blanched' },
            { amount: '4', item: 'Shiitake mushrooms, sliced' },
            { amount: '1', item: 'Onion, sliced' },
            { amount: '3 tbsp', item: 'Soy sauce' },
            { amount: '2 tbsp', item: 'Sesame oil' },
            { amount: '1 tbsp', item: 'Sugar' },
            { amount: '2 cloves', item: 'Garlic, minced' },
            { amount: '1 tbsp', item: 'Sesame seeds' }
        ],
        steps: [
            'Cook glass noodles according to package directions. Drain, rinse with cold water, and cut with scissors.',
            'Marinate beef with 1 tbsp soy sauce, 1 tsp sesame oil, garlic, and sugar.',
            'Sauté each vegetable separately in a hot pan with a touch of oil: spinach, carrots, mushrooms, peppers, onion.',
            'Sear marinated beef in a very hot pan until caramelized.',
            'In a large bowl, combine noodles, all vegetables, and beef.',
            'Add remaining soy sauce, sesame oil, and sugar. Toss everything together.',
            'Sprinkle with sesame seeds and serve warm or at room temperature.',
            'Japchae is traditionally served at celebrations — it actually tastes better as it sits.'
        ],
        nutrition: { calories: 340, protein: '16g', carbs: '42g', fat: '12g', fiber: '3g' },
        chefTips: [
            'Cook each vegetable separately to maintain distinct textures and flavors.',
            'Glass noodles have a wonderful chewy texture — don\'t overcook them.',
            'This dish is great at room temperature, making it perfect for gatherings.'
        ],
        tags: ['noodles', 'korean', 'stir-fry', 'celebration']
    }
];

// ── Helper Functions ──

export function getRecipeBySlug(slug) {
    return recipes.find(r => r.slug === slug);
}

export function getRecipesByCountry(country) {
    return recipes.filter(r => r.country === country);
}

export function getRecipesByCuisine(cuisine) {
    return recipes.filter(r => r.cuisine === cuisine);
}

export function getRecipesByMealType(mealType) {
    return recipes.filter(r => r.mealType === mealType);
}

export function getRecipesByIngredient(ingredientName) {
    const q = ingredientName.toLowerCase();
    return recipes.filter(r =>
        r.ingredients.some(ing => ing.item.toLowerCase().includes(q))
    );
}

export function getTrendingRecipes(count = 8) {
    // Simulate trending by selecting a curated mix
    const trending = [
        'butter-chicken', 'pad-thai', 'classic-margherita-pizza', 'miso-ramen',
        'carne-asada-tacos', 'bibimbap', 'green-curry-chicken', 'creme-brulee'
    ];
    return trending.map(slug => getRecipeBySlug(slug)).filter(Boolean).slice(0, count);
}

export function getSeasonalRecipes(count = 6) {
    // Summer seasonal picks
    const seasonal = [
        'classic-ceviche', 'greek-salad-horiatiki', 'teriyaki-salmon-bowl',
        'carne-asada-tacos', 'thai-mango-sticky-rice', 'tom-yum-goong'
    ];
    return seasonal.map(slug => getRecipeBySlug(slug)).filter(Boolean).slice(0, count);
}

export function getRecipeCountByCountry(countryName) {
    return recipes.filter(r => r.country === countryName).length;
}

export function getAllMealTypes() {
    return [...new Set(recipes.map(r => r.mealType))];
}

export function getAllDietaryOptions() {
    const all = recipes.flatMap(r => r.dietary || []);
    return [...new Set(all)];
}
