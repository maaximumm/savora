/* ==========================================================
   RECIPE DATA
   ========================================================== */
const RECIPES = [
  {
    id: 1,
    name: "Golden Turmeric Shakshuka",
    category: "Breakfast",
    cuisine: "Indian",
    description: "Eggs poached in a spiced tomato-pepper sauce with turmeric and cumin, finished with fresh cilantro.",
    image: "https://images.unsplash.com/photo-1590412200988-a436970781fa?w=800&q=80",
    prepTime: 10,
    cookTime: 20,
    difficulty: "Easy",
    servings: 2,
    ingredients: ["2 tbsp olive oil", "1 onion, diced", "1 red bell pepper, diced", "3 cloves garlic, minced", "1 tsp turmeric", "1 tsp ground cumin", "1/2 tsp smoked paprika", "1 can (400g) crushed tomatoes", "4 large eggs", "Salt and pepper to taste", "Fresh cilantro, chopped", "Crusty bread to serve"],
    instructions: ["Heat olive oil in a wide skillet over medium heat. Add onion and pepper, cook until softened, about 6 minutes.", "Stir in garlic, turmeric, cumin, and smoked paprika. Cook for 1 minute until fragrant.", "Pour in crushed tomatoes, season with salt and pepper, and simmer for 8 minutes until slightly thickened.", "Make 4 small wells in the sauce and crack an egg into each.", "Cover and cook for 6-8 minutes until egg whites are set but yolks are still runny.", "Garnish with cilantro and serve hot with crusty bread."],
    tags: ["Vegetarian", "Quick & Easy"]
  },
  {
    id: 2,
    name: "Classic Margherita Pizza",
    category: "Dinner",
    cuisine: "Italian",
    description: "A true Neapolitan-style pizza with San Marzano tomatoes, fresh mozzarella, and basil on a blistered crust.",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&q=80",
    prepTime: 20,
    cookTime: 12,
    difficulty: "Medium",
    servings: 4,
    ingredients: ["500g pizza dough", "200g San Marzano tomatoes, crushed", "250g fresh mozzarella, torn", "Fresh basil leaves", "3 tbsp extra virgin olive oil", "1 clove garlic, minced", "Salt to taste", "Semolina for dusting"],
    instructions: ["Preheat oven to its highest setting (250°C/480°F or higher) with a pizza stone inside, for at least 45 minutes.", "Stretch the dough into a 12-inch round on a semolina-dusted peel.", "Mix crushed tomatoes with garlic and a pinch of salt, then spread thinly over the dough.", "Scatter torn mozzarella evenly across the surface.", "Slide the pizza onto the hot stone and bake for 8-12 minutes until the crust is blistered and golden.", "Remove, top with fresh basil, and drizzle with olive oil before slicing."],
    tags: ["Vegetarian"]
  },
  {
    id: 3,
    name: "Miso-Glazed Salmon Bowl",
    category: "Dinner",
    cuisine: "Asian",
    description: "Flaky salmon glazed in sweet miso, served over steamed rice with quick-pickled vegetables.",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800&q=80",
    prepTime: 15,
    cookTime: 15,
    difficulty: "Easy",
    servings: 2,
    ingredients: ["2 salmon fillets", "2 tbsp white miso paste", "1 tbsp honey", "1 tbsp rice vinegar", "1 tsp sesame oil", "1 cup steamed rice", "1 cucumber, thinly sliced", "1 carrot, julienned", "2 tbsp rice vinegar (for pickling)", "Sesame seeds and scallions to garnish"],
    instructions: ["Whisk together miso paste, honey, rice vinegar, and sesame oil to make the glaze.", "Toss cucumber and carrot with the pickling vinegar and set aside to quick-pickle.", "Brush salmon generously with the miso glaze and let marinate for 10 minutes.", "Sear salmon skin-side down in a hot pan for 4 minutes, flip, and cook 3-4 minutes more.", "Divide steamed rice between bowls and top with salmon and pickled vegetables.", "Garnish with sesame seeds and scallions before serving."],
    tags: ["High Protein", "Quick & Easy"]
  },
  {
    id: 4,
    name: "Silky Chocolate Lava Cake",
    category: "Desserts",
    cuisine: "Italian",
    description: "A rich, molten-centered chocolate cake baked in individual ramekins with a dusting of powdered sugar.",
    image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=800&q=80",
    prepTime: 15,
    cookTime: 12,
    difficulty: "Medium",
    servings: 4,
    ingredients: ["115g dark chocolate, chopped", "115g unsalted butter", "2 large eggs", "2 large egg yolks", "50g granulated sugar", "2 tbsp all-purpose flour", "Pinch of salt", "Butter and cocoa powder for ramekins", "Powdered sugar to dust"],
    instructions: ["Preheat oven to 220°C (425°F). Butter and dust four ramekins with cocoa powder.", "Melt chocolate and butter together in a double boiler until smooth.", "Whisk eggs, egg yolks, and sugar together until pale and slightly thickened.", "Fold the melted chocolate into the egg mixture, then fold in flour and salt.", "Divide batter among ramekins and bake for 11-12 minutes until the edges are set but centers are soft.", "Let rest 1 minute, then invert onto plates and dust with powdered sugar. Serve immediately."],
    tags: ["Vegetarian"]
  },
  {
    id: 5,
    name: "Punjabi Butter Chicken",
    category: "Dinner",
    cuisine: "Indian",
    description: "Tender chicken simmered in a velvety tomato-butter sauce with warm garam masala and a touch of cream.",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800&q=80",
    prepTime: 20,
    cookTime: 35,
    difficulty: "Medium",
    servings: 4,
    ingredients: ["600g boneless chicken thighs", "1 cup plain yogurt", "2 tbsp lemon juice", "2 tsp garam masala", "4 tbsp butter", "1 onion, finely chopped", "4 cloves garlic, minced", "1 tbsp ginger, grated", "400g tomato puree", "1 tsp chili powder", "1/2 cup heavy cream", "Fresh cilantro to garnish"],
    instructions: ["Marinate chicken in yogurt, lemon juice, and 1 tsp garam masala for at least 1 hour.", "Sear marinated chicken in a hot pan until browned, then set aside.", "In the same pan, melt butter and sauté onion until golden, about 8 minutes.", "Add garlic and ginger, cook 1 minute, then stir in tomato puree, chili powder, and remaining garam masala.", "Simmer sauce for 15 minutes until deepened in color, then blend until smooth if desired.", "Return chicken to the pan, stir in cream, and simmer 10 minutes until chicken is cooked through. Garnish with cilantro."],
    tags: ["High Protein"]
  },
  {
    id: 6,
    name: "Crispy Falafel Wrap",
    category: "Lunch",
    cuisine: "Indian",
    description: "Herb-packed chickpea falafel, crisp outside and fluffy inside, wrapped with tahini and pickled onions.",
    image: "https://images.unsplash.com/photo-1592415486689-125cbbfcbee2?w=800&q=80",
    prepTime: 25,
    cookTime: 10,
    difficulty: "Medium",
    servings: 3,
    ingredients: ["2 cups dried chickpeas, soaked overnight", "1 onion, roughly chopped", "4 cloves garlic", "1 cup parsley", "1 cup cilantro", "1 tsp cumin", "1 tsp coriander", "1/2 tsp baking powder", "Salt and pepper", "3 flatbreads", "1/3 cup tahini sauce", "Pickled red onions and lettuce"],
    instructions: ["Drain soaked chickpeas well and pulse in a food processor with onion, garlic, parsley, and cilantro until finely chopped but not pureed.", "Add cumin, coriander, salt, and pepper, then pulse to combine.", "Stir in baking powder just before frying. Rest the mixture in the fridge for 20 minutes.", "Form into small balls and fry in 2 inches of hot oil (175°C/350°F) for 3-4 minutes until deep golden brown.", "Drain on paper towels.", "Warm flatbreads, spread with tahini, and fill with falafel, lettuce, and pickled onions."],
    tags: ["Vegetarian"]
  },
  {
    id: 7,
    name: "Thai Green Curry",
    category: "Dinner",
    cuisine: "Asian",
    description: "Fragrant coconut curry with green chili paste, Thai basil, and your choice of chicken or vegetables.",
    image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=800&q=80",
    prepTime: 15,
    cookTime: 20,
    difficulty: "Easy",
    servings: 4,
    ingredients: ["3 tbsp green curry paste", "2 cans (400ml each) coconut milk", "500g chicken thigh, sliced", "1 eggplant, cubed", "1 red bell pepper, sliced", "2 tbsp fish sauce", "1 tbsp palm sugar", "Thai basil leaves", "2 kaffir lime leaves", "Steamed jasmine rice to serve"],
    instructions: ["Heat the thick cream from the top of one coconut milk can in a pot until it separates and turns fragrant.", "Add green curry paste and fry for 2 minutes until aromatic.", "Add chicken and cook until it turns opaque on all sides.", "Pour in remaining coconut milk, then add eggplant and bell pepper.", "Simmer for 12-15 minutes, then season with fish sauce and palm sugar.", "Stir in Thai basil and kaffir lime leaves off the heat. Serve over jasmine rice."],
    tags: ["High Protein"]
  },
  {
    id: 8,
    name: "Overnight Oats with Berries",
    category: "Breakfast",
    cuisine: "Italian",
    description: "Creamy oats soaked overnight with chia seeds, honey, and a vibrant layer of mixed berries.",
    image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=800&q=80",
    prepTime: 8,
    cookTime: 0,
    difficulty: "Easy",
    servings: 1,
    ingredients: ["1/2 cup rolled oats", "1/2 cup milk of choice", "1/4 cup Greek yogurt", "1 tbsp chia seeds", "1 tbsp honey", "1/2 tsp vanilla extract", "1/2 cup mixed berries", "1 tbsp sliced almonds"],
    instructions: ["Combine oats, milk, yogurt, chia seeds, honey, and vanilla in a jar and stir well.", "Cover and refrigerate overnight, or for at least 5 hours.", "In the morning, stir the mixture and add a splash more milk if too thick.", "Top with mixed berries and sliced almonds before serving."],
    tags: ["Vegetarian", "Quick & Easy", "High Protein"]
  },
  {
    id: 9,
    name: "Roasted Vegetable Buddha Bowl",
    category: "Lunch",
    cuisine: "Vegetarian",
    description: "A colorful bowl of roasted seasonal vegetables, quinoa, and a bright lemon-tahini dressing.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80",
    prepTime: 15,
    cookTime: 30,
    difficulty: "Easy",
    servings: 2,
    ingredients: ["1 cup quinoa, rinsed", "1 sweet potato, cubed", "1 cup broccoli florets", "1 cup chickpeas, drained", "2 tbsp olive oil", "1 tsp smoked paprika", "3 tbsp tahini", "1 lemon, juiced", "1 tbsp maple syrup", "2 tbsp water", "Salt to taste"],
    instructions: ["Preheat oven to 200°C (400°F). Toss sweet potato, broccoli, and chickpeas with olive oil, paprika, and salt.", "Roast on a sheet pan for 25-30 minutes, tossing halfway, until edges are caramelized.", "Meanwhile, cook quinoa according to package instructions.", "Whisk tahini, lemon juice, maple syrup, and water until smooth and pourable.", "Divide quinoa between bowls, top with roasted vegetables, and drizzle generously with tahini dressing."],
    tags: ["Vegetarian", "High Protein"]
  },
  {
    id: 10,
    name: "Spaghetti alla Carbonara",
    category: "Dinner",
    cuisine: "Italian",
    description: "The real Roman classic — eggs, Pecorino, guanciale, and black pepper, no cream required.",
    image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800&q=80",
    prepTime: 10,
    cookTime: 15,
    difficulty: "Medium",
    servings: 2,
    ingredients: ["200g spaghetti", "100g guanciale, diced", "2 large eggs", "2 large egg yolks", "60g Pecorino Romano, grated", "Freshly cracked black pepper", "Salt for pasta water"],
    instructions: ["Bring a large pot of well-salted water to a boil and cook spaghetti until al dente.", "Meanwhile, render guanciale in a cold pan over medium heat until crisp, about 6-8 minutes.", "Whisk eggs, egg yolks, Pecorino, and a generous amount of black pepper in a bowl.", "Reserve 1 cup of pasta water, then drain pasta and add it directly to the guanciale pan off the heat.", "Quickly pour in the egg mixture, tossing constantly, adding splashes of pasta water until glossy and creamy.", "Serve immediately with extra Pecorino and black pepper."],
    tags: ["Quick & Easy"]
  },
  {
    id: 11,
    name: "Sesame Ginger Tofu Stir-Fry",
    category: "Dinner",
    cuisine: "Asian",
    description: "Crispy tofu cubes tossed with crunchy vegetables in a glossy sesame-ginger sauce.",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&q=80",
    prepTime: 15,
    cookTime: 15,
    difficulty: "Easy",
    servings: 3,
    ingredients: ["1 block firm tofu, pressed and cubed", "2 tbsp cornstarch", "3 tbsp vegetable oil", "1 red bell pepper, sliced", "1 cup broccoli florets", "2 carrots, sliced", "3 tbsp soy sauce", "1 tbsp rice vinegar", "1 tbsp sesame oil", "1 tbsp grated ginger", "2 cloves garlic, minced", "1 tbsp honey", "Sesame seeds to garnish"],
    instructions: ["Toss tofu cubes in cornstarch until lightly coated.", "Heat 2 tbsp oil in a wok over high heat and fry tofu until golden and crisp on all sides. Remove and set aside.", "Add remaining oil and stir-fry bell pepper, broccoli, and carrots for 4-5 minutes until crisp-tender.", "Whisk soy sauce, rice vinegar, sesame oil, ginger, garlic, and honey together.", "Return tofu to the wok, pour in the sauce, and toss everything until well coated and glossy.", "Garnish with sesame seeds and serve over rice."],
    tags: ["Vegetarian", "Quick & Easy", "High Protein"]
  },
  {
    id: 12,
    name: "Lemon Ricotta Pancakes",
    category: "Breakfast",
    cuisine: "Italian",
    description: "Fluffy, tender pancakes lifted with ricotta and bright lemon zest, finished with a maple drizzle.",
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&q=80",
    prepTime: 10,
    cookTime: 15,
    difficulty: "Easy",
    servings: 3,
    ingredients: ["1 cup all-purpose flour", "2 tbsp sugar", "1 tsp baking powder", "1/4 tsp salt", "1 cup ricotta cheese", "2 large eggs, separated", "1/2 cup milk", "Zest of 1 lemon", "1 tbsp butter, melted", "Maple syrup to serve"],
    instructions: ["Whisk flour, sugar, baking powder, and salt together in a large bowl.", "In another bowl, mix ricotta, egg yolks, milk, lemon zest, and melted butter until smooth.", "Whip egg whites to soft peaks in a separate bowl.", "Combine wet and dry ingredients, then gently fold in the whipped egg whites.", "Cook 1/4-cup portions on a buttered griddle over medium heat, about 2-3 minutes per side until golden.", "Serve warm with maple syrup."],
    tags: ["Vegetarian", "Quick & Easy"]
  },
  {
  id: 13,
  name: "Classic Margherita Pizza",
  category: "Dinner",
  cuisine: "Italian",
  description: "A classic Neapolitan-style pizza topped with tomato sauce, fresh mozzarella, basil, and olive oil.",
  image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&q=80",
  prepTime: 20,
  cookTime: 12,
  difficulty: "Medium",
  servings: 2,
  ingredients: ["1 pizza dough ball", "1/2 cup crushed tomatoes", "1/2 tsp salt", "125 g fresh mozzarella", "Fresh basil leaves", "1 tbsp extra-virgin olive oil", "Flour for dusting"],
  instructions: ["Preheat the oven to its highest setting with a pizza stone or baking tray inside.", "Stretch the dough into a thin round on a lightly floured surface.", "Spread the crushed tomatoes over the dough, leaving a small border.", "Add torn mozzarella and basil leaves.", "Bake until the crust is puffed and golden and the cheese is melted.", "Drizzle with olive oil and serve hot."],
  tags: ["Vegetarian", "Classic"]
},

{
  id: 14,
  name: "Chicken Tikka Masala",
  category: "Dinner",
  cuisine: "Indian",
  description: "Tender pieces of spiced chicken simmered in a creamy tomato-based curry sauce.",
  image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800&q=80",
  prepTime: 25,
  cookTime: 35,
  difficulty: "Medium",
  servings: 4,
  ingredients: ["600 g boneless chicken thighs", "1/2 cup plain yogurt", "2 tsp garam masala", "1 tsp ground cumin", "1 tsp paprika", "1 tbsp lemon juice", "2 tbsp vegetable oil", "1 onion, diced", "3 garlic cloves, minced", "1 tbsp grated ginger", "400 g crushed tomatoes", "1/2 cup heavy cream", "Salt to taste", "Fresh cilantro"],
  instructions: ["Combine chicken, yogurt, garam masala, cumin, paprika, lemon juice, and salt. Marinate for at least 20 minutes.", "Cook the chicken in a hot pan until browned and cooked through, then set aside.", "Cook onion in oil until softened.", "Add garlic and ginger and cook briefly.", "Add crushed tomatoes and simmer for about 15 minutes.", "Return the chicken to the sauce and stir in the cream.", "Simmer gently until heated through.", "Garnish with cilantro and serve with rice or naan."],
  tags: ["High Protein", "Spicy"]
},

{
  id: 15,
  name: "Chicken Arrabbiata Pasta",
  category: "Dinner",
  cuisine: "Italian",
  description: "Tender chicken and pasta tossed in a spicy tomato and garlic sauce, finished with fresh basil and Parmesan.",
  image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800&q=80",
  prepTime: 15,
  cookTime: 25,
  difficulty: "Easy",
  servings: 4,
  ingredients: [
    "400 g penne pasta",
    "400 g boneless chicken breast, diced",
    "2 tbsp olive oil",
    "3 garlic cloves, minced",
    "1 small onion, finely diced",
    "400 g crushed tomatoes",
    "1 tbsp tomato paste",
    "1/2 tsp red pepper flakes",
    "1 tsp dried oregano",
    "1/2 tsp salt",
    "1/4 tsp black pepper",
    "Fresh basil leaves",
    "1/3 cup grated Parmesan cheese"
  ],
  instructions: [
    "Cook the pasta according to the package directions until al dente. Reserve about 1/2 cup of pasta water, then drain.",
    "Season the diced chicken with salt and black pepper.",
    "Heat olive oil in a large skillet over medium-high heat.",
    "Add the chicken and cook until browned and completely cooked through. Remove and set aside.",
    "In the same skillet, cook the onion until softened.",
    "Add garlic and red pepper flakes and cook for about 30 seconds.",
    "Stir in the tomato paste, crushed tomatoes, and oregano.",
    "Simmer the sauce for about 10 minutes.",
    "Return the cooked chicken to the sauce and stir.",
    "Add the drained pasta and toss until evenly coated. Add a little reserved pasta water if needed.",
    "Garnish with fresh basil and Parmesan.",
    "Serve hot."
  ],
  tags: ["High Protein", "Italian", "Spicy"]
},

{
  id: 16,
  name: "Chicken Fried Rice",
  category: "Lunch",
  cuisine: "Chinese",
  description: "A quick fried rice made with chicken, vegetables, eggs, and savory soy sauce.",
  image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&q=80",
  prepTime: 15,
  cookTime: 15,
  difficulty: "Easy",
  servings: 4,
  ingredients: ["3 cups cooked and chilled rice", "250 g cooked chicken, diced", "2 eggs", "1 cup frozen peas and carrots", "2 tbsp soy sauce", "1 tbsp sesame oil", "2 tbsp neutral oil", "2 green onions, sliced", "2 garlic cloves, minced"],
  instructions: ["Heat oil in a large skillet or wok.", "Add the eggs and scramble until just set.", "Add garlic and vegetables and stir-fry for several minutes.", "Add the chicken and chilled rice.", "Stir-fry until the rice is hot and separated.", "Add soy sauce and sesame oil.", "Toss everything together and finish with sliced green onions."],
  tags: ["Quick & Easy", "High Protein"]
},

{
  id: 17,
  name: "Chicken Tacos",
  category: "Dinner",
  cuisine: "Mexican",
  description: "Juicy seasoned chicken served in warm tortillas with fresh lettuce, tomato, cheese, and lime.",
  image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=800&q=80",
  prepTime: 15,
  cookTime: 15,
  difficulty: "Easy",
  servings: 4,
  ingredients: [
    "500 g boneless chicken thighs or breast, diced",
    "8 small corn or flour tortillas",
    "1 small onion, diced",
    "2 garlic cloves, minced",
    "1 tsp chili powder",
    "1 tsp ground cumin",
    "1/2 tsp paprika",
    "1/2 tsp dried oregano",
    "1 tbsp olive oil",
    "1/2 cup shredded lettuce",
    "1 tomato, diced",
    "1/2 cup shredded cheese",
    "Fresh cilantro",
    "Lime wedges",
    "Salt and black pepper"
  ],
  instructions: [
    "Place the diced chicken in a bowl and season with chili powder, cumin, paprika, oregano, salt, and pepper.",
    "Heat olive oil in a large skillet over medium-high heat.",
    "Add the chicken and cook until browned and completely cooked through.",
    "Add the diced onion and garlic and cook for another 2-3 minutes.",
    "Warm the tortillas in a dry skillet.",
    "Fill each tortilla with the cooked chicken.",
    "Top with lettuce, tomato, cheese, and cilantro.",
    "Serve with fresh lime wedges."
  ],
  tags: ["High Protein", "Quick & Easy"]
},

{
  id: 18,
  name: "Greek Salad",
  category: "Lunch",
  cuisine: "Greek",
  description: "A refreshing Mediterranean salad with tomatoes, cucumber, olives, red onion, and feta.",
  image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&q=80",
  prepTime: 15,
  cookTime: 0,
  difficulty: "Easy",
  servings: 4,
  ingredients: ["3 tomatoes, chopped", "1 cucumber, chopped", "1/2 red onion, thinly sliced", "1/2 cup Kalamata olives", "150 g feta cheese", "3 tbsp extra-virgin olive oil", "1 tbsp red wine vinegar", "1 tsp dried oregano", "Salt and black pepper"],
  instructions: ["Place tomatoes, cucumber, onion, and olives in a large bowl.", "Whisk olive oil, vinegar, oregano, salt, and pepper together.", "Pour the dressing over the vegetables.", "Toss gently.", "Top with feta and serve."],
  tags: ["Vegetarian", "Healthy"]
},

{
  id: 19,
  name: "Creamy Mushroom Pasta",
  category: "Dinner",
  cuisine: "Italian",
  description: "Pasta tossed with sautéed mushrooms, garlic, Parmesan, and a silky cream sauce.",
  image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800&q=80",
  prepTime: 10,
  cookTime: 20,
  difficulty: "Easy",
  servings: 3,
  ingredients: ["300 g pasta", "250 g mushrooms, sliced", "2 tbsp butter", "2 garlic cloves, minced", "3/4 cup heavy cream", "1/2 cup grated Parmesan", "1/4 tsp black pepper", "Fresh parsley", "Salt to taste"],
  instructions: ["Cook the pasta according to package directions.", "Melt butter in a large skillet.", "Add mushrooms and cook until browned.", "Add garlic and cook for about 30 seconds.", "Pour in the cream and bring to a gentle simmer.", "Stir in Parmesan and black pepper.", "Add the drained pasta and toss until coated.", "Garnish with parsley and serve."],
  tags: ["Vegetarian", "Comfort Food"]
},

{
  id: 20,
  name: "Chicken Caesar Salad",
  category: "Lunch",
  cuisine: "American",
  description: "Crisp romaine lettuce tossed with Caesar dressing, Parmesan, croutons, and grilled chicken.",
  image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=800&q=80",
  prepTime: 15,
  cookTime: 15,
  difficulty: "Easy",
  servings: 2,
  ingredients: ["2 chicken breasts", "1 large romaine lettuce", "1 cup croutons", "1/3 cup Parmesan cheese", "1/3 cup Caesar dressing", "1 tbsp olive oil", "1/2 tsp garlic powder", "Salt and black pepper"],
  instructions: ["Season chicken with olive oil, garlic powder, salt, and pepper.", "Grill or pan-cook the chicken until completely cooked.", "Allow the chicken to rest and slice it.", "Chop the romaine lettuce and place it in a large bowl.", "Add Caesar dressing and toss.", "Top with chicken, croutons, and Parmesan.", "Serve immediately."],
  tags: ["High Protein", "Classic"]
},

{
  id: 21,
  name: "Vegetable Stir-Fry",
  category: "Dinner",
  cuisine: "Asian",
  description: "Colorful vegetables quickly stir-fried with garlic, ginger, soy sauce, and sesame oil.",
  image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80",
  prepTime: 15,
  cookTime: 10,
  difficulty: "Easy",
  servings: 3,
  ingredients: ["1 bell pepper, sliced", "1 carrot, sliced", "1 cup broccoli florets", "1 cup snap peas", "1 cup mushrooms, sliced", "2 garlic cloves, minced", "1 tsp grated ginger", "3 tbsp soy sauce", "1 tsp sesame oil", "1 tbsp vegetable oil"],
  instructions: ["Heat vegetable oil in a wok or large skillet.", "Add broccoli and carrots and stir-fry for several minutes.", "Add bell pepper, snap peas, and mushrooms.", "Add garlic and ginger.", "Cook until the vegetables are crisp-tender.", "Add soy sauce and sesame oil.", "Toss thoroughly and serve with rice if desired."],
  tags: ["Vegetarian", "Quick & Easy"]
},

{
  id: 22,
  name: "Tomato Basil Soup",
  category: "Lunch",
  cuisine: "American",
  description: "A comforting tomato soup blended with garlic, onion, herbs, and fresh basil.",
  image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&q=80",
  prepTime: 10,
  cookTime: 30,
  difficulty: "Easy",
  servings: 4,
  ingredients: ["2 tbsp olive oil", "1 onion, chopped", "2 garlic cloves, minced", "800 g canned tomatoes", "2 cups vegetable stock", "1 tsp dried oregano", "1/2 cup fresh basil", "1 tsp sugar", "Salt and black pepper"],
  instructions: ["Heat olive oil in a saucepan.", "Cook onion until softened.", "Add garlic and cook briefly.", "Add tomatoes, vegetable stock, oregano, and sugar.", "Simmer for about 20 minutes.", "Blend until smooth.", "Stir in fresh basil.", "Season with salt and pepper and serve."],
  tags: ["Vegetarian", "Comfort Food"]
},

{
  id: 23,
  name: "Chicken Fajitas",
  category: "Dinner",
  cuisine: "Mexican",
  description: "Juicy strips of seasoned chicken cooked with colorful peppers and onions.",
  image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&q=80",
  prepTime: 15,
  cookTime: 15,
  difficulty: "Easy",
  servings: 4,
  ingredients: ["500 g chicken breast, sliced", "2 bell peppers, sliced", "1 large onion, sliced", "2 tbsp olive oil", "1 tsp chili powder", "1 tsp ground cumin", "1/2 tsp paprika", "1 lime", "8 flour tortillas", "Salt and black pepper"],
  instructions: ["Combine chicken with oil, chili powder, cumin, paprika, salt, and pepper.", "Heat a large skillet.", "Cook chicken until browned and cooked through.", "Remove chicken and cook peppers and onions until lightly charred.", "Return the chicken to the skillet.", "Squeeze lime juice over everything.", "Serve in warm tortillas."],
  tags: ["High Protein", "Quick & Easy"]
},

{
  id: 24,
  name: "Avocado Toast",
  category: "Breakfast",
  cuisine: "American",
  description: "Crisp toasted bread topped with creamy mashed avocado, lemon, and seasoning.",
  image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=800&q=80",
  prepTime: 5,
  cookTime: 5,
  difficulty: "Easy",
  servings: 2,
  ingredients: ["2 slices sourdough bread", "1 ripe avocado", "1 tsp lemon juice", "Salt", "Black pepper", "Red pepper flakes", "1 tsp olive oil"],
  instructions: ["Toast the bread until golden.", "Mash the avocado with lemon juice, salt, and pepper.", "Spread avocado over the toast.", "Drizzle with olive oil.", "Finish with red pepper flakes and serve."],
  tags: ["Vegetarian", "Quick & Easy"]
},

{
  id: 25,
  name: "French Toast",
  category: "Breakfast",
  cuisine: "French",
  description: "Golden slices of bread soaked in a lightly sweetened egg custard and pan-fried in butter.",
  image: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=800&q=80",
  prepTime: 10,
  cookTime: 10,
  difficulty: "Easy",
  servings: 2,
  ingredients: ["4 thick slices brioche or bread", "2 eggs", "1/2 cup milk", "1 tbsp sugar", "1/2 tsp vanilla extract", "1/2 tsp cinnamon", "1 tbsp butter", "Maple syrup to serve"],
  instructions: ["Whisk eggs, milk, sugar, vanilla, and cinnamon together.", "Dip each slice of bread into the mixture.", "Melt butter in a skillet over medium heat.", "Cook bread for several minutes on each side until golden.", "Serve warm with maple syrup."],
  tags: ["Vegetarian", "Sweet"]
},

{
  id: 26,
  name: "Chicken Noodle Soup",
  category: "Lunch",
  cuisine: "American",
  description: "A comforting soup of chicken, vegetables, noodles, and herbs in a savory broth.",
  image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&q=80",
  prepTime: 15,
  cookTime: 35,
  difficulty: "Easy",
  servings: 6,
  ingredients: ["2 chicken breasts", "1.5 liters chicken stock", "2 carrots, sliced", "2 celery stalks, sliced", "1 onion, diced", "2 garlic cloves, minced", "150 g egg noodles", "1 bay leaf", "1 tsp dried thyme", "Salt and black pepper", "Fresh parsley"],
  instructions: ["Place chicken, stock, onion, carrots, celery, garlic, bay leaf, and thyme in a pot.", "Bring to a boil, then reduce to a simmer.", "Cook until the chicken is completely cooked.", "Remove chicken and shred it.", "Return chicken to the pot and add noodles.", "Cook until the noodles are tender.", "Season with salt and pepper.", "Remove the bay leaf and garnish with parsley."],
  tags: ["Comfort Food", "High Protein"]
},

{
  id: 27,
  name: "Crispy Chicken Burger",
  category: "Dinner",
  cuisine: "American",
  description: "Crispy seasoned chicken served in a toasted burger bun with lettuce, tomato, and a creamy sauce.",
  image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=800&q=80",
  prepTime: 20,
  cookTime: 15,
  difficulty: "Medium",
  servings: 4,
  ingredients: [
    "4 boneless skinless chicken breasts",
    "4 burger buns",
    "1/2 cup all-purpose flour",
    "1/2 cup breadcrumbs",
    "1 egg",
    "1 tsp paprika",
    "1/2 tsp garlic powder",
    "1/2 tsp onion powder",
    "1/2 tsp salt",
    "1/4 tsp black pepper",
    "Lettuce leaves",
    "1 tomato, sliced",
    "Mayonnaise",
    "Vegetable oil for cooking"
  ],
  instructions: [
    "Place each chicken breast between sheets of plastic wrap and gently pound until evenly thick.",
    "Season the flour with paprika, garlic powder, onion powder, salt, and black pepper.",
    "Beat the egg in a separate bowl.",
    "Dip each chicken breast into the seasoned flour, then egg, then breadcrumbs.",
    "Heat a thin layer of vegetable oil in a skillet over medium heat.",
    "Cook the chicken for about 5-7 minutes per side, until golden and completely cooked through.",
    "Toast the burger buns.",
    "Spread mayonnaise over the buns and add lettuce and tomato.",
    "Place the crispy chicken inside and serve immediately."
  ],
  tags: ["High Protein", "Comfort Food"]
},

{
  id: 28,
  name: "Pesto Pasta",
  category: "Lunch",
  cuisine: "Italian",
  description: "Pasta tossed with fragrant basil pesto, Parmesan, and toasted pine nuts.",
  image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800&q=80",
  prepTime: 5,
  cookTime: 15,
  difficulty: "Easy",
  servings: 3,
  ingredients: ["300 g pasta", "1 cup fresh basil", "1/3 cup Parmesan cheese", "1/4 cup pine nuts", "1 garlic clove", "1/3 cup olive oil", "Salt and black pepper"],
  instructions: ["Cook pasta according to package directions.", "Blend basil, Parmesan, pine nuts, garlic, and olive oil until combined.", "Reserve a little pasta water and drain the pasta.", "Toss pasta with pesto, adding pasta water as needed.", "Season with salt and pepper.", "Serve with extra Parmesan."],
  tags: ["Vegetarian", "Quick & Easy"]
},

{
  id: 29,
  name: "Chickpea Curry",
  category: "Dinner",
  cuisine: "Indian",
  description: "Chickpeas simmered in a fragrant tomato and spice-based curry sauce.",
  image: "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?w=800&q=80",
  prepTime: 10,
  cookTime: 30,
  difficulty: "Easy",
  servings: 4,
  ingredients: ["2 cans chickpeas, drained", "1 onion, diced", "2 garlic cloves, minced", "1 tbsp grated ginger", "400 g chopped tomatoes", "1 tsp ground cumin", "1 tsp ground coriander", "1 tsp garam masala", "1/2 tsp turmeric", "1 tbsp vegetable oil", "1/2 cup water", "Fresh cilantro"],
  instructions: ["Heat oil in a saucepan.", "Cook onion until softened.", "Add garlic, ginger, cumin, coriander, garam masala, and turmeric.", "Cook briefly until fragrant.", "Add tomatoes and water.", "Simmer for 10 minutes.", "Add chickpeas and simmer for another 15 minutes.", "Garnish with cilantro and serve."],
  tags: ["Vegan", "Vegetarian"]
},

{
  id: 30,
  name: "Banana Bread",
  category: "Dessert",
  cuisine: "American",
  description: "Moist homemade banana bread made with ripe bananas and a lightly sweet crumb.",
  image: "https://images.unsplash.com/photo-1521305916504-4a1121188589?w=800&q=80",
  prepTime: 15,
  cookTime: 55,
  difficulty: "Easy",
  servings: 8,
  ingredients: ["3 ripe bananas", "1/3 cup melted butter", "3/4 cup sugar", "1 egg", "1 tsp vanilla extract", "1 tsp baking soda", "Pinch of salt", "1 1/2 cups all-purpose flour"],
  instructions: ["Preheat the oven to 175°C.", "Mash bananas in a large bowl.", "Stir in melted butter.", "Add sugar, egg, and vanilla.", "Mix in baking soda and salt.", "Fold in flour until just combined.", "Pour into a greased loaf pan.", "Bake until a toothpick inserted in the center comes out clean.", "Cool before slicing."],
  tags: ["Vegetarian", "Baking"]
},

{
  id: 31,
  name: "Chocolate Chip Cookies",
  category: "Dessert",
  cuisine: "American",
  description: "Classic soft-centered cookies packed with melted chocolate chips.",
  image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&q=80",
  prepTime: 15,
  cookTime: 12,
  difficulty: "Easy",
  servings: 24,
  ingredients: ["115 g butter, softened", "1/2 cup white sugar", "1/2 cup brown sugar", "1 egg", "1 tsp vanilla extract", "1 1/2 cups all-purpose flour", "1/2 tsp baking soda", "1/2 tsp salt", "1 cup chocolate chips"],
  instructions: ["Preheat oven to 180°C.", "Cream butter and both sugars together.", "Beat in egg and vanilla.", "Mix flour, baking soda, and salt separately.", "Gradually combine dry ingredients with the butter mixture.", "Fold in chocolate chips.", "Drop spoonfuls of dough onto a lined baking sheet.", "Bake until the edges are golden.", "Cool on the tray before serving."],
  tags: ["Vegetarian", "Baking"]
},

{
  id: 32,
  name: "Vegetable Fried Rice",
  category: "Lunch",
  cuisine: "Chinese",
  description: "A simple fried rice packed with vegetables, eggs, soy sauce, and sesame oil.",
  image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&q=80",
  prepTime: 10,
  cookTime: 15,
  difficulty: "Easy",
  servings: 4,
  ingredients: ["3 cups cooked chilled rice", "2 eggs", "1 cup peas and carrots", "1/2 cup corn", "2 green onions", "2 tbsp soy sauce", "1 tsp sesame oil", "2 tbsp vegetable oil", "2 garlic cloves"],
  instructions: ["Heat vegetable oil in a wok.", "Scramble the eggs and set them aside.", "Stir-fry garlic and vegetables.", "Add chilled rice and break up any clumps.", "Add soy sauce and sesame oil.", "Return the eggs to the wok.", "Toss with green onions and serve."],
  tags: ["Vegetarian", "Quick & Easy"]
},

{
  id: 33,
  name: "Pad Thai",
  category: "Dinner",
  cuisine: "Thai",
  description: "Thai-style rice noodles stir-fried with egg, vegetables, peanuts, and a sweet-savory sauce.",
  image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=800&q=80",
  prepTime: 20,
  cookTime: 15,
  difficulty: "Medium",
  servings: 3,
  ingredients: ["250 g rice noodles", "2 eggs", "150 g chicken or tofu", "2 tbsp fish sauce", "2 tbsp tamarind paste", "1 tbsp sugar", "1 cup bean sprouts", "2 green onions", "1/3 cup roasted peanuts", "2 tbsp vegetable oil", "Lime wedges"],
  instructions: ["Soak rice noodles according to package directions.", "Mix fish sauce, tamarind paste, and sugar.", "Heat oil in a wok and cook chicken or tofu.", "Add eggs and scramble.", "Add drained noodles and sauce.", "Toss until the noodles are tender and coated.", "Add bean sprouts and green onions.", "Serve with crushed peanuts and lime."],
  tags: ["Quick & Easy", "Thai"]
},

{
  id: 34,
  name: "Butter Chicken",
  category: "Dinner",
  cuisine: "Indian",
  description: "Tender chicken simmered in a rich tomato, butter, and cream sauce with warm Indian spices.",
  image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800&q=80",
  prepTime: 20,
  cookTime: 35,
  difficulty: "Medium",
  servings: 4,
  ingredients: ["600 g boneless chicken", "1/2 cup plain yogurt", "1 tsp garam masala", "1 tsp cumin", "400 g tomato puree", "2 tbsp butter", "1/2 cup heavy cream", "1 tsp paprika", "2 garlic cloves", "1 tbsp grated ginger", "Salt"],
  instructions: ["Marinate chicken with yogurt and spices.", "Cook chicken in a hot pan until browned and cooked through.", "Melt butter in a saucepan.", "Add garlic and ginger and cook briefly.", "Add tomato puree and spices.", "Simmer for 15 minutes.", "Add cream and cooked chicken.", "Simmer gently until hot and serve with rice or naan."],
  tags: ["High Protein", "Comfort Food"]
},

{
  id: 35,
  name: "Falafel Wrap",
  category: "Lunch",
  cuisine: "Middle Eastern",
  description: "Crispy chickpea falafel wrapped with fresh vegetables, herbs, and creamy tahini sauce.",
  image: "https://images.unsplash.com/photo-1593001874117-c99c800e3eb1?w=800&q=80",
  prepTime: 20,
  cookTime: 15,
  difficulty: "Medium",
  servings: 4,
  ingredients: ["400 g cooked chickpeas", "1/2 onion", "2 garlic cloves", "1/2 cup fresh parsley", "1 tsp ground cumin", "1 tsp ground coriander", "2 tbsp flour", "4 flatbreads", "Tomato", "Cucumber", "Lettuce", "Tahini sauce"],
  instructions: ["Blend chickpeas, onion, garlic, parsley, cumin, coriander, and flour until a coarse mixture forms.", "Shape the mixture into small balls or patties.", "Cook in hot oil until crisp and browned.", "Warm the flatbreads.", "Fill with lettuce, tomato, cucumber, and falafel.", "Drizzle with tahini sauce and wrap."],
  tags: ["Vegetarian", "Vegan"]
},

{
  id: 36,
  name: "Caprese Salad",
  category: "Lunch",
  cuisine: "Italian",
  description: "Fresh mozzarella, ripe tomatoes, basil, and olive oil combined into a simple Italian salad.",
  image: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=800&q=80",
  prepTime: 10,
  cookTime: 0,
  difficulty: "Easy",
  servings: 2,
  ingredients: ["3 ripe tomatoes", "250 g fresh mozzarella", "Fresh basil leaves", "2 tbsp extra-virgin olive oil", "1 tbsp balsamic glaze", "Salt", "Black pepper"],
  instructions: ["Slice the tomatoes and mozzarella.", "Arrange them alternately on a serving plate.", "Scatter fresh basil leaves over the top.", "Season with salt and black pepper.", "Drizzle with olive oil and balsamic glaze.", "Serve immediately."],
  tags: ["Vegetarian", "No Cook"]
},

{
  id: 37,
  name: "Creamy Tomato Pasta",
  category: "Dinner",
  cuisine: "Italian",
  description: "Pasta coated in a smooth tomato cream sauce finished with Parmesan and fresh basil.",
  image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&q=80",
  prepTime: 10,
  cookTime: 20,
  difficulty: "Easy",
  servings: 4,
  ingredients: ["350 g pasta", "1 tbsp olive oil", "2 garlic cloves", "400 g tomato passata", "1/2 cup heavy cream", "1/2 cup Parmesan", "Fresh basil", "Salt and pepper"],
  instructions: ["Cook pasta until al dente.", "Heat olive oil and gently cook garlic.", "Add passata and simmer for 10 minutes.", "Stir in cream and Parmesan.", "Drain pasta, reserving some pasta water.", "Toss pasta with the sauce, adding pasta water if needed.", "Season and garnish with basil."],
  tags: ["Vegetarian", "Comfort Food"]
},

{
  id: 38,
  name: "Teriyaki Chicken",
  category: "Dinner",
  cuisine: "Japanese",
  description: "Pan-seared chicken glazed with a sweet and savory homemade teriyaki sauce.",
  image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=800&q=80",
  prepTime: 10,
  cookTime: 20,
  difficulty: "Easy",
  servings: 4,
  ingredients: ["500 g chicken thighs", "1/4 cup soy sauce", "2 tbsp honey", "1 tbsp rice vinegar", "1 tsp sesame oil", "1 garlic clove", "1 tsp grated ginger", "1 tsp cornstarch", "1 tbsp water", "Sesame seeds", "Green onions"],
  instructions: ["Whisk soy sauce, honey, vinegar, sesame oil, garlic, and ginger together.", "Cook chicken in a skillet until browned and cooked through.", "Pour the sauce over the chicken.", "Simmer until the sauce thickens slightly.", "Mix cornstarch with water and add if additional thickening is needed.", "Garnish with sesame seeds and green onions."],
  tags: ["High Protein", "Japanese"]
},

{
  id: 39,
  name: "Lentil Soup",
  category: "Lunch",
  cuisine: "Mediterranean",
  description: "Hearty lentils simmered with vegetables, tomatoes, garlic, and aromatic herbs.",
  image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&q=80",
  prepTime: 10,
  cookTime: 40,
  difficulty: "Easy",
  servings: 5,
  ingredients: ["1 1/2 cups brown or green lentils", "1 onion, diced", "2 carrots, diced", "2 celery stalks, diced", "2 garlic cloves", "400 g chopped tomatoes", "1.2 liters vegetable stock", "1 tsp cumin", "1 tsp dried thyme", "2 tbsp olive oil", "Salt and pepper"],
  instructions: ["Heat olive oil in a large pot.", "Cook onion, carrots, and celery until softened.", "Add garlic, cumin, and thyme.", "Add lentils, tomatoes, and stock.", "Bring to a boil.", "Reduce heat and simmer until lentils are tender.", "Season with salt and pepper.", "Serve warm."],
  tags: ["Vegan", "High Fiber"]
},

{
  id: 40,
  name: "Greek Chicken Bowl",
  category: "Lunch",
  cuisine: "Greek",
  description: "A Mediterranean bowl with seasoned chicken, rice, cucumber, tomato, feta, and tzatziki.",
  image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=800&q=80",
  prepTime: 20,
  cookTime: 20,
  difficulty: "Easy",
  servings: 4,
  ingredients: ["500 g chicken breast", "2 cups cooked rice", "1 cucumber", "2 tomatoes", "1/2 cup feta", "1/2 cup tzatziki", "1 tsp dried oregano", "1 tbsp olive oil", "1 lemon", "Salt and pepper"],
  instructions: ["Season chicken with oregano, olive oil, lemon juice, salt, and pepper.", "Cook chicken until completely cooked through.", "Slice the chicken.", "Divide rice between bowls.", "Add cucumber, tomato, feta, and chicken.", "Top with tzatziki.", "Serve with lemon wedges."],
  tags: ["High Protein", "Mediterranean"]
},

{
  id: 41,
  name: "Egg Fried Rice",
  category: "Lunch",
  cuisine: "Chinese",
  description: "Simple fried rice made with chilled rice, scrambled eggs, green onions, and soy sauce.",
  image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&q=80",
  prepTime: 5,
  cookTime: 10,
  difficulty: "Easy",
  servings: 2,
  ingredients: ["2 cups cooked chilled rice", "3 eggs", "2 green onions", "1 tbsp soy sauce", "1 tsp sesame oil", "1 tbsp vegetable oil", "1 garlic clove"],
  instructions: ["Heat vegetable oil in a wok.", "Scramble the eggs until just set and move them aside.", "Cook garlic briefly.", "Add chilled rice and stir-fry.", "Add soy sauce and sesame oil.", "Return the eggs to the wok.", "Finish with sliced green onions."],
  tags: ["Vegetarian", "Quick & Easy"]
},

{
  id: 42,
  name: "Margherita Gnocchi",
  category: "Dinner",
  cuisine: "Italian",
  description: "Soft potato gnocchi baked with tomato sauce, mozzarella, and fresh basil.",
  image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800&q=80",
  prepTime: 10,
  cookTime: 25,
  difficulty: "Easy",
  servings: 4,
  ingredients: ["500 g potato gnocchi", "500 g tomato passata", "2 garlic cloves", "200 g mozzarella", "Fresh basil", "1 tbsp olive oil", "1/2 tsp dried oregano", "Salt and pepper"],
  instructions: ["Preheat oven to 200°C.", "Cook garlic gently in olive oil.", "Add passata and oregano and simmer briefly.", "Add gnocchi and stir to coat.", "Transfer to a baking dish.", "Top with mozzarella.", "Bake until bubbling and golden.", "Finish with fresh basil."],
  tags: ["Vegetarian", "Comfort Food"]
},

{
  id: 43,
  name: "Tuna Pasta Salad",
  category: "Lunch",
  cuisine: "Mediterranean",
  description: "Chilled pasta combined with tuna, vegetables, herbs, and a light lemon dressing.",
  image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800&q=80",
  prepTime: 15,
  cookTime: 10,
  difficulty: "Easy",
  servings: 4,
  ingredients: ["300 g short pasta", "2 cans tuna, drained", "1 cup cherry tomatoes", "1/2 cucumber", "1/4 red onion", "1/3 cup olives", "2 tbsp olive oil", "1 tbsp lemon juice", "Fresh parsley", "Salt and pepper"],
  instructions: ["Cook pasta according to package directions.", "Drain and cool the pasta.", "Combine pasta, tuna, tomatoes, cucumber, onion, and olives.", "Whisk olive oil and lemon juice together.", "Pour dressing over the salad.", "Add parsley, salt, and pepper.", "Chill briefly before serving."],
  tags: ["High Protein", "Quick & Easy"]
},

{
  id: 44,
  name: "Vegetable Lasagna",
  category: "Dinner",
  cuisine: "Italian",
  description: "Layers of pasta, tomato sauce, roasted vegetables, ricotta, and mozzarella baked until bubbling.",
  image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=800&q=80",
  prepTime: 25,
  cookTime: 45,
  difficulty: "Medium",
  servings: 6,
  ingredients: ["9 lasagna sheets", "2 zucchini, sliced", "1 bell pepper, diced", "1 onion, diced", "400 g tomato sauce", "250 g ricotta", "200 g mozzarella", "1/2 cup Parmesan", "2 tbsp olive oil", "1 tsp Italian seasoning"],
  instructions: ["Preheat oven to 190°C.", "Cook zucchini, pepper, and onion in olive oil until softened.", "Spread tomato sauce in the bottom of a baking dish.", "Add a layer of lasagna sheets.", "Layer vegetables, ricotta, tomato sauce, and cheese.", "Repeat the layers.", "Finish with mozzarella and Parmesan.", "Cover and bake, then uncover and bake until golden and bubbling.", "Rest before slicing."],
  tags: ["Vegetarian", "Comfort Food"]
},

{
  id: 45,
  name: "Salmon Teriyaki Bowl",
  category: "Dinner",
  cuisine: "Japanese",
  description: "Glazed salmon served over rice with vegetables, sesame seeds, and a sweet-savory teriyaki sauce.",
  image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&q=80",
  prepTime: 10,
  cookTime: 20,
  difficulty: "Easy",
  servings: 2,
  ingredients: ["2 salmon fillets", "1/4 cup soy sauce", "2 tbsp honey", "1 tsp rice vinegar", "1 tsp grated ginger", "1 garlic clove", "2 cups cooked rice", "1 cup broccoli", "1 tsp sesame seeds", "Green onions"],
  instructions: ["Whisk soy sauce, honey, vinegar, ginger, and garlic together.", "Place salmon in a pan and cook until nearly done.", "Pour the sauce over the salmon.", "Cook until the salmon is fully cooked and glazed.", "Steam or sauté broccoli.", "Serve salmon over rice with broccoli.", "Garnish with sesame seeds and green onions."],
  tags: ["High Protein", "Japanese"]
},

{
  id: 46,
  name: "Classic Pancakes",
  category: "Breakfast",
  cuisine: "American",
  description: "Light and fluffy breakfast pancakes served warm with butter and maple syrup.",
  image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=800&q=80",
  prepTime: 10,
  cookTime: 15,
  difficulty: "Easy",
  servings: 4,
  ingredients: ["1 1/2 cups all-purpose flour", "2 tbsp sugar", "2 tsp baking powder", "1/2 tsp salt", "1 1/4 cups milk", "1 egg", "3 tbsp melted butter", "Butter for cooking", "Maple syrup"],
  instructions: ["Whisk flour, sugar, baking powder, and salt together.", "Whisk milk, egg, and melted butter separately.", "Combine wet and dry ingredients without overmixing.", "Heat a lightly buttered skillet over medium heat.", "Pour small portions of batter onto the skillet.", "Cook until bubbles appear, then flip.", "Cook until golden and serve with butter and maple syrup."],
  tags: ["Vegetarian", "Breakfast Classic"]
},

{
  id: 47,
  name: "Breakfast Burrito",
  category: "Breakfast",
  cuisine: "Mexican",
  description: "A hearty breakfast wrap filled with scrambled eggs, potatoes, beans, cheese, and salsa.",
  image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800&q=80",
  prepTime: 15,
  cookTime: 20,
  difficulty: "Easy",
  servings: 2,
  ingredients: ["4 eggs", "2 flour tortillas", "1 cup cooked diced potatoes", "1/2 cup black beans", "1/2 cup shredded cheddar", "1/4 cup salsa", "2 tbsp chopped onion", "1 tbsp olive oil", "Salt and pepper"],
  instructions: ["Heat oil in a skillet.", "Cook potatoes and onion until golden.", "Add black beans and warm through.", "Whisk eggs with salt and pepper.", "Add eggs and scramble until cooked.", "Warm the tortillas.", "Fill with the egg mixture, potatoes, beans, cheese, and salsa.", "Fold and roll into burritos."],
  tags: ["High Protein", "Breakfast"]
},

{
  id: 48,
  name: "Overnight Chia Pudding",
  category: "Breakfast",
  cuisine: "International",
  description: "Creamy chia seeds soaked overnight in milk and served with fresh fruit and toppings.",
  image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=800&q=80",
  prepTime: 5,
  cookTime: 0,
  difficulty: "Easy",
  servings: 2,
  ingredients: ["1/4 cup chia seeds", "1 cup milk", "1 tbsp maple syrup", "1/2 tsp vanilla extract", "1/2 cup berries", "1 tbsp sliced almonds"],
  instructions: ["Combine chia seeds, milk, maple syrup, and vanilla.", "Stir thoroughly to prevent clumping.", "Cover and refrigerate for at least 4 hours or overnight.", "Stir before serving.", "Top with berries and sliced almonds."],
  tags: ["Vegetarian", "No Cook"]
},

{
  id: 49,
  name: "Minestrone Soup",
  category: "Lunch",
  cuisine: "Italian",
  description: "A hearty Italian vegetable soup with beans, tomatoes, herbs, and small pasta.",
  image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&q=80",
  prepTime: 15,
  cookTime: 35,
  difficulty: "Easy",
  servings: 6,
  ingredients: ["2 tbsp olive oil", "1 onion, diced", "2 carrots, diced", "2 celery stalks, diced", "2 garlic cloves", "400 g chopped tomatoes", "1.2 liters vegetable stock", "1 can cannellini beans", "100 g small pasta", "1 zucchini, diced", "1 tsp dried oregano", "Fresh parsley"],
  instructions: ["Heat olive oil in a large pot.", "Cook onion, carrots, and celery until softened.", "Add garlic and oregano.", "Add tomatoes and vegetable stock.", "Simmer for 15 minutes.", "Add zucchini, beans, and pasta.", "Cook until pasta is tender.", "Season and garnish with parsley."],
  tags: ["Vegetarian", "Vegan"]
},

{
  id: 50,
  name: "Coconut Chickpea Curry",
  category: "Dinner",
  cuisine: "Thai",
  description: "Chickpeas and vegetables simmered in a fragrant coconut curry sauce.",
  image: "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?w=800&q=80",
  prepTime: 10,
  cookTime: 25,
  difficulty: "Easy",
  servings: 4,
  ingredients: ["2 cans chickpeas, drained", "1 can coconut milk", "1 tbsp red curry paste", "1 onion, sliced", "1 bell pepper, sliced", "1 cup spinach", "2 garlic cloves", "1 tsp grated ginger", "1 tbsp vegetable oil", "1 tbsp lime juice", "Fresh cilantro"],
  instructions: ["Heat oil in a large skillet.", "Cook onion and bell pepper until softened.", "Add garlic, ginger, and curry paste.", "Cook until fragrant.", "Add coconut milk and chickpeas.", "Simmer for about 15 minutes.", "Stir in spinach until wilted.", "Finish with lime juice and cilantro.", "Serve with rice."],
  tags: ["Vegan", "Vegetarian"]
},

{
  id: 51,
  name: "Chicken Vegetable Stir-Fry",
  category: "Dinner",
  cuisine: "Chinese",
  description: "Tender chicken and colorful vegetables quickly stir-fried with garlic, ginger, soy sauce, and sesame oil.",
  image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&q=80",
  prepTime: 15,
  cookTime: 15,
  difficulty: "Easy",
  servings: 4,
  ingredients: [
    "500 g boneless chicken breast, thinly sliced",
    "1 bell pepper, sliced",
    "1 carrot, thinly sliced",
    "1 cup broccoli florets",
    "1 cup snap peas",
    "2 garlic cloves, minced",
    "1 tsp grated ginger",
    "3 tbsp soy sauce",
    "1 tbsp oyster sauce",
    "1 tsp sesame oil",
    "1 tbsp vegetable oil",
    "2 green onions, sliced"
  ],
  instructions: [
    "Slice the chicken into thin, even pieces.",
    "Heat vegetable oil in a large wok or skillet over high heat.",
    "Add the chicken and stir-fry until browned and completely cooked through.",
    "Remove the chicken and set aside.",
    "Add broccoli, carrot, bell pepper, and snap peas to the wok.",
    "Stir-fry the vegetables until crisp-tender.",
    "Add garlic and ginger and cook for about 30 seconds.",
    "Return the chicken to the wok.",
    "Add soy sauce, oyster sauce, and sesame oil.",
    "Toss everything together until evenly coated.",
    "Garnish with green onions and serve with rice."
  ],
  tags: ["High Protein", "Quick & Easy"]
},

{
  id: 52,
  name: "Shrimp Scampi",
  category: "Dinner",
  cuisine: "Italian-American",
  description: "Shrimp sautéed with garlic, butter, lemon, white wine, and parsley, served over pasta.",
  image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800&q=80",
  prepTime: 10,
  cookTime: 15,
  difficulty: "Easy",
  servings: 4,
  ingredients: ["450 g peeled shrimp", "300 g linguine", "3 tbsp butter", "2 tbsp olive oil", "4 garlic cloves, minced", "1/3 cup dry white wine", "1 lemon", "1/4 tsp red pepper flakes", "Fresh parsley", "Salt and pepper"],
  instructions: ["Cook linguine according to package directions.", "Heat butter and olive oil in a large skillet.", "Add garlic and red pepper flakes.", "Add shrimp and cook until opaque and cooked through.", "Pour in white wine and simmer briefly.", "Add lemon juice and parsley.", "Toss with the drained pasta.", "Season and serve."],
  tags: ["High Protein", "Quick & Easy"]
},

{
  id: 53,
  name: "Eggplant Parmesan",
  category: "Dinner",
  cuisine: "Italian",
  description: "Breaded eggplant layered with tomato sauce, mozzarella, and Parmesan and baked until golden.",
  image: "https://images.unsplash.com/photo-1621955964441-c173e01c135b?w=800&q=80",
  prepTime: 25,
  cookTime: 45,
  difficulty: "Medium",
  servings: 6,
  ingredients: ["2 large eggplants", "2 eggs", "1 cup breadcrumbs", "1/2 cup Parmesan", "500 g tomato sauce", "250 g mozzarella", "1 tsp dried oregano", "Olive oil", "Salt and pepper"],
  instructions: ["Slice eggplant into rounds and season with salt.", "Dip slices in beaten egg and coat with breadcrumbs.", "Cook or bake until lightly golden.", "Spread tomato sauce in a baking dish.", "Layer eggplant, tomato sauce, mozzarella, and Parmesan.", "Repeat layers.", "Bake at 190°C until bubbling and golden.", "Rest before serving."],
  tags: ["Vegetarian", "Comfort Food"]
},

{
  id: 54,
  name: "Hummus Bowl",
  category: "Lunch",
  cuisine: "Middle Eastern",
  description: "Creamy hummus served with roasted vegetables, chickpeas, fresh herbs, and warm pita.",
  image: "https://images.unsplash.com/photo-1577805947697-89e18249d767?w=800&q=80",
  prepTime: 15,
  cookTime: 25,
  difficulty: "Easy",
  servings: 2,
  ingredients: ["1 1/2 cups hummus", "1 zucchini", "1 bell pepper", "1 cup chickpeas", "1 tbsp olive oil", "1/2 tsp cumin", "Fresh parsley", "2 pita breads", "Lemon wedges"],
  instructions: ["Preheat oven to 200°C.", "Cut zucchini and pepper into bite-sized pieces.", "Toss vegetables and chickpeas with olive oil and cumin.", "Roast until vegetables are tender and lightly browned.", "Spread hummus into bowls.", "Top with roasted vegetables and chickpeas.", "Garnish with parsley.", "Serve with warm pita and lemon."],
  tags: ["Vegan", "Vegetarian"]
},

{
  id: 55,
  name: "Chicken Parmesan",
  category: "Dinner",
  cuisine: "Italian-American",
  description: "Breaded chicken cutlets topped with tomato sauce, mozzarella, and Parmesan.",
  image: "https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?w=800&q=80",
  prepTime: 20,
  cookTime: 30,
  difficulty: "Medium",
  servings: 4,
  ingredients: ["4 chicken breasts", "1/2 cup flour", "2 eggs", "1 cup breadcrumbs", "1/2 cup Parmesan", "2 cups tomato sauce", "200 g mozzarella", "2 tbsp olive oil", "Salt and pepper"],
  instructions: ["Flatten chicken breasts to an even thickness.", "Season with salt and pepper.", "Coat chicken in flour, then egg, then breadcrumbs mixed with Parmesan.", "Pan-fry or bake until golden.", "Place chicken in a baking dish.", "Top with tomato sauce and mozzarella.", "Bake until cheese is melted and chicken reaches a safe internal temperature.", "Rest briefly before serving."],
  tags: ["High Protein", "Comfort Food"]
},

{
  id: 56,
  name: "Apple Crumble",
  category: "Dessert",
  cuisine: "British",
  description: "Tender baked apples topped with a buttery oat and flour crumble.",
  image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=800&q=80",
  prepTime: 15,
  cookTime: 40,
  difficulty: "Easy",
  servings: 6,
  ingredients: ["6 apples", "2 tbsp sugar", "1 tsp cinnamon", "1 cup all-purpose flour", "1/2 cup rolled oats", "1/2 cup brown sugar", "100 g butter, cold", "Pinch of salt"],
  instructions: ["Preheat oven to 180°C.", "Peel and slice the apples.", "Toss apples with sugar and cinnamon.", "Place apples in a baking dish.", "Rub cold butter into flour until crumbly.", "Stir in oats, brown sugar, and salt.", "Scatter crumble mixture over the apples.", "Bake until golden and the apples are tender.", "Serve warm."],
  tags: ["Vegetarian", "Baking"]
},

{
  id: 57,
  name: "Chocolate Brownies",
  category: "Dessert",
  cuisine: "American",
  description: "Rich, fudgy chocolate brownies with a soft center and lightly crisp edges.",
  image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&q=80",
  prepTime: 15,
  cookTime: 25,
  difficulty: "Easy",
  servings: 16,
  ingredients: ["115 g butter", "200 g sugar", "2 eggs", "1 tsp vanilla extract", "60 g cocoa powder", "90 g all-purpose flour", "1/4 tsp salt", "100 g chocolate chips"],
  instructions: ["Preheat oven to 175°C.", "Melt the butter.", "Whisk butter and sugar together.", "Beat in eggs and vanilla.", "Fold in cocoa powder, flour, and salt.", "Stir in chocolate chips.", "Spread batter into a lined baking pan.", "Bake until the edges are set and the center remains slightly fudgy.", "Cool completely before cutting."],
  tags: ["Vegetarian", "Baking"]
},

{
  id: 58,
  name: "Mango Lassi",
  category: "Drinks",
  cuisine: "Indian",
  description: "A creamy Indian yogurt drink blended with ripe mango, cardamom, and a touch of sweetness.",
  image: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=800&q=80",
  prepTime: 5,
  cookTime: 0,
  difficulty: "Easy",
  servings: 2,
  ingredients: ["1 cup ripe mango, chopped", "1 cup plain yogurt", "1/2 cup milk", "1 tbsp honey", "1/4 tsp ground cardamom", "Ice cubes"],
  instructions: ["Add mango, yogurt, milk, honey, and cardamom to a blender.", "Blend until smooth and creamy.", "Add ice if desired.", "Blend briefly again.", "Pour into glasses and serve chilled."],
  tags: ["Vegetarian", "Refreshing"]
},

{
  id: 59,
  name: "Guacamole",
  category: "Appetizer",
  cuisine: "Mexican",
  description: "Fresh mashed avocado mixed with lime, tomato, onion, cilantro, and jalapeño.",
  image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=800&q=80",
  prepTime: 10,
  cookTime: 0,
  difficulty: "Easy",
  servings: 4,
  ingredients: ["3 ripe avocados", "1 tomato, finely diced", "1/4 red onion, finely diced", "1 jalapeño, finely chopped", "2 tbsp fresh cilantro", "1 lime", "Salt"],
  instructions: ["Cut avocados in half and remove the pits.", "Scoop the flesh into a bowl.", "Mash with a fork while leaving some texture.", "Add tomato, onion, jalapeño, and cilantro.", "Squeeze in lime juice.", "Season with salt.", "Stir gently and serve immediately."],
  tags: ["Vegan", "Vegetarian"]
},

{
  id: 60,
  name: "Bruschetta",
  category: "Appetizer",
  cuisine: "Italian",
  description: "Toasted bread topped with fresh tomatoes, basil, garlic, and extra-virgin olive oil.",
  image: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=800&q=80",
  prepTime: 10,
  cookTime: 8,
  difficulty: "Easy",
  servings: 4,
  ingredients: ["1 baguette", "3 ripe tomatoes", "2 garlic cloves", "Fresh basil", "2 tbsp extra-virgin olive oil", "1 tsp balsamic vinegar", "Salt and black pepper"],
  instructions: ["Preheat oven to 200°C.", "Slice the baguette and brush lightly with olive oil.", "Toast until crisp and golden.", "Dice tomatoes and mix with chopped basil.", "Add olive oil, balsamic vinegar, salt, and pepper.", "Rub toasted bread with a garlic clove.", "Spoon tomato mixture over the bread.", "Serve immediately."],
  tags: ["Vegetarian", "Italian"]
},

{
  id: 61,
  name: "Roasted Vegetable Couscous",
  category: "Lunch",
  cuisine: "Mediterranean",
  description: "Fluffy couscous combined with roasted vegetables, herbs, lemon, and feta.",
  image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80",
  prepTime: 15,
  cookTime: 25,
  difficulty: "Easy",
  servings: 4,
  ingredients: ["1 1/2 cups couscous", "1 zucchini", "1 bell pepper", "1 red onion", "1 cup cherry tomatoes", "2 tbsp olive oil", "1 lemon", "1/2 cup feta", "Fresh parsley", "Salt and pepper"],
  instructions: ["Preheat oven to 200°C.", "Chop vegetables and toss with olive oil, salt, and pepper.", "Roast until tender and lightly browned.", "Prepare couscous according to package directions.", "Fluff couscous with a fork.", "Mix roasted vegetables into the couscous.", "Add lemon juice, parsley, and feta.", "Toss and serve warm or at room temperature."],
  tags: ["Vegetarian", "Mediterranean"]
},

{
  id: 62,
  name: "Salmon Avocado Salad",
  category: "Lunch",
  cuisine: "American",
  description: "Flaked salmon served with avocado, greens, cucumber, tomatoes, and a fresh lemon dressing.",
  image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&q=80",
  prepTime: 10,
  cookTime: 15,
  difficulty: "Easy",
  servings: 2,
  ingredients: ["2 salmon fillets", "4 cups mixed salad greens", "1 avocado", "1/2 cucumber", "1 cup cherry tomatoes", "2 tbsp olive oil", "1 tbsp lemon juice", "1 tsp Dijon mustard", "Salt and pepper"],
  instructions: ["Season salmon with salt and pepper.", "Pan-cook or bake salmon until completely cooked.", "Whisk olive oil, lemon juice, and Dijon mustard together.", "Arrange salad greens, cucumber, tomatoes, and sliced avocado.", "Flake the cooked salmon over the salad.", "Drizzle with dressing.", "Serve immediately."],
  tags: ["High Protein", "Healthy"]
}
];

/* ==========================================================
   STATE
   ========================================================== */
let state = {
  search: "",
  category: "all",
  cuisine: "all",
  difficulty: "all",
  time: "all",
  favoritesOnly: false
};

let favorites = [];

/* ==========================================================
   INITIALIZE
   ========================================================== */
function initializeApp() {
  document.getElementById("year").textContent = new Date().getFullYear();
  loadFavorites();
  populateCuisineFilter();
  initializeNavigation();
  initializeVoiceSearch();
  initializeFilters();
  initializeModal();
  toggleTheme(true);
  renderRecipes();
  initHeroParallax();
  initScrollReveal();
  initPicksCarousel();
  initSearchTicketFocus();
}

const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ==========================================================
   3D TILT + TAP EFFECT (recipe cards)
   ========================================================== */
function attachCardTilt(el) {
  if (prefersReducedMotion) return;
  let rect = null;
  const maxTilt = 9;

  function applyFromPoint(clientX, clientY) {
    if (!rect) rect = el.getBoundingClientRect();
    const x = (clientX - rect.left) / rect.width;
    const y = (clientY - rect.top) / rect.height;
    const rx = (0.5 - y) * maxTilt * 2;
    const ry = (x - 0.5) * maxTilt * 2;
    el.style.setProperty("--rx", rx.toFixed(2) + "deg");
    el.style.setProperty("--ry", ry.toFixed(2) + "deg");
    el.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
    el.style.setProperty("--my", (y * 100).toFixed(1) + "%");
  }

  el.addEventListener("pointerenter", (e) => {
    if (e.pointerType === "touch") return;
    rect = el.getBoundingClientRect();
    el.classList.add("is-tilting");
  });
  el.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    applyFromPoint(e.clientX, e.clientY);
  });
  el.addEventListener("pointerleave", (e) => {
    if (e.pointerType === "touch") return;
    el.classList.remove("is-tilting");
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    rect = null;
  });
  el.addEventListener("pointerdown", (e) => {
    rect = el.getBoundingClientRect();
    applyFromPoint(e.clientX, e.clientY);
    el.classList.add("is-pressed");
  });
  ["pointerup", "pointercancel"].forEach((evt) => {
    el.addEventListener(evt, () => el.classList.remove("is-pressed"));
  });
}

/* ==========================================================
   HERO — 3D SCROLL/CURSOR PARALLAX
   ========================================================== */
function initHeroParallax() {
  if (prefersReducedMotion) return;
  const hero = document.getElementById("top");
  const layers = hero ? hero.querySelectorAll("[data-depth]") : [];
  if (!hero || !layers.length) return;

  hero.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    const rect = hero.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    layers.forEach((el) => {
      const depth = parseFloat(el.dataset.depth) || 0;
      el.style.transform = `translate3d(${(x * depth).toFixed(2)}px, ${(y * depth).toFixed(2)}px, 0)`;
    });
  });
  hero.addEventListener("pointerleave", () => {
    layers.forEach((el) => { el.style.transform = ""; });
  });
}

/* ==========================================================
   SEARCH TICKET — 3D FOCUS LIFT
   ========================================================== */
function initSearchTicketFocus() {
  const ticket = document.querySelector(".search-ticket");
  const input = document.getElementById("searchInput");
  if (!ticket || !input) return;
  input.addEventListener("focus", () => ticket.classList.add("is-focused"));
  input.addEventListener("blur", () => ticket.classList.remove("is-focused"));
}

/* ==========================================================
   SCROLL 3D REVEAL
   ========================================================== */
function initScrollReveal() {
  const items = document.querySelectorAll(".reveal-3d");
  if (!items.length) return;
  if (!("IntersectionObserver" in window) || prefersReducedMotion) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
  );
  items.forEach((el) => io.observe(el));
}

/* ==========================================================
   CHEF'S PICKS — 3D SWIPE CAROUSEL
   ========================================================== */
function initPicksCarousel() {
  const viewport = document.getElementById("picksViewport");
  const track = document.getElementById("picksTrack");
  const dotsWrap = document.getElementById("picksDots");
  const prevBtn = document.getElementById("picksPrev");
  const nextBtn = document.getElementById("picksNext");
  if (!viewport || !track) return;

  const items = RECIPES.slice(0, Math.min(8, RECIPES.length));
  if (!items.length) return;

  track.innerHTML = items
    .map(
      (r) => `
    <div class="picks__card" data-id="${r.id}" role="button" tabindex="0" aria-label="Open ${escapeHTML(r.name)}">
      <div class="picks__card-media"><img src="${r.image}" alt="" draggable="false" loading="lazy"></div>
      <div class="picks__card-body">
        <span class="picks__card-cuisine">${escapeHTML(r.cuisine)}</span>
        <h3>${escapeHTML(r.name)}</h3>
        <span class="picks__card-time">⏱ ${r.prepTime + r.cookTime} min</span>
      </div>
    </div>`
    )
    .join("");

  dotsWrap.innerHTML = items
    .map((r, i) => `<button class="picks__dot ${i === 0 ? "is-active" : ""}" type="button" data-index="${i}" aria-label="Go to pick ${i + 1}"></button>`)
    .join("");

  const cardEls = Array.from(track.querySelectorAll(".picks__card"));
  const dotEls = Array.from(dotsWrap.querySelectorAll(".picks__dot"));
  const reduceFactor = prefersReducedMotion ? 0.3 : 1;

  let currentIndex = 0;
  let dragging = false;
  let moved = false;
  let startX = 0;
  let dragDeltaPx = 0;
  let cardStep = 284;
  let cardWidth = 260;

  function measure() {
    if (cardEls.length > 1) {
      cardStep = cardEls[1].offsetLeft - cardEls[0].offsetLeft;
    } else if (cardEls.length === 1) {
      cardStep = cardEls[0].offsetWidth;
    }
    cardWidth = cardEls[0] ? cardEls[0].offsetWidth : cardWidth;
  }

  function updateVisual(deltaPx) {
    const floatIndex = currentIndex - deltaPx / cardStep;
    const baseX = -(currentIndex * cardStep) - cardWidth / 2;
    track.style.transform = `translateX(${(baseX + deltaPx).toFixed(1)}px)`;
    cardEls.forEach((card, i) => {
      const offset = i - floatIndex;
      const abs = Math.min(Math.abs(offset), 3);
      const rotateY = Math.max(-70, Math.min(70, offset * -28 * reduceFactor));
      const translateZ = -abs * 110 * reduceFactor;
      const scale = 1 - abs * 0.12;
      const opacity = Math.max(0.15, 1 - abs * 0.32);
      card.style.transform = `rotateY(${rotateY.toFixed(2)}deg) translateZ(${translateZ.toFixed(1)}px) scale(${scale.toFixed(3)})`;
      card.style.opacity = opacity.toFixed(2);
      card.style.zIndex = String(100 - Math.round(abs * 10));
    });
  }

  function updateDots() {
    dotEls.forEach((d, i) => d.classList.toggle("is-active", i === currentIndex));
  }

  function goTo(index) {
    currentIndex = Math.max(0, Math.min(items.length - 1, index));
    updateVisual(0);
    updateDots();
  }

  viewport.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button")) return;
    dragging = true;
    moved = false;
    startX = e.clientX;
    dragDeltaPx = 0;
    measure();
    track.classList.add("is-dragging");
    try { viewport.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
  });

  viewport.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    dragDeltaPx = e.clientX - startX;
    if (Math.abs(dragDeltaPx) > 4) moved = true;
    updateVisual(dragDeltaPx);
  });

  function endDrag() {
    if (!dragging) return;
    dragging = false;
    track.classList.remove("is-dragging");
    const threshold = cardStep * 0.18;
    if (dragDeltaPx > threshold) goTo(currentIndex - 1);
    else if (dragDeltaPx < -threshold) goTo(currentIndex + 1);
    else updateVisual(0);
    dragDeltaPx = 0;
  }

  viewport.addEventListener("pointerup", endDrag);
  viewport.addEventListener("pointercancel", endDrag);

  cardEls.forEach((card, i) => {
    card.addEventListener("click", () => {
      if (moved) return;
      openRecipe(parseInt(card.dataset.id, 10));
    });
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openRecipe(parseInt(card.dataset.id, 10));
      }
    });
  });

  dotEls.forEach((dot) => {
    dot.addEventListener("click", () => goTo(parseInt(dot.dataset.index, 10)));
  });

  prevBtn.addEventListener("click", () => goTo(currentIndex - 1));
  nextBtn.addEventListener("click", () => goTo(currentIndex + 1));

  viewport.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); goTo(currentIndex - 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); goTo(currentIndex + 1); }
  });

  window.addEventListener("resize", () => { measure(); updateVisual(0); });

  measure();
  updateVisual(0);
}

/* ==========================================================
   MODAL — SWIPE-DOWN-TO-CLOSE (3D)
   ========================================================== */
function initModalSwipeClose() {
  const modal = document.getElementById("recipeModal");
  if (!modal) return;
  let dragging = false;
  let startY = 0;
  let currentY = 0;

  modal.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button, a, input, select, label")) return;
    if (modal.scrollTop > 4) return;
    dragging = true;
    startY = e.clientY;
    currentY = 0;
    modal.style.transition = "none";
    try { modal.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
  });

  modal.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    currentY = Math.max(0, e.clientY - startY);
    const rotate = Math.min(currentY / 22, 12);
    const scale = 1 - Math.min(currentY / 2400, 0.08);
    modal.style.transform = `perspective(1200px) translateY(${currentY}px) rotateX(-${rotate.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
    modal.style.opacity = String(1 - Math.min(currentY / 500, 0.5));
  });

  function endDrag() {
    if (!dragging) return;
    dragging = false;
    modal.style.transition = "";
    const shouldClose = currentY > 140;
    modal.style.transform = "";
    modal.style.opacity = "";
    if (shouldClose) closeRecipe();
    currentY = 0;
  }

  modal.addEventListener("pointerup", endDrag);
  modal.addEventListener("pointercancel", endDrag);
}

/* ==========================================================
   RENDER RECIPES
   ========================================================== */
function getFilteredRecipes() {
  return RECIPES.filter((r) => {
    if (state.favoritesOnly && !favorites.includes(r.id)) return false;
    if (state.category !== "all" && r.category !== state.category && !r.tags.includes(state.category) && r.cuisine !== state.category) return false;
    if (state.cuisine !== "all" && r.cuisine !== state.cuisine) return false;
    if (state.difficulty !== "all" && r.difficulty !== state.difficulty) return false;
    if (state.time !== "all" && (r.prepTime + r.cookTime) > parseInt(state.time)) return false;
    if (state.search) {
      const q = state.search.toLowerCase();
      const haystack = (r.name + " " + r.description + " " + r.cuisine + " " + r.category + " " + r.ingredients.join(" ")).toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}

function renderRecipes() {
  const grid = document.getElementById("recipeGrid");
  const emptyState = document.getElementById("emptyState");
  const resultsCount = document.getElementById("resultsCount");
  const resultsTitle = document.getElementById("resultsTitle");

  const filtered = getFilteredRecipes();

  resultsTitle.textContent = state.favoritesOnly ? "Your favorites" : (state.category === "all" ? "All recipes" : state.category);
  resultsCount.textContent = `${filtered.length} recipe${filtered.length === 1 ? "" : "s"} found`;

  if (filtered.length === 0) {
    grid.innerHTML = "";
    renderEmptyState(state.favoritesOnly);
    emptyState.hidden = false;
    return;
  }
  emptyState.hidden = true;

  grid.innerHTML = filtered.map((r) => recipeCardHTML(r)).join("");

  grid.querySelectorAll(".fav-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleFavorite(parseInt(btn.dataset.id), btn);
    });
  });

  grid.querySelectorAll("[data-open-recipe]").forEach((el) => {
    el.addEventListener("click", () => openRecipe(parseInt(el.dataset.openRecipe)));
  });

  grid.querySelectorAll(".recipe-card").forEach((card) => attachCardTilt(card));
}

function recipeCardHTML(r) {
  const isFav = favorites.includes(r.id);
  const totalTime = r.prepTime + r.cookTime;
  return `
    <article class="recipe-card">
      <div class="recipe-card__media">
        <img src="${r.image}" alt="${escapeHTML(r.name)}" loading="lazy">
        <span class="recipe-card__tag">${escapeHTML(r.cuisine)}</span>
        <button class="fav-btn ${isFav ? "is-fav" : ""}" data-id="${r.id}" type="button" aria-pressed="${isFav}" aria-label="${isFav ? "Remove from favorites" : "Add to favorites"}">
          <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-10-9.3C.4 7.7 2.3 4 6 4c2.1 0 3.7 1.2 4.5 2.5C11.3 5.2 12.9 4 15 4c3.7 0 5.6 3.7 4 7.2-2.5 4.7-10 9.3-10 9.3z" fill="${isFav ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.8"/></svg>
        </button>
      </div>
      <div class="recipe-card__body">
        <span class="recipe-card__cuisine">${escapeHTML(r.category)}</span>
        <h3 class="recipe-card__name">${escapeHTML(r.name)}</h3>
        <p class="recipe-card__desc">${escapeHTML(r.description)}</p>
        <div class="recipe-card__meta">
          <span>⏱ ${totalTime} min</span>
          <span>◆ ${escapeHTML(r.difficulty)}</span>
          <span>🍽 ${r.servings}</span>
        </div>
      </div>
      <div class="recipe-card__footer">
        <button class="btn btn--secondary view-btn" data-open-recipe="${r.id}" type="button">View Recipe</button>
      </div>
    </article>
  `;
}

function renderEmptyState(isFavoritesEmpty) {
  const title = document.getElementById("emptyStateTitle");
  const text = document.getElementById("emptyStateText");
  const btn = document.getElementById("clearSearchBtn");
  if (isFavoritesEmpty) {
    title.textContent = "Your table is empty.";
    text.textContent = "Save recipes you want to cook later.";
    btn.textContent = "Explore Recipes";
  } else {
    title.textContent = "Nothing tasty showed up.";
    text.textContent = "Try another ingredient, cuisine, or dish.";
    btn.textContent = "Clear Search";
  }
}

function escapeHTML(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

/* ==========================================================
   FILTERING / SEARCH
   ========================================================== */
function populateCuisineFilter() {
  const select = document.getElementById("cuisineFilter");
  const cuisines = [...new Set(RECIPES.map((r) => r.cuisine))].sort();
  cuisines.forEach((c) => {
    const opt = document.createElement("option");
    opt.value = c;
    opt.textContent = c;
    select.appendChild(opt);
  });
}

function initializeFilters() {
  document.getElementById("chipRow").addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    document.querySelectorAll(".chip").forEach((c) => c.classList.remove("is-active"));
    chip.classList.add("is-active");
    state.category = chip.dataset.filter;
    renderRecipes();
  });

  document.getElementById("cuisineFilter").addEventListener("change", (e) => {
    state.cuisine = e.target.value;
    renderRecipes();
  });
  document.getElementById("difficultyFilter").addEventListener("change", (e) => {
    state.difficulty = e.target.value;
    renderRecipes();
  });
  document.getElementById("timeFilter").addEventListener("change", (e) => {
    state.time = e.target.value;
    renderRecipes();
  });

  const favToggleBtn = document.getElementById("favToggleBtn");
  favToggleBtn.addEventListener("click", () => {
    state.favoritesOnly = !state.favoritesOnly;
    favToggleBtn.setAttribute("aria-pressed", state.favoritesOnly);
    renderRecipes();
  });

  const searchForm = document.getElementById("searchForm");
  const searchInput = document.getElementById("searchInput");
  searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    searchRecipes(searchInput.value);
    document.getElementById("discover").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  searchInput.addEventListener("input", (e) => {
    searchRecipes(e.target.value);
  });

  document.getElementById("clearSearchBtn").addEventListener("click", () => {
    searchInput.value = "";
    state = { search: "", category: "all", cuisine: "all", difficulty: "all", time: "all", favoritesOnly: false };
    document.querySelectorAll(".chip").forEach((c) => c.classList.remove("is-active"));
    document.querySelector('.chip[data-filter="all"]').classList.add("is-active");
    document.getElementById("cuisineFilter").value = "all";
    document.getElementById("difficultyFilter").value = "all";
    document.getElementById("timeFilter").value = "all";
    document.getElementById("favToggleBtn").setAttribute("aria-pressed", "false");
    renderRecipes();
    // "Explore Recipes" (favorites-empty state) and "Clear Search" (search-empty state)
    // share this button — both land the user back on the full discovery grid.
    document.getElementById("discover").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  document.querySelectorAll("[data-footer-filter]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const filterVal = link.dataset.footerFilter;
      document.querySelectorAll(".chip").forEach((c) => {
        c.classList.toggle("is-active", c.dataset.filter === filterVal);
      });
      state.category = filterVal;
      renderRecipes();
      document.getElementById("discover").scrollIntoView({ behavior: "smooth" });
    });
  });
}

function searchRecipes(query) {
  state.search = query.trim();
  renderRecipes();
}

function filterRecipes() {
  renderRecipes();
}

/* ==========================================================
   FAVORITES
   ========================================================== */
function loadFavorites() {
  try {
    const stored = localStorage.getItem("savora-favorites");
    favorites = stored ? JSON.parse(stored) : [];
  } catch (err) {
    favorites = [];
  }
}

function saveFavorites() {
  try {
    localStorage.setItem("savora-favorites", JSON.stringify(favorites));
  } catch (err) {
    showToast("Couldn't save favorites in this browser.");
  }
}

function toggleFavorite(id, btnEl) {
  const idx = favorites.indexOf(id);
  const recipe = RECIPES.find((r) => r.id === id);
  if (idx > -1) {
    favorites.splice(idx, 1);
    if (btnEl) { btnEl.classList.remove("is-fav"); btnEl.setAttribute("aria-pressed", "false"); btnEl.setAttribute("aria-label", "Add to favorites"); }
    showToast(`Removed "${recipe.name}" from favorites`);
  } else {
    favorites.push(id);
    if (btnEl) { btnEl.classList.add("is-fav"); btnEl.setAttribute("aria-pressed", "true"); btnEl.setAttribute("aria-label", "Remove from favorites"); }
    showToast(`Saved "${recipe.name}" to favorites`);
  }
  if (btnEl) {
    btnEl.classList.remove("pop");
    void btnEl.offsetWidth;
    btnEl.classList.add("pop");
  }
  saveFavorites();
  if (state.favoritesOnly) renderRecipes();

  const modalFavBtn = document.getElementById("modalFavBtn");
  if (modalFavBtn && parseInt(modalFavBtn.dataset.id) === id) {
    const isFav = favorites.includes(id);
    modalFavBtn.classList.toggle("is-fav", isFav);
    modalFavBtn.textContent = isFav ? "★ Saved to Favorites" : "☆ Save to Favorites";
  }
}

/* ==========================================================
   RECIPE DETAIL MODAL
   ========================================================== */
function initializeModal() {
  document.getElementById("modalClose").addEventListener("click", closeRecipe);
  document.getElementById("modalOverlay").addEventListener("click", (e) => {
    if (e.target.id === "modalOverlay") closeRecipe();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeRecipe();
  });
  initModalSwipeClose();
}

function openRecipe(id) {
  const r = RECIPES.find((rec) => rec.id === id);
  if (!r) return;
  const overlay = document.getElementById("modalOverlay");
  const body = document.getElementById("modalBody");
  const isFav = favorites.includes(id);
  const totalTime = r.prepTime + r.cookTime;

  body.innerHTML = `
    <div class="modal__hero"><img src="${r.image}" alt="${escapeHTML(r.name)}"></div>
    <div class="modal__body">
      <p class="modal__cuisine">${escapeHTML(r.cuisine)} · ${escapeHTML(r.category)}</p>
      <h2 class="modal__title" id="modalTitle">${escapeHTML(r.name)}</h2>
      <p class="modal__desc">${escapeHTML(r.description)}</p>

      <div class="modal__stats">
        <div class="modal__stat"><strong>${r.prepTime}m</strong><span>Prep</span></div>
        <div class="modal__stat"><strong>${r.cookTime}m</strong><span>Cook</span></div>
        <div class="modal__stat"><strong>${totalTime}m</strong><span>Total</span></div>
        <div class="modal__stat"><strong>${r.servings}</strong><span>Servings</span></div>
      </div>

      <div class="modal__grid">
        <div>
          <h3 class="block-title">Ingredients</h3>
          <ul class="ingredient-list">
            ${r.ingredients.map((ing, i) => `<li><input type="checkbox" id="ing-${r.id}-${i}"><label for="ing-${r.id}-${i}">${escapeHTML(ing)}</label></li>`).join("")}
          </ul>
        </div>
        <div>
          <h3 class="block-title">Instructions</h3>
          <ol class="steps-list">
            ${r.instructions.map((step) => `<li>${escapeHTML(step)}</li>`).join("")}
          </ol>
        </div>
      </div>

      <div class="modal__actions">
        <button class="btn btn--primary" id="modalFavBtn" data-id="${r.id}" type="button">${isFav ? "★ Saved to Favorites" : "☆ Save to Favorites"}</button>
        <button class="btn btn--secondary" id="modalCloseBottom" type="button">Close</button>
      </div>
    </div>
  `;

  document.getElementById("modalFavBtn").classList.toggle("is-fav", isFav);
  document.getElementById("modalFavBtn").addEventListener("click", (e) => toggleFavorite(r.id, null));
  document.getElementById("modalCloseBottom").addEventListener("click", closeRecipe);

  overlay.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("modalClose").focus();
}

function closeRecipe() {
  const overlay = document.getElementById("modalOverlay");
  overlay.hidden = true;
  document.body.style.overflow = "";
}

/* ==========================================================
   VOICE SEARCH
   ========================================================== */
function initializeVoiceSearch() {
  const micBtn = document.getElementById("micBtn");
  const micStatus = document.getElementById("micStatus");
  const searchInput = document.getElementById("searchInput");

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    micBtn.addEventListener("click", () => {
      micStatus.textContent = "Voice search isn't supported in this browser — text search still works great.";
    });
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = "en-US";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  let isListening = false;

  micBtn.addEventListener("click", () => {
    if (isListening) {
      recognition.stop();
      return;
    }
    try {
      recognition.start();
    } catch (err) {
      micStatus.textContent = "Couldn't start voice search. Please try again.";
    }
  });

  recognition.addEventListener("start", () => {
    isListening = true;
    micBtn.classList.add("is-listening");
    micBtn.setAttribute("aria-pressed", "true");
    micStatus.textContent = "Listening…";
  });

  recognition.addEventListener("result", (event) => {
    const transcript = event.results[0][0].transcript;
    searchInput.value = transcript;
    searchRecipes(transcript);
    micStatus.textContent = `Searching for "${transcript}"`;
    document.getElementById("discover").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  recognition.addEventListener("error", (event) => {
    if (event.error === "not-allowed" || event.error === "permission-denied") {
      micStatus.textContent = "Microphone permission was denied. You can still search by typing.";
    } else if (event.error === "no-speech") {
      micStatus.textContent = "Didn't catch that — try again.";
    } else {
      micStatus.textContent = "Voice search had a hiccup. Please try again.";
    }
  });

  recognition.addEventListener("end", () => {
    isListening = false;
    micBtn.classList.remove("is-listening");
    micBtn.setAttribute("aria-pressed", "false");
  });
}

/* ==========================================================
   THEME
   ========================================================== */
function toggleTheme(initOnly) {
  const themeToggle = document.getElementById("themeToggle");

  let saved;
  try { saved = localStorage.getItem("savora-theme"); } catch (err) { saved = null; }
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = saved || (prefersDark ? "dark" : "light");
  applyTheme(initialTheme);

  if (initOnly) {
    themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      try { localStorage.setItem("savora-theme", next); } catch (err) { /* ignore */ }
    });
  }
}

function applyTheme(theme) {
  const themeToggle = document.getElementById("themeToggle");
  const mobileLabel = document.querySelector("#mobileThemeToggle span");
  if (theme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    themeToggle.setAttribute("aria-label", "Switch to light mode");
    themeToggle.setAttribute("aria-pressed", "true");
    if (mobileLabel) mobileLabel.textContent = "Light mode";
  } else {
    document.documentElement.removeAttribute("data-theme");
    themeToggle.setAttribute("aria-label", "Switch to dark mode");
    themeToggle.setAttribute("aria-pressed", "false");
    if (mobileLabel) mobileLabel.textContent = "Dark mode";
  }
}

/* ==========================================================
   NAVIGATION (mobile menu + favorites routing)
   ========================================================== */
function initializeNavigation() {
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobileMenu");
  let closeTimer;

  function openMenu() {
    clearTimeout(closeTimer);
    mobileMenu.hidden = false;
    // next frame, so the browser registers the starting (closed) styles before transitioning
    requestAnimationFrame(() => mobileMenu.classList.add("is-open"));
    hamburger.setAttribute("aria-expanded", "true");
    hamburger.setAttribute("aria-label", "Close menu");
    document.body.classList.add("menu-open");
  }

  function closeMenu() {
    if (mobileMenu.hidden) return;
    mobileMenu.classList.remove("is-open");
    hamburger.setAttribute("aria-expanded", "false");
    hamburger.setAttribute("aria-label", "Open menu");
    document.body.classList.remove("menu-open");
    // wait for the CSS transition to finish before removing from the layout/a11y tree
    clearTimeout(closeTimer);
    closeTimer = setTimeout(() => { mobileMenu.hidden = true; }, 300);
  }

  function isMenuOpen() {
    return hamburger.getAttribute("aria-expanded") === "true";
  }

  hamburger.addEventListener("click", () => {
    isMenuOpen() ? closeMenu() : openMenu();
  });

  // close on outside click
  document.addEventListener("click", (e) => {
    if (!isMenuOpen()) return;
    if (mobileMenu.contains(e.target) || hamburger.contains(e.target)) return;
    closeMenu();
  });

  // close on Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isMenuOpen()) closeMenu();
  });

  // close whenever a link inside the menu is used
  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  const mobileThemeBtn = document.getElementById("mobileThemeToggle");
  if (mobileThemeBtn) {
    mobileThemeBtn.addEventListener("click", () => {
      document.getElementById("themeToggle").click();
    });
  }

  initializeFavoritesNav();
}

/* Every link that points to #favorites (desktop nav, mobile menu, footer) should
   actually open the favorites view instead of doing nothing. One shared handler
   so there's no duplicated/inconsistent routing logic. */
function initializeFavoritesNav() {
  document.querySelectorAll('a[href="#favorites"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      showFavoritesView();
    });
  });
}

function showFavoritesView() {
  state.favoritesOnly = true;
  const favToggleBtn = document.getElementById("favToggleBtn");
  favToggleBtn.setAttribute("aria-pressed", "true");
  renderRecipes();
  document.getElementById("discover").scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ==========================================================
   TOAST
   ========================================================== */
let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

/* ==========================================================
   START
   ========================================================== */
document.addEventListener("DOMContentLoaded", initializeApp);
