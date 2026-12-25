// Hostel mess menu: data, database fallback and page logic.
        // API Configuration
        const API_URL = 'http://127.0.0.1:5000/api';
        
        // Fetch menu data from database
        async function fetchMenuFromDatabase() {
            try {
                const response = await fetch(`${API_URL}/mess/menu`);
                const data = await response.json();
                
                if (data.menus && data.menus.length > 0) {
                    // Convert database format to the format expected by the page
                    const convertedMenus = {
                        himalaya: {},
                        tulip: {},
                        kanchanaganga: {},
                        aravali: {}
                    };
                    
                    // Group by day and meal type
                    data.menus.forEach(menu => {
                        const day = menu.day.toLowerCase();
                        const mealType = menu.meal_type.toLowerCase();
                        const items = menu.items.split(',').map(item => ({
                            name: item.trim(),
                            description: '',
                            icon: '🍽️',
                            rating: 4.0
                        }));
                        
                        // Add to all hostels (you can customize this per hostel later)
                        ['himalaya', 'tulip', 'kanchanaganga', 'aravali'].forEach(hostel => {
                            if (!convertedMenus[hostel][day]) {
                                convertedMenus[hostel][day] = {};
                            }
                            convertedMenus[hostel][day][mealType] = items;
                        });
                    });
                    
                    return convertedMenus;
                }
            } catch (error) {
                console.error('Error fetching menu from database:', error);
            }
            return null;
        }
        
        // Menu data for each hostel organized by days of the week
        let hostelMenus = {
            himalaya: {
                monday: {
                    breakfast: [
    { name: "Idly", description: "Steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Mysore Bajji", description: "Deep-fried spicy fritters", icon: "🍥", rating: 4.3 },
    { name: "Wheat Rava Upma", description: "Savory porridge made from wheat semolina", icon: "🍚", rating: 4.0 },
    { name: "Tiffin Sambar", description: "South Indian lentil stew", icon: "🥘", rating: 4.3 },
    { name: "Peanut Chutney", description: "Creamy peanut-based chutney", icon: "🥜", rating: 4.1 },
    { name: "Mint Chutney", description: "Refreshing mint-flavored chutney", icon: "🌿", rating: 4.2 },
    { name: "Jam", description: "Fruit-based spread", icon: "🍓", rating: 3.9 },
    { name: "Bread", description: "Soft slices of fresh bread", icon: "🍞", rating: 4.0 },
    { name: "Cornflakes", description: "Crispy corn-based cereal", icon: "🥣", rating: 3.8 },
    { name: "Veg Sprouts", description: "Healthy sprouted legumes", icon: "🌱", rating: 4.1 },
    { name: "Veg Salad", description: "Mixed fresh vegetables", icon: "🥗", rating: 4.0 },
    { name: "Mayonnaise", description: "Smooth and creamy condiment", icon: "🧴", rating: 3.9 },
    { name: "Milk", description: "Hot or cold dairy drink", icon: "🥛", rating: 4.4 },
    { name: "Coffee", description: "Strong brewed coffee", icon: "☕", rating: 4.6 },
    { name: "Boiled Egg", description: "Perfectly boiled eggs", icon: "🥚", rating: 4.3 }
],
lunch: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Salad", description: "Fresh crunchy mix", icon: "🥗", rating: 4.1 },
    { name: "Chapati", description: "Soft Indian bread", icon: "🍞", rating: 4.3 },
    { name: "Sorakai 65", description: "Crispy bottle gourd fry", icon: "🥬", rating: 4.2 },
    { name: "Mix Veg Curry", description: "Assorted vegetables in spicy gravy", icon: "🥘", rating: 4.3 },
    { name: "Curry Leaves Rice", description: "Fragrant rice with curry leaves", icon: "🌿", rating: 4.2 },
    { name: "Mixed Dal", description: "Lentil medley with spices", icon: "🥣", rating: 4.0 },
    { name: "Mango Pickle", description: "Spicy and tangy pickle", icon: "🥭", rating: 4.1 },
    { name: "Brown Rice", description: "Nutritious brown rice", icon: "🍘", rating: 4.2 },
    { name: "Arikalu Millet", description: "Healthy millet variety", icon: "🌾", rating: 4.1 },
    { name: "Curd", description: "Plain yogurt", icon: "🥣", rating: 4.3 },
    { name: "Butter Milk", description: "Spiced yogurt drink", icon: "🥛", rating: 4.0 },
    { name: "Crispy Fried Potato", description: "Golden and crispy potato fries", icon: "🍟", rating: 4.4 }
],
snacks: [
    { name: "Pani Poori and Tea", description: "Crispy street snack with flavored water", icon: "🥟☕", rating: 4.5 },
    { name: "Milk", description: "Hot or cold dairy drink", icon: "🥛", rating: 4.2 }
],
dinner: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Mix Veg Salad", description: "Fresh veggie blend", icon: "🥗", rating: 4.1 },
    { name: "Idly", description: "Steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Chapati", description: "Whole wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Carrot Fry", description: "Sautéed spiced carrots", icon: "🥕", rating: 4.2 },
    { name: "Boiled Egg", description: "Protein-rich eggs", icon: "🥚", rating: 4.3 },
    { name: "Veg Sambar", description: "Lentil-based veg stew", icon: "🥘", rating: 4.4 },
    { name: "Peanut Chutney", description: "Spicy and creamy chutney", icon: "🥜", rating: 4.1 },
    { name: "Dhal Tadka", description: "Yellow lentils tempered with spices", icon: "🍲", rating: 4.3 },
    { name: "Vankaya Pachadi", description: "Brinjal (eggplant) chutney", icon: "🍆", rating: 4.2 },
    { name: "Curd", description: "Plain yogurt", icon: "🥣", rating: 4.3 },
    { name: "Mango Pickle", description: "Zesty mango condiment", icon: "🥭", rating: 4.1 },
    { name: "Semiya Kesari", description: "Sweet vermicelli dessert", icon: "🍮", rating: 4.5 }
]

                },
                tuesday: {
    
                   breakfast: [
    { name: "Idly", description: "Steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Onion Dosa", description: "Crispy crepe with caramelized onions", icon: "🥞", rating: 4.4 },
    { name: "Masala Poha", description: "Flattened rice cooked with spices", icon: "🍛", rating: 4.1 },
    { name: "Tiffin Sambar", description: "Lentil stew with vegetables", icon: "🥘", rating: 4.3 },
    { name: "Coconut Chutney", description: "Creamy chutney made with coconut", icon: "🥥", rating: 4.2 },
    { name: "Onion Chutney", description: "Spicy chutney made with onions", icon: "🧅", rating: 4.0 },
    { name: "Jam", description: "Sweet fruit preserve", icon: "🍓", rating: 3.9 },
    { name: "Bread", description: "Soft bread slices", icon: "🍞", rating: 4.0 },
    { name: "Cornflakes", description: "Crispy cereal flakes", icon: "🥣", rating: 3.8 },
    { name: "Veg Sprouts", description: "Nutritious sprouted legumes", icon: "🌱", rating: 4.1 },
    { name: "Veg Salad", description: "Fresh chopped vegetables", icon: "🥗", rating: 4.0 },
    { name: "Mayonnaise", description: "Creamy dressing", icon: "🧴", rating: 3.9 },
    { name: "Milk", description: "Fresh dairy milk", icon: "🥛", rating: 4.4 },
    { name: "Coffee", description: "Strong brewed beverage", icon: "☕", rating: 4.6 },
    { name: "Boiled Egg", description: "Perfectly cooked eggs", icon: "🥚", rating: 4.3 }
],
lunch: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Salad", description: "Fresh veggie mix", icon: "🥗", rating: 4.1 },
    { name: "Chapati", description: "Soft whole wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Ladies Finger Fry", description: "Crispy okra fry", icon: "🟩", rating: 4.2 },
    { name: "Aloo Green Peas Curry", description: "Potatoes and peas in spicy gravy", icon: "🥔", rating: 4.3 },
    { name: "Tomato Rice", description: "Tangy tomato-flavored rice", icon: "🍅", rating: 4.2 },
    { name: "Yellow Dal", description: "Tempered yellow lentils", icon: "🍲", rating: 4.1 },
    { name: "Cauliflower Pickle", description: "Spicy cauliflower preserve", icon: "🥦", rating: 4.0 },
    { name: "Brown Rice", description: "Healthy whole grain rice", icon: "🍘", rating: 4.2 },
    { name: "Oodalu Millet", description: "Nutritious millet variety", icon: "🌾", rating: 4.1 },
    { name: "Curd", description: "Plain yogurt", icon: "🥣", rating: 4.3 },
    { name: "Butter Milk", description: "Spiced yogurt drink", icon: "🥛", rating: 4.0 },
    { name: "Crispy Fried Potato", description: "Golden fried potato slices", icon: "🍟", rating: 4.4 }
],
snacks: [
    { name: "Dilpasand and Tea", description: "Sweet puff pastry with tea", icon: "🥮☕", rating: 4.4 },
    { name: "Milk", description: "Fresh hot or cold milk", icon: "🥛", rating: 4.2 }
],
dinner: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Mix Veg Salad", description: "Colorful veggie blend", icon: "🥗", rating: 4.1 },
    { name: "Idly", description: "Soft steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Chapati", description: "Whole wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Egg Burji", description: "Spicy scrambled eggs", icon: "🍳", rating: 4.4 },
    { name: "Channa Masala", description: "Chickpeas cooked in rich gravy", icon: "🫘", rating: 4.3 },
    { name: "Sambar", description: "Lentil stew with vegetables", icon: "🥘", rating: 4.4 },
    { name: "Coconut Chutney", description: "Chutney made from fresh coconut", icon: "🥥", rating: 4.2 },
    { name: "Rajma Dhal", description: "Kidney beans in spiced curry", icon: "🍛", rating: 4.3 },
    { name: "Dondakai Pachadi", description: "Ivy gourd chutney", icon: "🌿", rating: 4.2 },
    { name: "Curd", description: "Thick yogurt", icon: "🥣", rating: 4.3 },
    { name: "Cauliflower Pickle", description: "Spicy cauliflower condiment", icon: "🥦", rating: 4.0 },
    { name: "Fried Rice", description: "Rice stir-fried with vegetables", icon: "🍚", rating: 4.5 }
]

                },
                wednesday: {
                    breakfast: [
    { name: "Idly", description: "Soft steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Rava Upma", description: "Semolina cooked with spices and veggies", icon: "🍲", rating: 4.1 },
    { name: "Attukulu Upma", description: "Beaten rice cooked with veggies", icon: "🍛", rating: 4.0 },
    { name: "Tiffin Sambar", description: "South Indian lentil soup", icon: "🥘", rating: 4.3 },
    { name: "Ginger Palli Chutney", description: "Spicy ginger and peanut chutney", icon: "🌶️", rating: 4.2 },
    { name: "Tomato Chutney", description: "Tangy chutney made with tomatoes", icon: "🍅", rating: 4.1 },
    { name: "Jam", description: "Sweet fruit preserve", icon: "🍓", rating: 3.9 },
    { name: "Bread", description: "Soft bread slices", icon: "🍞", rating: 4.0 },
    { name: "Cornflakes", description: "Crispy corn cereal", icon: "🥣", rating: 3.8 },
    { name: "Veg Sprouts", description: "Nutritious sprouted legumes", icon: "🌱", rating: 4.1 },
    { name: "Veg Salad", description: "Fresh chopped vegetable salad", icon: "🥗", rating: 4.0 },
    { name: "Mayonnaise", description: "Creamy condiment", icon: "🧴", rating: 3.9 },
    { name: "Milk", description: "Hot or cold dairy milk", icon: "🥛", rating: 4.4 },
    { name: "Coffee", description: "Strong brewed coffee", icon: "☕", rating: 4.6 },
    { name: "Boiled Egg", description: "Hard-boiled egg", icon: "🥚", rating: 4.3 }
],
lunch: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Salad", description: "Fresh veggie mix", icon: "🥗", rating: 4.1 },
    { name: "Chapati", description: "Whole wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Alu Mudhkura", description: "Potatoes cooked with amaranth leaves", icon: "🥬", rating: 4.2 },
    { name: "Tomato Louki Channa", description: "Bottle gourd and chickpea curry", icon: "🍅", rating: 4.2 },
    { name: "Green Peas Rice", description: "Rice flavored with green peas", icon: "🌾", rating: 4.3 },
    { name: "Dal Makhani", description: "Creamy black lentil curry", icon: "🍛", rating: 4.4 },
    { name: "Mango Pickle", description: "Spicy raw mango condiment", icon: "🥭", rating: 4.1 },
    { name: "Brown Rice", description: "Whole grain healthy rice", icon: "🍘", rating: 4.2 },
    { name: "Samalu Millet", description: "Traditional millet rice", icon: "🌾", rating: 4.0 },
    { name: "Curd", description: "Plain yogurt", icon: "🥣", rating: 4.3 },
    { name: "Butter Milk", description: "Spiced yogurt drink", icon: "🥛", rating: 4.1 },
    { name: "Crispy Fried Potato", description: "Golden crispy potato wedges", icon: "🍟", rating: 4.4 }
],
snacks: [
    { name: "Masala Palli", description: "Spiced peanuts", icon: "🥜", rating: 4.3 },
    { name: "Badam Milk", description: "Almond-flavored sweet milk", icon: "🥛", rating: 4.5 }
],
dinner: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Mix Veg Salad", description: "Colorful salad with fresh veggies", icon: "🥗", rating: 4.1 },
    { name: "Idly", description: "Soft steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Chapati", description: "Soft whole wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Methi Paneer", description: "Fenugreek and paneer curry", icon: "🧀", rating: 4.4 },
    { name: "Chicken Curry", description: "Spicy chicken in gravy", icon: "🍗", rating: 4.5 },
    { name: "Rasam", description: "South Indian spicy tamarind soup", icon: "🥣", rating: 4.3 },
    { name: "Ginger Palli Chutney", description: "Zesty ginger and peanut chutney", icon: "🌶️", rating: 4.2 },
    { name: "Dal Pancharatan", description: "Mix of five lentils cooked with spices", icon: "🍲", rating: 4.4 },
    { name: "Onion Pachadi", description: "Onion-based tangy chutney", icon: "🧅", rating: 4.1 },
    { name: "Curd", description: "Thick natural yogurt", icon: "🥣", rating: 4.3 },
    { name: "Mango Pickle", description: "Tangy and spicy mango pickle", icon: "🥭", rating: 4.1 },
    { name: "Fried Rice", description: "Rice tossed with veggies and spices", icon: "🍚", rating: 4.5 }
]

                },
                thursday: {
                    breakfast: [
    { name: "Idly", description: "Soft steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Chapati", description: "Whole wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Wheat Veg Upma", description: "Wholesome upma with vegetables", icon: "🍲", rating: 4.1 },
    { name: "Tiffin Sambar", description: "Flavorful lentil soup", icon: "🥘", rating: 4.3 },
    { name: "Garlic Coconut Chutney", description: "Chutney with coconut and garlic twist", icon: "🧄", rating: 4.2 },
    { name: "Coriander Chutney", description: "Fresh chutney made from coriander leaves", icon: "🌿", rating: 4.1 },
    { name: "Jam", description: "Sweet fruit preserve", icon: "🍓", rating: 3.9 },
    { name: "Bread", description: "Soft bread slices", icon: "🍞", rating: 4.0 },
    { name: "Cornflakes", description: "Crunchy breakfast cereal", icon: "🥣", rating: 3.8 },
    { name: "Veg Sprouts", description: "Nutritious sprouted beans", icon: "🌱", rating: 4.1 },
    { name: "Veg Salad", description: "Fresh salad with seasonal vegetables", icon: "🥗", rating: 4.0 },
    { name: "Mayonnaise", description: "Creamy and tangy spread", icon: "🧴", rating: 3.9 },
    { name: "Milk", description: "Hot or cold fresh milk", icon: "🥛", rating: 4.4 },
    { name: "Coffee", description: "Aromatic hot coffee", icon: "☕", rating: 4.6 },
    { name: "Boiled Egg", description: "Protein-rich boiled egg", icon: "🥚", rating: 4.3 }
],
lunch: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Salad", description: "Crunchy fresh vegetables", icon: "🥗", rating: 4.1 },
    { name: "Chapati", description: "Soft wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Dondakai 65", description: "Crispy fried ivy gourd", icon: "🍽️", rating: 4.2 },
    { name: "Cabbage Aloo Curry", description: "Cabbage and potato curry", icon: "🥬", rating: 4.2 },
    { name: "Kitchadi", description: "Savory rice and lentil dish", icon: "🍛", rating: 4.3 },
    { name: "Dal Tadka", description: "Spiced yellow lentils", icon: "🥣", rating: 4.4 },
    { name: "Cauliflower Pickle", description: "Spicy pickle made with cauliflower", icon: "🥒", rating: 4.1 },
    { name: "Brown Rice", description: "Nutritious whole grain rice", icon: "🍘", rating: 4.2 },
    { name: "Korralu Millet", description: "High-fiber foxtail millet", icon: "🌾", rating: 4.0 },
    { name: "Curd", description: "Plain yogurt", icon: "🥣", rating: 4.3 },
    { name: "Butter Milk", description: "Cooling spiced yogurt drink", icon: "🥛", rating: 4.1 },
    { name: "Crispy Fried Potato", description: "Crispy potato bites", icon: "🍟", rating: 4.4 }
],
snacks: [
    { name: "Pastry", description: "Soft and sweet baked dessert", icon: "🧁", rating: 4.4 },
    { name: "Tea", description: "Refreshing Indian tea", icon: "🍵", rating: 4.5 },
    { name: "Milk", description: "Hot/cold dairy milk", icon: "🥛", rating: 4.3 }
],
dinner: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Mix Veg Salad", description: "Chopped vegetables with dressing", icon: "🥗", rating: 4.1 },
    { name: "Idly", description: "Soft steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Chapati", description: "Whole wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Potato Chips", description: "Crispy deep-fried potato slices", icon: "🥔", rating: 4.2 },
    { name: "Tindle Masala", description: "Tindle meat substitute in spicy masala", icon: "🌱", rating: 4.3 },
    { name: "Egg Curry", description: "Spiced egg gravy", icon: "🍛", rating: 4.4 },
    { name: "Garlic Coconut Chutney", description: "Chutney with garlic and coconut", icon: "🧄", rating: 4.2 },
    { name: "Yellow Mong Dal Fry", description: "Fried mung dal with spices", icon: "🍲", rating: 4.3 },
    { name: "Soorakai Pachadi", description: "Bottle gourd chutney", icon: "🥒", rating: 4.1 },
    { name: "Curd", description: "Plain thick yogurt", icon: "🥣", rating: 4.3 },
    { name: "Cauliflower Pickle", description: "Tangy cauliflower-based pickle", icon: "🥬", rating: 4.1 },
    { name: "Banana", description: "Fresh ripe banana", icon: "🍌", rating: 4.5 }
]

                },
                friday: {
                   breakfast: [
    { name: "Idly", description: "Soft steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Attukulu", description: "Flattened rice preparation", icon: "🍚", rating: 4.1 },
    { name: "Tomato Rawa Bath", description: "Semolina upma with tangy tomato flavor", icon: "🍅", rating: 4.2 },
    { name: "Tiffin Sambar", description: "Spiced lentil curry", icon: "🥘", rating: 4.3 },
    { name: "Mirchi Palli Chutney", description: "Spicy green chili and peanut chutney", icon: "🌶️", rating: 4.2 },
    { name: "Ginger Chutney", description: "Tangy and spicy ginger-based chutney", icon: "🫚", rating: 4.1 },
    { name: "Jam", description: "Fruit-flavored preserve", icon: "🍓", rating: 3.9 },
    { name: "Bread", description: "Soft baked bread slices", icon: "🍞", rating: 4.0 },
    { name: "Cornflakes", description: "Crispy breakfast cereal", icon: "🥣", rating: 3.8 },
    { name: "Veg Sprouts", description: "Protein-packed sprouted legumes", icon: "🌱", rating: 4.2 },
    { name: "Veg Salad", description: "Fresh veggie mix with dressing", icon: "🥗", rating: 4.1 },
    { name: "Mayonnaise", description: "Creamy and tangy spread", icon: "🧴", rating: 3.9 },
    { name: "Milk", description: "Hot or cold dairy milk", icon: "🥛", rating: 4.3 },
    { name: "Coffee", description: "Aromatic brewed coffee", icon: "☕", rating: 4.6 },
    { name: "Boiled Egg", description: "Simple and nutritious boiled egg", icon: "🥚", rating: 4.3 }
],
lunch: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Salad", description: "Fresh crunchy veggies", icon: "🥗", rating: 4.1 },
    { name: "Chapati", description: "Soft whole wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Gabbage Pakodi", description: "Crispy cabbage fritters", icon: "🍽️", rating: 4.2 },
    { name: "Alu Capsicum Masala", description: "Spicy potato and capsicum curry", icon: "🥔", rating: 4.3 },
    { name: "Mango Rice", description: "Tangy rice dish with raw mango", icon: "🥭", rating: 4.4 },
    { name: "Rajma Dal", description: "Kidney beans curry", icon: "🍛", rating: 4.3 },
    { name: "Mango Pickle", description: "Spicy Indian mango pickle", icon: "🥒", rating: 4.2 },
    { name: "Brown Rice", description: "Whole grain rice", icon: "🍘", rating: 4.2 },
    { name: "Oodalu Millet", description: "Barnyard millet cooked soft", icon: "🌾", rating: 4.0 },
    { name: "Curd", description: "Plain set yogurt", icon: "🥣", rating: 4.3 },
    { name: "Butter Milk", description: "Cool and spiced yogurt drink", icon: "🥛", rating: 4.2 },
    { name: "Crispy Fried Potato", description: "Golden fried potato slices", icon: "🍟", rating: 4.4 }
],
snacks: [
    { name: "Basundi", description: "Sweet thickened milk dessert", icon: "🍮", rating: 4.5 },
    { name: "Tea", description: "Traditional Indian spiced tea", icon: "🍵", rating: 4.5 },
    { name: "Milk", description: "Fresh hot/cold milk", icon: "🥛", rating: 4.3 }
],
dinner: [
    { name: "Plain Rice", description: "Simple steamed rice", icon: "🍚", rating: 4.0 },
    { name: "Mix Veg Salad", description: "Colorful mix of vegetables", icon: "🥗", rating: 4.1 },
    { name: "Idly", description: "Fluffy rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Chapati", description: "Whole wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Cabbage Fry", description: "Stir-fried cabbage with spices", icon: "🥬", rating: 4.2 },
    { name: "Chicken Curry", description: "Spicy chicken in rich gravy", icon: "🍗", rating: 4.5 },
    { name: "Veg Sambar", description: "Vegetable lentil stew", icon: "🥘", rating: 4.3 },
    { name: "Mirchi Palli Chutney", description: "Spicy chili and peanut chutney", icon: "🌶️", rating: 4.2 },
    { name: "Yellow Dal Masala", description: "Spiced yellow lentils", icon: "🍲", rating: 4.3 },
    { name: "Gongura Pachadi", description: "Tangy chutney with sorrel leaves", icon: "🌿", rating: 4.4 },
    { name: "Curd", description: "Smooth plain yogurt", icon: "🥣", rating: 4.3 },
    { name: "Mango Pickle", description: "Spicy mango-based condiment", icon: "🥭", rating: 4.2 },
    { name: "Fried Rice", description: "Stir-fried rice with vegetables", icon: "🍛", rating: 4.4 }
]

                },
                saturday: {
                    breakfast: [
    { name: "Idly", description: "Steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Uthappam", description: "Thick pancake with vegetables", icon: "🥞", rating: 4.3 },
    { name: "Tomato Bath", description: "South Indian tomato-flavored rice", icon: "🍅", rating: 4.2 },
    { name: "Sambar", description: "Lentil stew with vegetables", icon: "🥘", rating: 4.4 },
    { name: "Ginger Coconut Chutney", description: "Chutney made with ginger and coconut", icon: "🫚", rating: 4.1 },
    { name: "Dal Chutney", description: "Spicy chutney made from lentils", icon: "🌶️", rating: 4.0 },
    { name: "Jam", description: "Sweet fruit preserve", icon: "🍓", rating: 3.9 },
    { name: "Bread", description: "Soft baked bread slices", icon: "🍞", rating: 4.0 },
    { name: "Cornflakes", description: "Crunchy breakfast cereal", icon: "🥣", rating: 3.8 },
    { name: "Veg Sprouts", description: "Nutritious sprouted lentils", icon: "🌱", rating: 4.2 },
    { name: "Veg Salad", description: "Fresh mixed vegetables", icon: "🥗", rating: 4.1 },
    { name: "Mayonnaise", description: "Creamy condiment", icon: "🧴", rating: 3.9 },
    { name: "Milk", description: "Hot or cold milk", icon: "🥛", rating: 4.3 },
    { name: "Coffee", description: "Hot brewed coffee", icon: "☕", rating: 4.6 },
    { name: "Boiled Egg", description: "Nutritious boiled egg", icon: "🥚", rating: 4.3 }
],
lunch: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Salad", description: "Fresh crunchy salad", icon: "🥗", rating: 4.1 },
    { name: "Chapati", description: "Whole wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Fryams", description: "Crispy fried wafers", icon: "🍘", rating: 4.2 },
    { name: "Alu Kabuli Channa Masala", description: "Potato and chickpea curry", icon: "🥔", rating: 4.3 },
    { name: "Tamarind Rice", description: "Tangy rice dish with tamarind", icon: "🍛", rating: 4.4 },
    { name: "Dal Pancharatan", description: "Mixed lentil curry", icon: "🍲", rating: 4.3 },
    { name: "Cauliflower Pickle", description: "Spicy cauliflower pickle", icon: "🥒", rating: 4.2 },
    { name: "Brown Rice", description: "Nutty whole grain rice", icon: "🍘", rating: 4.2 },
    { name: "Samalu Millet", description: "Nutritious little millet", icon: "🌾", rating: 4.0 },
    { name: "Curd", description: "Set yogurt", icon: "🥣", rating: 4.3 },
    { name: "Butter Milk", description: "Refreshing spiced drink", icon: "🥛", rating: 4.2 },
    { name: "Crispy Fried Potato", description: "Crunchy fried potato", icon: "🍟", rating: 4.4 }
],
snacks: [
    { name: "Mirchi Baji", description: "Fried green chili fritters", icon: "🌶️", rating: 4.4 },
    { name: "Tea", description: "Traditional Indian tea", icon: "🍵", rating: 4.5 },
    { name: "Milk", description: "Hot/cold milk", icon: "🥛", rating: 4.3 }
],
dinner: [
    { name: "Plain Rice", description: "Steamed plain rice", icon: "🍚", rating: 4.0 },
    { name: "Mix Veg Salad", description: "Fresh vegetables with dressing", icon: "🥗", rating: 4.1 },
    { name: "Idly", description: "Soft steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Chapati", description: "Whole wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Alu Chips", description: "Crispy potato chips", icon: "🥔", rating: 4.3 },
    { name: "Beans Carrot Kurma", description: "Creamy curry with beans and carrots", icon: "🥕", rating: 4.4 },
    { name: "Pappu Saru Rasam", description: "Lentil and tamarind soup", icon: "🥘", rating: 4.2 },
    { name: "Ginger Coconut Chutney", description: "Spicy ginger and coconut chutney", icon: "🫚", rating: 4.2 },
    { name: "Yellow Mong Dal", description: "Spiced yellow moong lentils", icon: "🍲", rating: 4.3 },
    { name: "Bendakai Pachadi", description: "Spicy okra chutney", icon: "🧄", rating: 4.2 },
    { name: "Curd", description: "Smooth yogurt", icon: "🥣", rating: 4.3 },
    { name: "Cauliflower Pickle", description: "Tangy cauliflower pickle", icon: "🥒", rating: 4.2 },
    { name: "Fried Rice", description: "Rice stir-fried with veggies", icon: "🍛", rating: 4.4 }
]

                },
                sunday: {
                   breakfast: [
    { name: "Idly", description: "Steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Semiya Bath", description: "Vermicelli cooked with spices", icon: "🍝", rating: 4.0 },
    { name: "Tiffin Sambar", description: "Lentil stew with vegetables", icon: "🥘", rating: 4.3 },
    { name: "Garlic Peanut Chutney", description: "Spicy chutney made with garlic and peanuts", icon: "🌶️", rating: 4.1 },
    { name: "Onion & Tomato Chutney", description: "Tangy onion-tomato mix", icon: "🧅", rating: 4.2 },
    { name: "Jam", description: "Fruit jam spread", icon: "🍓", rating: 3.9 },
    { name: "Bread", description: "Freshly baked slices", icon: "🍞", rating: 4.0 },
    { name: "Cornflakes", description: "Crunchy breakfast cereal", icon: "🥣", rating: 3.8 },
    { name: "Veg Sprouts", description: "Nutritious sprouted legumes", icon: "🌱", rating: 4.1 },
    { name: "Veg Salad", description: "Mixed vegetable salad", icon: "🥗", rating: 4.0 },
    { name: "Mayonnaise", description: "Creamy dressing", icon: "🧴", rating: 3.9 },
    { name: "Milk", description: "Hot or cold dairy milk", icon: "🥛", rating: 4.4 },
    { name: "Coffee", description: "Brewed filter coffee", icon: "☕", rating: 4.6 },
    { name: "Boiled Egg", description: "Perfectly boiled eggs", icon: "🥚", rating: 4.3 }
],
lunch: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Salad", description: "Fresh vegetable mix", icon: "🥗", rating: 4.1 },
    { name: "Chapati", description: "Whole wheat Indian flatbread", icon: "🍞", rating: 4.3 },
    { name: "Alu Pusa Fry", description: "Fried potatoes with spices", icon: "🥔", rating: 4.2 },
    { name: "Paneer Capsicum", description: "Cottage cheese with bell peppers", icon: "🧀", rating: 4.4 },
    { name: "Veg Biryani", description: "Spiced rice with vegetables", icon: "🍛", rating: 4.5 },
    { name: "Veg Katta", description: "Vegetarian curry with a tangy twist", icon: "🥘", rating: 4.0 },
    { name: "Mango Pickle", description: "Spicy mango pickle", icon: "🥭", rating: 4.1 },
    { name: "Chicken Masala", description: "Spicy chicken curry", icon: "🍗", rating: 4.6 },
    { name: "Curd", description: "Plain yogurt", icon: "🥣", rating: 4.3 },
    { name: "Onion Raitha", description: "Yogurt with onion slices", icon: "🧅", rating: 4.2 }
],
snacks: [
    { name: "Biscuit and Tea", description: "Light evening snack", icon: "🍪☕", rating: 4.0 },
    { name: "Milk", description: "Hot or cold dairy milk", icon: "🥛", rating: 4.2 }
],
dinner: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Veg Salad", description: "Fresh vegetable mix", icon: "🥗", rating: 4.1 },
    { name: "Chapati", description: "Whole wheat Indian flatbread", icon: "🍞", rating: 4.3 },
    { name: "Carrot Beans White Peas Dry", description: "Dry sabzi with carrot, beans and peas", icon: "🥕", rating: 4.2 },
    { name: "Garlic Peanut Chutney", description: "Spicy chutney with garlic and peanuts", icon: "🌶️", rating: 4.1 },
    { name: "Rasam", description: "Spicy South Indian soup", icon: "🍲", rating: 4.4 },
    { name: "Kandhi Pachadi", description: "Toor dal chutney", icon: "🥣", rating: 4.0 },
    { name: "Curd", description: "Plain yogurt", icon: "🥣", rating: 4.3 },
    { name: "Mango Pickle", description: "Spicy mango pickle", icon: "🥭", rating: 4.1 },
    { name: "Fried Rice", description: "Stir-fried rice with vegetables", icon: "🍚", rating: 4.4 }
]

                }
            },
            tulip: {
                monday: {
                    breakfast: [
    { name: "Idly", description: "Steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Mysore Bajji", description: "Deep-fried spicy fritters", icon: "🍥", rating: 4.3 },
    { name: "Wheat Rava Upma", description: "Savory porridge made from wheat semolina", icon: "🍚", rating: 4.0 },
    { name: "Tiffin Sambar", description: "South Indian lentil stew", icon: "🥘", rating: 4.3 },
    { name: "Peanut Chutney", description: "Creamy peanut-based chutney", icon: "🥜", rating: 4.1 },
    { name: "Mint Chutney", description: "Refreshing mint-flavored chutney", icon: "🌿", rating: 4.2 },
    { name: "Jam", description: "Fruit-based spread", icon: "🍓", rating: 3.9 },
    { name: "Bread", description: "Soft slices of fresh bread", icon: "🍞", rating: 4.0 },
    { name: "Cornflakes", description: "Crispy corn-based cereal", icon: "🥣", rating: 3.8 },
    { name: "Veg Sprouts", description: "Healthy sprouted legumes", icon: "🌱", rating: 4.1 },
    { name: "Veg Salad", description: "Mixed fresh vegetables", icon: "🥗", rating: 4.0 },
    { name: "Mayonnaise", description: "Smooth and creamy condiment", icon: "🧴", rating: 3.9 },
    { name: "Milk", description: "Hot or cold dairy drink", icon: "🥛", rating: 4.4 },
    { name: "Coffee", description: "Strong brewed coffee", icon: "☕", rating: 4.6 },
    { name: "Boiled Egg", description: "Perfectly boiled eggs", icon: "🥚", rating: 4.3 }
],
lunch: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Salad", description: "Fresh crunchy mix", icon: "🥗", rating: 4.1 },
    { name: "Chapati", description: "Soft Indian bread", icon: "🍞", rating: 4.3 },
    { name: "Sorakai 65", description: "Crispy bottle gourd fry", icon: "🥬", rating: 4.2 },
    { name: "Mix Veg Curry", description: "Assorted vegetables in spicy gravy", icon: "🥘", rating: 4.3 },
    { name: "Curry Leaves Rice", description: "Fragrant rice with curry leaves", icon: "🌿", rating: 4.2 },
    { name: "Mixed Dal", description: "Lentil medley with spices", icon: "🥣", rating: 4.0 },
    { name: "Mango Pickle", description: "Spicy and tangy pickle", icon: "🥭", rating: 4.1 },
    { name: "Brown Rice", description: "Nutritious brown rice", icon: "🍘", rating: 4.2 },
    { name: "Arikalu Millet", description: "Healthy millet variety", icon: "🌾", rating: 4.1 },
    { name: "Curd", description: "Plain yogurt", icon: "🥣", rating: 4.3 },
    { name: "Butter Milk", description: "Spiced yogurt drink", icon: "🥛", rating: 4.0 },
    { name: "Crispy Fried Potato", description: "Golden and crispy potato fries", icon: "🍟", rating: 4.4 }
],
snacks: [
    { name: "Pani Poori and Tea", description: "Crispy street snack with flavored water", icon: "🥟☕", rating: 4.5 },
    { name: "Milk", description: "Hot or cold dairy drink", icon: "🥛", rating: 4.2 }
],
dinner: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Mix Veg Salad", description: "Fresh veggie blend", icon: "🥗", rating: 4.1 },
    { name: "Idly", description: "Steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Chapati", description: "Whole wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Carrot Fry", description: "Sautéed spiced carrots", icon: "🥕", rating: 4.2 },
    { name: "Boiled Egg", description: "Protein-rich eggs", icon: "🥚", rating: 4.3 },
    { name: "Veg Sambar", description: "Lentil-based veg stew", icon: "🥘", rating: 4.4 },
    { name: "Peanut Chutney", description: "Spicy and creamy chutney", icon: "🥜", rating: 4.1 },
    { name: "Dhal Tadka", description: "Yellow lentils tempered with spices", icon: "🍲", rating: 4.3 },
    { name: "Vankaya Pachadi", description: "Brinjal (eggplant) chutney", icon: "🍆", rating: 4.2 },
    { name: "Curd", description: "Plain yogurt", icon: "🥣", rating: 4.3 },
    { name: "Mango Pickle", description: "Zesty mango condiment", icon: "🥭", rating: 4.1 },
    { name: "Semiya Kesari", description: "Sweet vermicelli dessert", icon: "🍮", rating: 4.5 }
]

                },
                tuesday: {
    
                   breakfast: [
    { name: "Idly", description: "Steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Onion Dosa", description: "Crispy crepe with caramelized onions", icon: "🥞", rating: 4.4 },
    { name: "Masala Poha", description: "Flattened rice cooked with spices", icon: "🍛", rating: 4.1 },
    { name: "Tiffin Sambar", description: "Lentil stew with vegetables", icon: "🥘", rating: 4.3 },
    { name: "Coconut Chutney", description: "Creamy chutney made with coconut", icon: "🥥", rating: 4.2 },
    { name: "Onion Chutney", description: "Spicy chutney made with onions", icon: "🧅", rating: 4.0 },
    { name: "Jam", description: "Sweet fruit preserve", icon: "🍓", rating: 3.9 },
    { name: "Bread", description: "Soft bread slices", icon: "🍞", rating: 4.0 },
    { name: "Cornflakes", description: "Crispy cereal flakes", icon: "🥣", rating: 3.8 },
    { name: "Veg Sprouts", description: "Nutritious sprouted legumes", icon: "🌱", rating: 4.1 },
    { name: "Veg Salad", description: "Fresh chopped vegetables", icon: "🥗", rating: 4.0 },
    { name: "Mayonnaise", description: "Creamy dressing", icon: "🧴", rating: 3.9 },
    { name: "Milk", description: "Fresh dairy milk", icon: "🥛", rating: 4.4 },
    { name: "Coffee", description: "Strong brewed beverage", icon: "☕", rating: 4.6 },
    { name: "Boiled Egg", description: "Perfectly cooked eggs", icon: "🥚", rating: 4.3 }
],
lunch: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Salad", description: "Fresh veggie mix", icon: "🥗", rating: 4.1 },
    { name: "Chapati", description: "Soft whole wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Ladies Finger Fry", description: "Crispy okra fry", icon: "🟩", rating: 4.2 },
    { name: "Aloo Green Peas Curry", description: "Potatoes and peas in spicy gravy", icon: "🥔", rating: 4.3 },
    { name: "Tomato Rice", description: "Tangy tomato-flavored rice", icon: "🍅", rating: 4.2 },
    { name: "Yellow Dal", description: "Tempered yellow lentils", icon: "🍲", rating: 4.1 },
    { name: "Cauliflower Pickle", description: "Spicy cauliflower preserve", icon: "🥦", rating: 4.0 },
    { name: "Brown Rice", description: "Healthy whole grain rice", icon: "🍘", rating: 4.2 },
    { name: "Oodalu Millet", description: "Nutritious millet variety", icon: "🌾", rating: 4.1 },
    { name: "Curd", description: "Plain yogurt", icon: "🥣", rating: 4.3 },
    { name: "Butter Milk", description: "Spiced yogurt drink", icon: "🥛", rating: 4.0 },
    { name: "Crispy Fried Potato", description: "Golden fried potato slices", icon: "🍟", rating: 4.4 }
],
snacks: [
    { name: "Dilpasand and Tea", description: "Sweet puff pastry with tea", icon: "🥮☕", rating: 4.4 },
    { name: "Milk", description: "Fresh hot or cold milk", icon: "🥛", rating: 4.2 }
],
dinner: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Mix Veg Salad", description: "Colorful veggie blend", icon: "🥗", rating: 4.1 },
    { name: "Idly", description: "Soft steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Chapati", description: "Whole wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Egg Burji", description: "Spicy scrambled eggs", icon: "🍳", rating: 4.4 },
    { name: "Channa Masala", description: "Chickpeas cooked in rich gravy", icon: "🫘", rating: 4.3 },
    { name: "Sambar", description: "Lentil stew with vegetables", icon: "🥘", rating: 4.4 },
    { name: "Coconut Chutney", description: "Chutney made from fresh coconut", icon: "🥥", rating: 4.2 },
    { name: "Rajma Dhal", description: "Kidney beans in spiced curry", icon: "🍛", rating: 4.3 },
    { name: "Dondakai Pachadi", description: "Ivy gourd chutney", icon: "🌿", rating: 4.2 },
    { name: "Curd", description: "Thick yogurt", icon: "🥣", rating: 4.3 },
    { name: "Cauliflower Pickle", description: "Spicy cauliflower condiment", icon: "🥦", rating: 4.0 },
    { name: "Fried Rice", description: "Rice stir-fried with vegetables", icon: "🍚", rating: 4.5 }
]

                },
                wednesday: {
                    breakfast: [
    { name: "Idly", description: "Soft steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Rava Upma", description: "Semolina cooked with spices and veggies", icon: "🍲", rating: 4.1 },
    { name: "Attukulu Upma", description: "Beaten rice cooked with veggies", icon: "🍛", rating: 4.0 },
    { name: "Tiffin Sambar", description: "South Indian lentil soup", icon: "🥘", rating: 4.3 },
    { name: "Ginger Palli Chutney", description: "Spicy ginger and peanut chutney", icon: "🌶️", rating: 4.2 },
    { name: "Tomato Chutney", description: "Tangy chutney made with tomatoes", icon: "🍅", rating: 4.1 },
    { name: "Jam", description: "Sweet fruit preserve", icon: "🍓", rating: 3.9 },
    { name: "Bread", description: "Soft bread slices", icon: "🍞", rating: 4.0 },
    { name: "Cornflakes", description: "Crispy corn cereal", icon: "🥣", rating: 3.8 },
    { name: "Veg Sprouts", description: "Nutritious sprouted legumes", icon: "🌱", rating: 4.1 },
    { name: "Veg Salad", description: "Fresh chopped vegetable salad", icon: "🥗", rating: 4.0 },
    { name: "Mayonnaise", description: "Creamy condiment", icon: "🧴", rating: 3.9 },
    { name: "Milk", description: "Hot or cold dairy milk", icon: "🥛", rating: 4.4 },
    { name: "Coffee", description: "Strong brewed coffee", icon: "☕", rating: 4.6 },
    { name: "Boiled Egg", description: "Hard-boiled egg", icon: "🥚", rating: 4.3 }
],
lunch: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Salad", description: "Fresh veggie mix", icon: "🥗", rating: 4.1 },
    { name: "Chapati", description: "Whole wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Alu Mudhkura", description: "Potatoes cooked with amaranth leaves", icon: "🥬", rating: 4.2 },
    { name: "Tomato Louki Channa", description: "Bottle gourd and chickpea curry", icon: "🍅", rating: 4.2 },
    { name: "Green Peas Rice", description: "Rice flavored with green peas", icon: "🌾", rating: 4.3 },
    { name: "Dal Makhani", description: "Creamy black lentil curry", icon: "🍛", rating: 4.4 },
    { name: "Mango Pickle", description: "Spicy raw mango condiment", icon: "🥭", rating: 4.1 },
    { name: "Brown Rice", description: "Whole grain healthy rice", icon: "🍘", rating: 4.2 },
    { name: "Samalu Millet", description: "Traditional millet rice", icon: "🌾", rating: 4.0 },
    { name: "Curd", description: "Plain yogurt", icon: "🥣", rating: 4.3 },
    { name: "Butter Milk", description: "Spiced yogurt drink", icon: "🥛", rating: 4.1 },
    { name: "Crispy Fried Potato", description: "Golden crispy potato wedges", icon: "🍟", rating: 4.4 }
],
snacks: [
    { name: "Masala Palli", description: "Spiced peanuts", icon: "🥜", rating: 4.3 },
    { name: "Badam Milk", description: "Almond-flavored sweet milk", icon: "🥛", rating: 4.5 }
],
dinner: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Mix Veg Salad", description: "Colorful salad with fresh veggies", icon: "🥗", rating: 4.1 },
    { name: "Idly", description: "Soft steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Chapati", description: "Soft whole wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Methi Paneer", description: "Fenugreek and paneer curry", icon: "🧀", rating: 4.4 },
    { name: "Chicken Curry", description: "Spicy chicken in gravy", icon: "🍗", rating: 4.5 },
    { name: "Rasam", description: "South Indian spicy tamarind soup", icon: "🥣", rating: 4.3 },
    { name: "Ginger Palli Chutney", description: "Zesty ginger and peanut chutney", icon: "🌶️", rating: 4.2 },
    { name: "Dal Pancharatan", description: "Mix of five lentils cooked with spices", icon: "🍲", rating: 4.4 },
    { name: "Onion Pachadi", description: "Onion-based tangy chutney", icon: "🧅", rating: 4.1 },
    { name: "Curd", description: "Thick natural yogurt", icon: "🥣", rating: 4.3 },
    { name: "Mango Pickle", description: "Tangy and spicy mango pickle", icon: "🥭", rating: 4.1 },
    { name: "Fried Rice", description: "Rice tossed with veggies and spices", icon: "🍚", rating: 4.5 }
]

                },
                thursday: {
                    breakfast: [
    { name: "Idly", description: "Soft steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Chapati", description: "Whole wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Wheat Veg Upma", description: "Wholesome upma with vegetables", icon: "🍲", rating: 4.1 },
    { name: "Tiffin Sambar", description: "Flavorful lentil soup", icon: "🥘", rating: 4.3 },
    { name: "Garlic Coconut Chutney", description: "Chutney with coconut and garlic twist", icon: "🧄", rating: 4.2 },
    { name: "Coriander Chutney", description: "Fresh chutney made from coriander leaves", icon: "🌿", rating: 4.1 },
    { name: "Jam", description: "Sweet fruit preserve", icon: "🍓", rating: 3.9 },
    { name: "Bread", description: "Soft bread slices", icon: "🍞", rating: 4.0 },
    { name: "Cornflakes", description: "Crunchy breakfast cereal", icon: "🥣", rating: 3.8 },
    { name: "Veg Sprouts", description: "Nutritious sprouted beans", icon: "🌱", rating: 4.1 },
    { name: "Veg Salad", description: "Fresh salad with seasonal vegetables", icon: "🥗", rating: 4.0 },
    { name: "Mayonnaise", description: "Creamy and tangy spread", icon: "🧴", rating: 3.9 },
    { name: "Milk", description: "Hot or cold fresh milk", icon: "🥛", rating: 4.4 },
    { name: "Coffee", description: "Aromatic hot coffee", icon: "☕", rating: 4.6 },
    { name: "Boiled Egg", description: "Protein-rich boiled egg", icon: "🥚", rating: 4.3 }
],
lunch: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Salad", description: "Crunchy fresh vegetables", icon: "🥗", rating: 4.1 },
    { name: "Chapati", description: "Soft wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Dondakai 65", description: "Crispy fried ivy gourd", icon: "🍽️", rating: 4.2 },
    { name: "Cabbage Aloo Curry", description: "Cabbage and potato curry", icon: "🥬", rating: 4.2 },
    { name: "Kitchadi", description: "Savory rice and lentil dish", icon: "🍛", rating: 4.3 },
    { name: "Dal Tadka", description: "Spiced yellow lentils", icon: "🥣", rating: 4.4 },
    { name: "Cauliflower Pickle", description: "Spicy pickle made with cauliflower", icon: "🥒", rating: 4.1 },
    { name: "Brown Rice", description: "Nutritious whole grain rice", icon: "🍘", rating: 4.2 },
    { name: "Korralu Millet", description: "High-fiber foxtail millet", icon: "🌾", rating: 4.0 },
    { name: "Curd", description: "Plain yogurt", icon: "🥣", rating: 4.3 },
    { name: "Butter Milk", description: "Cooling spiced yogurt drink", icon: "🥛", rating: 4.1 },
    { name: "Crispy Fried Potato", description: "Crispy potato bites", icon: "🍟", rating: 4.4 }
],
snacks: [
    { name: "Pastry", description: "Soft and sweet baked dessert", icon: "🧁", rating: 4.4 },
    { name: "Tea", description: "Refreshing Indian tea", icon: "🍵", rating: 4.5 },
    { name: "Milk", description: "Hot/cold dairy milk", icon: "🥛", rating: 4.3 }
],
dinner: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Mix Veg Salad", description: "Chopped vegetables with dressing", icon: "🥗", rating: 4.1 },
    { name: "Idly", description: "Soft steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Chapati", description: "Whole wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Potato Chips", description: "Crispy deep-fried potato slices", icon: "🥔", rating: 4.2 },
    { name: "Tindle Masala", description: "Tindle meat substitute in spicy masala", icon: "🌱", rating: 4.3 },
    { name: "Egg Curry", description: "Spiced egg gravy", icon: "🍛", rating: 4.4 },
    { name: "Garlic Coconut Chutney", description: "Chutney with garlic and coconut", icon: "🧄", rating: 4.2 },
    { name: "Yellow Mong Dal Fry", description: "Fried mung dal with spices", icon: "🍲", rating: 4.3 },
    { name: "Soorakai Pachadi", description: "Bottle gourd chutney", icon: "🥒", rating: 4.1 },
    { name: "Curd", description: "Plain thick yogurt", icon: "🥣", rating: 4.3 },
    { name: "Cauliflower Pickle", description: "Tangy cauliflower-based pickle", icon: "🥬", rating: 4.1 },
    { name: "Banana", description: "Fresh ripe banana", icon: "🍌", rating: 4.5 }
]

                },
                friday: {
                   breakfast: [
    { name: "Idly", description: "Soft steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Attukulu", description: "Flattened rice preparation", icon: "🍚", rating: 4.1 },
    { name: "Tomato Rawa Bath", description: "Semolina upma with tangy tomato flavor", icon: "🍅", rating: 4.2 },
    { name: "Tiffin Sambar", description: "Spiced lentil curry", icon: "🥘", rating: 4.3 },
    { name: "Mirchi Palli Chutney", description: "Spicy green chili and peanut chutney", icon: "🌶️", rating: 4.2 },
    { name: "Ginger Chutney", description: "Tangy and spicy ginger-based chutney", icon: "🫚", rating: 4.1 },
    { name: "Jam", description: "Fruit-flavored preserve", icon: "🍓", rating: 3.9 },
    { name: "Bread", description: "Soft baked bread slices", icon: "🍞", rating: 4.0 },
    { name: "Cornflakes", description: "Crispy breakfast cereal", icon: "🥣", rating: 3.8 },
    { name: "Veg Sprouts", description: "Protein-packed sprouted legumes", icon: "🌱", rating: 4.2 },
    { name: "Veg Salad", description: "Fresh veggie mix with dressing", icon: "🥗", rating: 4.1 },
    { name: "Mayonnaise", description: "Creamy and tangy spread", icon: "🧴", rating: 3.9 },
    { name: "Milk", description: "Hot or cold dairy milk", icon: "🥛", rating: 4.3 },
    { name: "Coffee", description: "Aromatic brewed coffee", icon: "☕", rating: 4.6 },
    { name: "Boiled Egg", description: "Simple and nutritious boiled egg", icon: "🥚", rating: 4.3 }
],
lunch: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Salad", description: "Fresh crunchy veggies", icon: "🥗", rating: 4.1 },
    { name: "Chapati", description: "Soft whole wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Gabbage Pakodi", description: "Crispy cabbage fritters", icon: "🍽️", rating: 4.2 },
    { name: "Alu Capsicum Masala", description: "Spicy potato and capsicum curry", icon: "🥔", rating: 4.3 },
    { name: "Mango Rice", description: "Tangy rice dish with raw mango", icon: "🥭", rating: 4.4 },
    { name: "Rajma Dal", description: "Kidney beans curry", icon: "🍛", rating: 4.3 },
    { name: "Mango Pickle", description: "Spicy Indian mango pickle", icon: "🥒", rating: 4.2 },
    { name: "Brown Rice", description: "Whole grain rice", icon: "🍘", rating: 4.2 },
    { name: "Oodalu Millet", description: "Barnyard millet cooked soft", icon: "🌾", rating: 4.0 },
    { name: "Curd", description: "Plain set yogurt", icon: "🥣", rating: 4.3 },
    { name: "Butter Milk", description: "Cool and spiced yogurt drink", icon: "🥛", rating: 4.2 },
    { name: "Crispy Fried Potato", description: "Golden fried potato slices", icon: "🍟", rating: 4.4 }
],
snacks: [
    { name: "Basundi", description: "Sweet thickened milk dessert", icon: "🍮", rating: 4.5 },
    { name: "Tea", description: "Traditional Indian spiced tea", icon: "🍵", rating: 4.5 },
    { name: "Milk", description: "Fresh hot/cold milk", icon: "🥛", rating: 4.3 }
],
dinner: [
    { name: "Plain Rice", description: "Simple steamed rice", icon: "🍚", rating: 4.0 },
    { name: "Mix Veg Salad", description: "Colorful mix of vegetables", icon: "🥗", rating: 4.1 },
    { name: "Idly", description: "Fluffy rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Chapati", description: "Whole wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Cabbage Fry", description: "Stir-fried cabbage with spices", icon: "🥬", rating: 4.2 },
    { name: "Chicken Curry", description: "Spicy chicken in rich gravy", icon: "🍗", rating: 4.5 },
    { name: "Veg Sambar", description: "Vegetable lentil stew", icon: "🥘", rating: 4.3 },
    { name: "Mirchi Palli Chutney", description: "Spicy chili and peanut chutney", icon: "🌶️", rating: 4.2 },
    { name: "Yellow Dal Masala", description: "Spiced yellow lentils", icon: "🍲", rating: 4.3 },
    { name: "Gongura Pachadi", description: "Tangy chutney with sorrel leaves", icon: "🌿", rating: 4.4 },
    { name: "Curd", description: "Smooth plain yogurt", icon: "🥣", rating: 4.3 },
    { name: "Mango Pickle", description: "Spicy mango-based condiment", icon: "🥭", rating: 4.2 },
    { name: "Fried Rice", description: "Stir-fried rice with vegetables", icon: "🍛", rating: 4.4 }
]

                },
                saturday: {
                    breakfast: [
    { name: "Idly", description: "Steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Uthappam", description: "Thick pancake with vegetables", icon: "🥞", rating: 4.3 },
    { name: "Tomato Bath", description: "South Indian tomato-flavored rice", icon: "🍅", rating: 4.2 },
    { name: "Sambar", description: "Lentil stew with vegetables", icon: "🥘", rating: 4.4 },
    { name: "Ginger Coconut Chutney", description: "Chutney made with ginger and coconut", icon: "🫚", rating: 4.1 },
    { name: "Dal Chutney", description: "Spicy chutney made from lentils", icon: "🌶️", rating: 4.0 },
    { name: "Jam", description: "Sweet fruit preserve", icon: "🍓", rating: 3.9 },
    { name: "Bread", description: "Soft baked bread slices", icon: "🍞", rating: 4.0 },
    { name: "Cornflakes", description: "Crunchy breakfast cereal", icon: "🥣", rating: 3.8 },
    { name: "Veg Sprouts", description: "Nutritious sprouted lentils", icon: "🌱", rating: 4.2 },
    { name: "Veg Salad", description: "Fresh mixed vegetables", icon: "🥗", rating: 4.1 },
    { name: "Mayonnaise", description: "Creamy condiment", icon: "🧴", rating: 3.9 },
    { name: "Milk", description: "Hot or cold milk", icon: "🥛", rating: 4.3 },
    { name: "Coffee", description: "Hot brewed coffee", icon: "☕", rating: 4.6 },
    { name: "Boiled Egg", description: "Nutritious boiled egg", icon: "🥚", rating: 4.3 }
],
lunch: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Salad", description: "Fresh crunchy salad", icon: "🥗", rating: 4.1 },
    { name: "Chapati", description: "Whole wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Fryams", description: "Crispy fried wafers", icon: "🍘", rating: 4.2 },
    { name: "Alu Kabuli Channa Masala", description: "Potato and chickpea curry", icon: "🥔", rating: 4.3 },
    { name: "Tamarind Rice", description: "Tangy rice dish with tamarind", icon: "🍛", rating: 4.4 },
    { name: "Dal Pancharatan", description: "Mixed lentil curry", icon: "🍲", rating: 4.3 },
    { name: "Cauliflower Pickle", description: "Spicy cauliflower pickle", icon: "🥒", rating: 4.2 },
    { name: "Brown Rice", description: "Nutty whole grain rice", icon: "🍘", rating: 4.2 },
    { name: "Samalu Millet", description: "Nutritious little millet", icon: "🌾", rating: 4.0 },
    { name: "Curd", description: "Set yogurt", icon: "🥣", rating: 4.3 },
    { name: "Butter Milk", description: "Refreshing spiced drink", icon: "🥛", rating: 4.2 },
    { name: "Crispy Fried Potato", description: "Crunchy fried potato", icon: "🍟", rating: 4.4 }
],
snacks: [
    { name: "Mirchi Baji", description: "Fried green chili fritters", icon: "🌶️", rating: 4.4 },
    { name: "Tea", description: "Traditional Indian tea", icon: "🍵", rating: 4.5 },
    { name: "Milk", description: "Hot/cold milk", icon: "🥛", rating: 4.3 }
],
dinner: [
    { name: "Plain Rice", description: "Steamed plain rice", icon: "🍚", rating: 4.0 },
    { name: "Mix Veg Salad", description: "Fresh vegetables with dressing", icon: "🥗", rating: 4.1 },
    { name: "Idly", description: "Soft steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Chapati", description: "Whole wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Alu Chips", description: "Crispy potato chips", icon: "🥔", rating: 4.3 },
    { name: "Beans Carrot Kurma", description: "Creamy curry with beans and carrots", icon: "🥕", rating: 4.4 },
    { name: "Pappu Saru Rasam", description: "Lentil and tamarind soup", icon: "🥘", rating: 4.2 },
    { name: "Ginger Coconut Chutney", description: "Spicy ginger and coconut chutney", icon: "🫚", rating: 4.2 },
    { name: "Yellow Mong Dal", description: "Spiced yellow moong lentils", icon: "🍲", rating: 4.3 },
    { name: "Bendakai Pachadi", description: "Spicy okra chutney", icon: "🧄", rating: 4.2 },
    { name: "Curd", description: "Smooth yogurt", icon: "🥣", rating: 4.3 },
    { name: "Cauliflower Pickle", description: "Tangy cauliflower pickle", icon: "🥒", rating: 4.2 },
    { name: "Fried Rice", description: "Rice stir-fried with veggies", icon: "🍛", rating: 4.4 }
]

                },
                sunday: {
                   breakfast: [
    { name: "Idly", description: "Steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Semiya Bath", description: "Vermicelli cooked with spices", icon: "🍝", rating: 4.0 },
    { name: "Tiffin Sambar", description: "Lentil stew with vegetables", icon: "🥘", rating: 4.3 },
    { name: "Garlic Peanut Chutney", description: "Spicy chutney made with garlic and peanuts", icon: "🌶️", rating: 4.1 },
    { name: "Onion & Tomato Chutney", description: "Tangy onion-tomato mix", icon: "🧅", rating: 4.2 },
    { name: "Jam", description: "Fruit jam spread", icon: "🍓", rating: 3.9 },
    { name: "Bread", description: "Freshly baked slices", icon: "🍞", rating: 4.0 },
    { name: "Cornflakes", description: "Crunchy breakfast cereal", icon: "🥣", rating: 3.8 },
    { name: "Veg Sprouts", description: "Nutritious sprouted legumes", icon: "🌱", rating: 4.1 },
    { name: "Veg Salad", description: "Mixed vegetable salad", icon: "🥗", rating: 4.0 },
    { name: "Mayonnaise", description: "Creamy dressing", icon: "🧴", rating: 3.9 },
    { name: "Milk", description: "Hot or cold dairy milk", icon: "🥛", rating: 4.4 },
    { name: "Coffee", description: "Brewed filter coffee", icon: "☕", rating: 4.6 },
    { name: "Boiled Egg", description: "Perfectly boiled eggs", icon: "🥚", rating: 4.3 }
],
lunch: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Salad", description: "Fresh vegetable mix", icon: "🥗", rating: 4.1 },
    { name: "Chapati", description: "Whole wheat Indian flatbread", icon: "🍞", rating: 4.3 },
    { name: "Alu Pusa Fry", description: "Fried potatoes with spices", icon: "🥔", rating: 4.2 },
    { name: "Paneer Capsicum", description: "Cottage cheese with bell peppers", icon: "🧀", rating: 4.4 },
    { name: "Veg Biryani", description: "Spiced rice with vegetables", icon: "🍛", rating: 4.5 },
    { name: "Veg Katta", description: "Vegetarian curry with a tangy twist", icon: "🥘", rating: 4.0 },
    { name: "Mango Pickle", description: "Spicy mango pickle", icon: "🥭", rating: 4.1 },
    { name: "Chicken Masala", description: "Spicy chicken curry", icon: "🍗", rating: 4.6 },
    { name: "Curd", description: "Plain yogurt", icon: "🥣", rating: 4.3 },
    { name: "Onion Raitha", description: "Yogurt with onion slices", icon: "🧅", rating: 4.2 }
],
snacks: [
    { name: "Biscuit and Tea", description: "Light evening snack", icon: "🍪☕", rating: 4.0 },
    { name: "Milk", description: "Hot or cold dairy milk", icon: "🥛", rating: 4.2 }
],
dinner: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Veg Salad", description: "Fresh vegetable mix", icon: "🥗", rating: 4.1 },
    { name: "Chapati", description: "Whole wheat Indian flatbread", icon: "🍞", rating: 4.3 },
    { name: "Carrot Beans White Peas Dry", description: "Dry sabzi with carrot, beans and peas", icon: "🥕", rating: 4.2 },
    { name: "Garlic Peanut Chutney", description: "Spicy chutney with garlic and peanuts", icon: "🌶️", rating: 4.1 },
    { name: "Rasam", description: "Spicy South Indian soup", icon: "🍲", rating: 4.4 },
    { name: "Kandhi Pachadi", description: "Toor dal chutney", icon: "🥣", rating: 4.0 },
    { name: "Curd", description: "Plain yogurt", icon: "🥣", rating: 4.3 },
    { name: "Mango Pickle", description: "Spicy mango pickle", icon: "🥭", rating: 4.1 },
    { name: "Fried Rice", description: "Stir-fried rice with vegetables", icon: "🍚", rating: 4.4 }
]

                }
            },
            kanchanaganga: {
                 monday: {
                    breakfast: [
    { name: "Idly", description: "Steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Mysore Bajji", description: "Deep-fried spicy fritters", icon: "🍥", rating: 4.3 },
    { name: "Wheat Rava Upma", description: "Savory porridge made from wheat semolina", icon: "🍚", rating: 4.0 },
    { name: "Tiffin Sambar", description: "South Indian lentil stew", icon: "🥘", rating: 4.3 },
    { name: "Peanut Chutney", description: "Creamy peanut-based chutney", icon: "🥜", rating: 4.1 },
    { name: "Mint Chutney", description: "Refreshing mint-flavored chutney", icon: "🌿", rating: 4.2 },
    { name: "Jam", description: "Fruit-based spread", icon: "🍓", rating: 3.9 },
    { name: "Bread", description: "Soft slices of fresh bread", icon: "🍞", rating: 4.0 },
    { name: "Cornflakes", description: "Crispy corn-based cereal", icon: "🥣", rating: 3.8 },
    { name: "Veg Sprouts", description: "Healthy sprouted legumes", icon: "🌱", rating: 4.1 },
    { name: "Veg Salad", description: "Mixed fresh vegetables", icon: "🥗", rating: 4.0 },
    { name: "Mayonnaise", description: "Smooth and creamy condiment", icon: "🧴", rating: 3.9 },
    { name: "Milk", description: "Hot or cold dairy drink", icon: "🥛", rating: 4.4 },
    { name: "Coffee", description: "Strong brewed coffee", icon: "☕", rating: 4.6 },
    { name: "Boiled Egg", description: "Perfectly boiled eggs", icon: "🥚", rating: 4.3 }
],
lunch: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Salad", description: "Fresh crunchy mix", icon: "🥗", rating: 4.1 },
    { name: "Chapati", description: "Soft Indian bread", icon: "🍞", rating: 4.3 },
    { name: "Sorakai 65", description: "Crispy bottle gourd fry", icon: "🥬", rating: 4.2 },
    { name: "Mix Veg Curry", description: "Assorted vegetables in spicy gravy", icon: "🥘", rating: 4.3 },
    { name: "Curry Leaves Rice", description: "Fragrant rice with curry leaves", icon: "🌿", rating: 4.2 },
    { name: "Mixed Dal", description: "Lentil medley with spices", icon: "🥣", rating: 4.0 },
    { name: "Mango Pickle", description: "Spicy and tangy pickle", icon: "🥭", rating: 4.1 },
    { name: "Brown Rice", description: "Nutritious brown rice", icon: "🍘", rating: 4.2 },
    { name: "Arikalu Millet", description: "Healthy millet variety", icon: "🌾", rating: 4.1 },
    { name: "Curd", description: "Plain yogurt", icon: "🥣", rating: 4.3 },
    { name: "Butter Milk", description: "Spiced yogurt drink", icon: "🥛", rating: 4.0 },
    { name: "Crispy Fried Potato", description: "Golden and crispy potato fries", icon: "🍟", rating: 4.4 }
],
snacks: [
    { name: "Pani Poori and Tea", description: "Crispy street snack with flavored water", icon: "🥟☕", rating: 4.5 },
    { name: "Milk", description: "Hot or cold dairy drink", icon: "🥛", rating: 4.2 }
],
dinner: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Mix Veg Salad", description: "Fresh veggie blend", icon: "🥗", rating: 4.1 },
    { name: "Idly", description: "Steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Chapati", description: "Whole wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Carrot Fry", description: "Sautéed spiced carrots", icon: "🥕", rating: 4.2 },
    { name: "Boiled Egg", description: "Protein-rich eggs", icon: "🥚", rating: 4.3 },
    { name: "Veg Sambar", description: "Lentil-based veg stew", icon: "🥘", rating: 4.4 },
    { name: "Peanut Chutney", description: "Spicy and creamy chutney", icon: "🥜", rating: 4.1 },
    { name: "Dhal Tadka", description: "Yellow lentils tempered with spices", icon: "🍲", rating: 4.3 },
    { name: "Vankaya Pachadi", description: "Brinjal (eggplant) chutney", icon: "🍆", rating: 4.2 },
    { name: "Curd", description: "Plain yogurt", icon: "🥣", rating: 4.3 },
    { name: "Mango Pickle", description: "Zesty mango condiment", icon: "🥭", rating: 4.1 },
    { name: "Semiya Kesari", description: "Sweet vermicelli dessert", icon: "🍮", rating: 4.5 }
]

                },
                tuesday: {
    
                   breakfast: [
    { name: "Idly", description: "Steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Onion Dosa", description: "Crispy crepe with caramelized onions", icon: "🥞", rating: 4.4 },
    { name: "Masala Poha", description: "Flattened rice cooked with spices", icon: "🍛", rating: 4.1 },
    { name: "Tiffin Sambar", description: "Lentil stew with vegetables", icon: "🥘", rating: 4.3 },
    { name: "Coconut Chutney", description: "Creamy chutney made with coconut", icon: "🥥", rating: 4.2 },
    { name: "Onion Chutney", description: "Spicy chutney made with onions", icon: "🧅", rating: 4.0 },
    { name: "Jam", description: "Sweet fruit preserve", icon: "🍓", rating: 3.9 },
    { name: "Bread", description: "Soft bread slices", icon: "🍞", rating: 4.0 },
    { name: "Cornflakes", description: "Crispy cereal flakes", icon: "🥣", rating: 3.8 },
    { name: "Veg Sprouts", description: "Nutritious sprouted legumes", icon: "🌱", rating: 4.1 },
    { name: "Veg Salad", description: "Fresh chopped vegetables", icon: "🥗", rating: 4.0 },
    { name: "Mayonnaise", description: "Creamy dressing", icon: "🧴", rating: 3.9 },
    { name: "Milk", description: "Fresh dairy milk", icon: "🥛", rating: 4.4 },
    { name: "Coffee", description: "Strong brewed beverage", icon: "☕", rating: 4.6 },
    { name: "Boiled Egg", description: "Perfectly cooked eggs", icon: "🥚", rating: 4.3 }
],
lunch: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Salad", description: "Fresh veggie mix", icon: "🥗", rating: 4.1 },
    { name: "Chapati", description: "Soft whole wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Ladies Finger Fry", description: "Crispy okra fry", icon: "🟩", rating: 4.2 },
    { name: "Aloo Green Peas Curry", description: "Potatoes and peas in spicy gravy", icon: "🥔", rating: 4.3 },
    { name: "Tomato Rice", description: "Tangy tomato-flavored rice", icon: "🍅", rating: 4.2 },
    { name: "Yellow Dal", description: "Tempered yellow lentils", icon: "🍲", rating: 4.1 },
    { name: "Cauliflower Pickle", description: "Spicy cauliflower preserve", icon: "🥦", rating: 4.0 },
    { name: "Brown Rice", description: "Healthy whole grain rice", icon: "🍘", rating: 4.2 },
    { name: "Oodalu Millet", description: "Nutritious millet variety", icon: "🌾", rating: 4.1 },
    { name: "Curd", description: "Plain yogurt", icon: "🥣", rating: 4.3 },
    { name: "Butter Milk", description: "Spiced yogurt drink", icon: "🥛", rating: 4.0 },
    { name: "Crispy Fried Potato", description: "Golden fried potato slices", icon: "🍟", rating: 4.4 }
],
snacks: [
    { name: "Dilpasand and Tea", description: "Sweet puff pastry with tea", icon: "🥮☕", rating: 4.4 },
    { name: "Milk", description: "Fresh hot or cold milk", icon: "🥛", rating: 4.2 }
],
dinner: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Mix Veg Salad", description: "Colorful veggie blend", icon: "🥗", rating: 4.1 },
    { name: "Idly", description: "Soft steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Chapati", description: "Whole wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Egg Burji", description: "Spicy scrambled eggs", icon: "🍳", rating: 4.4 },
    { name: "Channa Masala", description: "Chickpeas cooked in rich gravy", icon: "🫘", rating: 4.3 },
    { name: "Sambar", description: "Lentil stew with vegetables", icon: "🥘", rating: 4.4 },
    { name: "Coconut Chutney", description: "Chutney made from fresh coconut", icon: "🥥", rating: 4.2 },
    { name: "Rajma Dhal", description: "Kidney beans in spiced curry", icon: "🍛", rating: 4.3 },
    { name: "Dondakai Pachadi", description: "Ivy gourd chutney", icon: "🌿", rating: 4.2 },
    { name: "Curd", description: "Thick yogurt", icon: "🥣", rating: 4.3 },
    { name: "Cauliflower Pickle", description: "Spicy cauliflower condiment", icon: "🥦", rating: 4.0 },
    { name: "Fried Rice", description: "Rice stir-fried with vegetables", icon: "🍚", rating: 4.5 }
]

                },
                wednesday: {
                    breakfast: [
    { name: "Idly", description: "Soft steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Rava Upma", description: "Semolina cooked with spices and veggies", icon: "🍲", rating: 4.1 },
    { name: "Attukulu Upma", description: "Beaten rice cooked with veggies", icon: "🍛", rating: 4.0 },
    { name: "Tiffin Sambar", description: "South Indian lentil soup", icon: "🥘", rating: 4.3 },
    { name: "Ginger Palli Chutney", description: "Spicy ginger and peanut chutney", icon: "🌶️", rating: 4.2 },
    { name: "Tomato Chutney", description: "Tangy chutney made with tomatoes", icon: "🍅", rating: 4.1 },
    { name: "Jam", description: "Sweet fruit preserve", icon: "🍓", rating: 3.9 },
    { name: "Bread", description: "Soft bread slices", icon: "🍞", rating: 4.0 },
    { name: "Cornflakes", description: "Crispy corn cereal", icon: "🥣", rating: 3.8 },
    { name: "Veg Sprouts", description: "Nutritious sprouted legumes", icon: "🌱", rating: 4.1 },
    { name: "Veg Salad", description: "Fresh chopped vegetable salad", icon: "🥗", rating: 4.0 },
    { name: "Mayonnaise", description: "Creamy condiment", icon: "🧴", rating: 3.9 },
    { name: "Milk", description: "Hot or cold dairy milk", icon: "🥛", rating: 4.4 },
    { name: "Coffee", description: "Strong brewed coffee", icon: "☕", rating: 4.6 },
    { name: "Boiled Egg", description: "Hard-boiled egg", icon: "🥚", rating: 4.3 }
],
lunch: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Salad", description: "Fresh veggie mix", icon: "🥗", rating: 4.1 },
    { name: "Chapati", description: "Whole wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Alu Mudhkura", description: "Potatoes cooked with amaranth leaves", icon: "🥬", rating: 4.2 },
    { name: "Tomato Louki Channa", description: "Bottle gourd and chickpea curry", icon: "🍅", rating: 4.2 },
    { name: "Green Peas Rice", description: "Rice flavored with green peas", icon: "🌾", rating: 4.3 },
    { name: "Dal Makhani", description: "Creamy black lentil curry", icon: "🍛", rating: 4.4 },
    { name: "Mango Pickle", description: "Spicy raw mango condiment", icon: "🥭", rating: 4.1 },
    { name: "Brown Rice", description: "Whole grain healthy rice", icon: "🍘", rating: 4.2 },
    { name: "Samalu Millet", description: "Traditional millet rice", icon: "🌾", rating: 4.0 },
    { name: "Curd", description: "Plain yogurt", icon: "🥣", rating: 4.3 },
    { name: "Butter Milk", description: "Spiced yogurt drink", icon: "🥛", rating: 4.1 },
    { name: "Crispy Fried Potato", description: "Golden crispy potato wedges", icon: "🍟", rating: 4.4 }
],
snacks: [
    { name: "Masala Palli", description: "Spiced peanuts", icon: "🥜", rating: 4.3 },
    { name: "Badam Milk", description: "Almond-flavored sweet milk", icon: "🥛", rating: 4.5 }
],
dinner: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Mix Veg Salad", description: "Colorful salad with fresh veggies", icon: "🥗", rating: 4.1 },
    { name: "Idly", description: "Soft steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Chapati", description: "Soft whole wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Methi Paneer", description: "Fenugreek and paneer curry", icon: "🧀", rating: 4.4 },
    { name: "Chicken Curry", description: "Spicy chicken in gravy", icon: "🍗", rating: 4.5 },
    { name: "Rasam", description: "South Indian spicy tamarind soup", icon: "🥣", rating: 4.3 },
    { name: "Ginger Palli Chutney", description: "Zesty ginger and peanut chutney", icon: "🌶️", rating: 4.2 },
    { name: "Dal Pancharatan", description: "Mix of five lentils cooked with spices", icon: "🍲", rating: 4.4 },
    { name: "Onion Pachadi", description: "Onion-based tangy chutney", icon: "🧅", rating: 4.1 },
    { name: "Curd", description: "Thick natural yogurt", icon: "🥣", rating: 4.3 },
    { name: "Mango Pickle", description: "Tangy and spicy mango pickle", icon: "🥭", rating: 4.1 },
    { name: "Fried Rice", description: "Rice tossed with veggies and spices", icon: "🍚", rating: 4.5 }
]

                },
                thursday: {
                    breakfast: [
    { name: "Idly", description: "Soft steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Chapati", description: "Whole wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Wheat Veg Upma", description: "Wholesome upma with vegetables", icon: "🍲", rating: 4.1 },
    { name: "Tiffin Sambar", description: "Flavorful lentil soup", icon: "🥘", rating: 4.3 },
    { name: "Garlic Coconut Chutney", description: "Chutney with coconut and garlic twist", icon: "🧄", rating: 4.2 },
    { name: "Coriander Chutney", description: "Fresh chutney made from coriander leaves", icon: "🌿", rating: 4.1 },
    { name: "Jam", description: "Sweet fruit preserve", icon: "🍓", rating: 3.9 },
    { name: "Bread", description: "Soft bread slices", icon: "🍞", rating: 4.0 },
    { name: "Cornflakes", description: "Crunchy breakfast cereal", icon: "🥣", rating: 3.8 },
    { name: "Veg Sprouts", description: "Nutritious sprouted beans", icon: "🌱", rating: 4.1 },
    { name: "Veg Salad", description: "Fresh salad with seasonal vegetables", icon: "🥗", rating: 4.0 },
    { name: "Mayonnaise", description: "Creamy and tangy spread", icon: "🧴", rating: 3.9 },
    { name: "Milk", description: "Hot or cold fresh milk", icon: "🥛", rating: 4.4 },
    { name: "Coffee", description: "Aromatic hot coffee", icon: "☕", rating: 4.6 },
    { name: "Boiled Egg", description: "Protein-rich boiled egg", icon: "🥚", rating: 4.3 }
],
lunch: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Salad", description: "Crunchy fresh vegetables", icon: "🥗", rating: 4.1 },
    { name: "Chapati", description: "Soft wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Dondakai 65", description: "Crispy fried ivy gourd", icon: "🍽️", rating: 4.2 },
    { name: "Cabbage Aloo Curry", description: "Cabbage and potato curry", icon: "🥬", rating: 4.2 },
    { name: "Kitchadi", description: "Savory rice and lentil dish", icon: "🍛", rating: 4.3 },
    { name: "Dal Tadka", description: "Spiced yellow lentils", icon: "🥣", rating: 4.4 },
    { name: "Cauliflower Pickle", description: "Spicy pickle made with cauliflower", icon: "🥒", rating: 4.1 },
    { name: "Brown Rice", description: "Nutritious whole grain rice", icon: "🍘", rating: 4.2 },
    { name: "Korralu Millet", description: "High-fiber foxtail millet", icon: "🌾", rating: 4.0 },
    { name: "Curd", description: "Plain yogurt", icon: "🥣", rating: 4.3 },
    { name: "Butter Milk", description: "Cooling spiced yogurt drink", icon: "🥛", rating: 4.1 },
    { name: "Crispy Fried Potato", description: "Crispy potato bites", icon: "🍟", rating: 4.4 }
],
snacks: [
    { name: "Pastry", description: "Soft and sweet baked dessert", icon: "🧁", rating: 4.4 },
    { name: "Tea", description: "Refreshing Indian tea", icon: "🍵", rating: 4.5 },
    { name: "Milk", description: "Hot/cold dairy milk", icon: "🥛", rating: 4.3 }
],
dinner: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Mix Veg Salad", description: "Chopped vegetables with dressing", icon: "🥗", rating: 4.1 },
    { name: "Idly", description: "Soft steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Chapati", description: "Whole wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Potato Chips", description: "Crispy deep-fried potato slices", icon: "🥔", rating: 4.2 },
    { name: "Tindle Masala", description: "Tindle meat substitute in spicy masala", icon: "🌱", rating: 4.3 },
    { name: "Egg Curry", description: "Spiced egg gravy", icon: "🍛", rating: 4.4 },
    { name: "Garlic Coconut Chutney", description: "Chutney with garlic and coconut", icon: "🧄", rating: 4.2 },
    { name: "Yellow Mong Dal Fry", description: "Fried mung dal with spices", icon: "🍲", rating: 4.3 },
    { name: "Soorakai Pachadi", description: "Bottle gourd chutney", icon: "🥒", rating: 4.1 },
    { name: "Curd", description: "Plain thick yogurt", icon: "🥣", rating: 4.3 },
    { name: "Cauliflower Pickle", description: "Tangy cauliflower-based pickle", icon: "🥬", rating: 4.1 },
    { name: "Banana", description: "Fresh ripe banana", icon: "🍌", rating: 4.5 }
]

                },
                friday: {
                   breakfast: [
    { name: "Idly", description: "Soft steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Attukulu", description: "Flattened rice preparation", icon: "🍚", rating: 4.1 },
    { name: "Tomato Rawa Bath", description: "Semolina upma with tangy tomato flavor", icon: "🍅", rating: 4.2 },
    { name: "Tiffin Sambar", description: "Spiced lentil curry", icon: "🥘", rating: 4.3 },
    { name: "Mirchi Palli Chutney", description: "Spicy green chili and peanut chutney", icon: "🌶️", rating: 4.2 },
    { name: "Ginger Chutney", description: "Tangy and spicy ginger-based chutney", icon: "🫚", rating: 4.1 },
    { name: "Jam", description: "Fruit-flavored preserve", icon: "🍓", rating: 3.9 },
    { name: "Bread", description: "Soft baked bread slices", icon: "🍞", rating: 4.0 },
    { name: "Cornflakes", description: "Crispy breakfast cereal", icon: "🥣", rating: 3.8 },
    { name: "Veg Sprouts", description: "Protein-packed sprouted legumes", icon: "🌱", rating: 4.2 },
    { name: "Veg Salad", description: "Fresh veggie mix with dressing", icon: "🥗", rating: 4.1 },
    { name: "Mayonnaise", description: "Creamy and tangy spread", icon: "🧴", rating: 3.9 },
    { name: "Milk", description: "Hot or cold dairy milk", icon: "🥛", rating: 4.3 },
    { name: "Coffee", description: "Aromatic brewed coffee", icon: "☕", rating: 4.6 },
    { name: "Boiled Egg", description: "Simple and nutritious boiled egg", icon: "🥚", rating: 4.3 }
],
lunch: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Salad", description: "Fresh crunchy veggies", icon: "🥗", rating: 4.1 },
    { name: "Chapati", description: "Soft whole wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Gabbage Pakodi", description: "Crispy cabbage fritters", icon: "🍽️", rating: 4.2 },
    { name: "Alu Capsicum Masala", description: "Spicy potato and capsicum curry", icon: "🥔", rating: 4.3 },
    { name: "Mango Rice", description: "Tangy rice dish with raw mango", icon: "🥭", rating: 4.4 },
    { name: "Rajma Dal", description: "Kidney beans curry", icon: "🍛", rating: 4.3 },
    { name: "Mango Pickle", description: "Spicy Indian mango pickle", icon: "🥒", rating: 4.2 },
    { name: "Brown Rice", description: "Whole grain rice", icon: "🍘", rating: 4.2 },
    { name: "Oodalu Millet", description: "Barnyard millet cooked soft", icon: "🌾", rating: 4.0 },
    { name: "Curd", description: "Plain set yogurt", icon: "🥣", rating: 4.3 },
    { name: "Butter Milk", description: "Cool and spiced yogurt drink", icon: "🥛", rating: 4.2 },
    { name: "Crispy Fried Potato", description: "Golden fried potato slices", icon: "🍟", rating: 4.4 }
],
snacks: [
    { name: "Basundi", description: "Sweet thickened milk dessert", icon: "🍮", rating: 4.5 },
    { name: "Tea", description: "Traditional Indian spiced tea", icon: "🍵", rating: 4.5 },
    { name: "Milk", description: "Fresh hot/cold milk", icon: "🥛", rating: 4.3 }
],
dinner: [
    { name: "Plain Rice", description: "Simple steamed rice", icon: "🍚", rating: 4.0 },
    { name: "Mix Veg Salad", description: "Colorful mix of vegetables", icon: "🥗", rating: 4.1 },
    { name: "Idly", description: "Fluffy rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Chapati", description: "Whole wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Cabbage Fry", description: "Stir-fried cabbage with spices", icon: "🥬", rating: 4.2 },
    { name: "Chicken Curry", description: "Spicy chicken in rich gravy", icon: "🍗", rating: 4.5 },
    { name: "Veg Sambar", description: "Vegetable lentil stew", icon: "🥘", rating: 4.3 },
    { name: "Mirchi Palli Chutney", description: "Spicy chili and peanut chutney", icon: "🌶️", rating: 4.2 },
    { name: "Yellow Dal Masala", description: "Spiced yellow lentils", icon: "🍲", rating: 4.3 },
    { name: "Gongura Pachadi", description: "Tangy chutney with sorrel leaves", icon: "🌿", rating: 4.4 },
    { name: "Curd", description: "Smooth plain yogurt", icon: "🥣", rating: 4.3 },
    { name: "Mango Pickle", description: "Spicy mango-based condiment", icon: "🥭", rating: 4.2 },
    { name: "Fried Rice", description: "Stir-fried rice with vegetables", icon: "🍛", rating: 4.4 }
]

                },
                saturday: {
                    breakfast: [
    { name: "Idly", description: "Steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Uthappam", description: "Thick pancake with vegetables", icon: "🥞", rating: 4.3 },
    { name: "Tomato Bath", description: "South Indian tomato-flavored rice", icon: "🍅", rating: 4.2 },
    { name: "Sambar", description: "Lentil stew with vegetables", icon: "🥘", rating: 4.4 },
    { name: "Ginger Coconut Chutney", description: "Chutney made with ginger and coconut", icon: "🫚", rating: 4.1 },
    { name: "Dal Chutney", description: "Spicy chutney made from lentils", icon: "🌶️", rating: 4.0 },
    { name: "Jam", description: "Sweet fruit preserve", icon: "🍓", rating: 3.9 },
    { name: "Bread", description: "Soft baked bread slices", icon: "🍞", rating: 4.0 },
    { name: "Cornflakes", description: "Crunchy breakfast cereal", icon: "🥣", rating: 3.8 },
    { name: "Veg Sprouts", description: "Nutritious sprouted lentils", icon: "🌱", rating: 4.2 },
    { name: "Veg Salad", description: "Fresh mixed vegetables", icon: "🥗", rating: 4.1 },
    { name: "Mayonnaise", description: "Creamy condiment", icon: "🧴", rating: 3.9 },
    { name: "Milk", description: "Hot or cold milk", icon: "🥛", rating: 4.3 },
    { name: "Coffee", description: "Hot brewed coffee", icon: "☕", rating: 4.6 },
    { name: "Boiled Egg", description: "Nutritious boiled egg", icon: "🥚", rating: 4.3 }
],
lunch: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Salad", description: "Fresh crunchy salad", icon: "🥗", rating: 4.1 },
    { name: "Chapati", description: "Whole wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Fryams", description: "Crispy fried wafers", icon: "🍘", rating: 4.2 },
    { name: "Alu Kabuli Channa Masala", description: "Potato and chickpea curry", icon: "🥔", rating: 4.3 },
    { name: "Tamarind Rice", description: "Tangy rice dish with tamarind", icon: "🍛", rating: 4.4 },
    { name: "Dal Pancharatan", description: "Mixed lentil curry", icon: "🍲", rating: 4.3 },
    { name: "Cauliflower Pickle", description: "Spicy cauliflower pickle", icon: "🥒", rating: 4.2 },
    { name: "Brown Rice", description: "Nutty whole grain rice", icon: "🍘", rating: 4.2 },
    { name: "Samalu Millet", description: "Nutritious little millet", icon: "🌾", rating: 4.0 },
    { name: "Curd", description: "Set yogurt", icon: "🥣", rating: 4.3 },
    { name: "Butter Milk", description: "Refreshing spiced drink", icon: "🥛", rating: 4.2 },
    { name: "Crispy Fried Potato", description: "Crunchy fried potato", icon: "🍟", rating: 4.4 }
],
snacks: [
    { name: "Mirchi Baji", description: "Fried green chili fritters", icon: "🌶️", rating: 4.4 },
    { name: "Tea", description: "Traditional Indian tea", icon: "🍵", rating: 4.5 },
    { name: "Milk", description: "Hot/cold milk", icon: "🥛", rating: 4.3 }
],
dinner: [
    { name: "Plain Rice", description: "Steamed plain rice", icon: "🍚", rating: 4.0 },
    { name: "Mix Veg Salad", description: "Fresh vegetables with dressing", icon: "🥗", rating: 4.1 },
    { name: "Idly", description: "Soft steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Chapati", description: "Whole wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Alu Chips", description: "Crispy potato chips", icon: "🥔", rating: 4.3 },
    { name: "Beans Carrot Kurma", description: "Creamy curry with beans and carrots", icon: "🥕", rating: 4.4 },
    { name: "Pappu Saru Rasam", description: "Lentil and tamarind soup", icon: "🥘", rating: 4.2 },
    { name: "Ginger Coconut Chutney", description: "Spicy ginger and coconut chutney", icon: "🫚", rating: 4.2 },
    { name: "Yellow Mong Dal", description: "Spiced yellow moong lentils", icon: "🍲", rating: 4.3 },
    { name: "Bendakai Pachadi", description: "Spicy okra chutney", icon: "🧄", rating: 4.2 },
    { name: "Curd", description: "Smooth yogurt", icon: "🥣", rating: 4.3 },
    { name: "Cauliflower Pickle", description: "Tangy cauliflower pickle", icon: "🥒", rating: 4.2 },
    { name: "Fried Rice", description: "Rice stir-fried with veggies", icon: "🍛", rating: 4.4 }
]

                },
                sunday: {
                   breakfast: [
    { name: "Idly", description: "Steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Semiya Bath", description: "Vermicelli cooked with spices", icon: "🍝", rating: 4.0 },
    { name: "Tiffin Sambar", description: "Lentil stew with vegetables", icon: "🥘", rating: 4.3 },
    { name: "Garlic Peanut Chutney", description: "Spicy chutney made with garlic and peanuts", icon: "🌶️", rating: 4.1 },
    { name: "Onion & Tomato Chutney", description: "Tangy onion-tomato mix", icon: "🧅", rating: 4.2 },
    { name: "Jam", description: "Fruit jam spread", icon: "🍓", rating: 3.9 },
    { name: "Bread", description: "Freshly baked slices", icon: "🍞", rating: 4.0 },
    { name: "Cornflakes", description: "Crunchy breakfast cereal", icon: "🥣", rating: 3.8 },
    { name: "Veg Sprouts", description: "Nutritious sprouted legumes", icon: "🌱", rating: 4.1 },
    { name: "Veg Salad", description: "Mixed vegetable salad", icon: "🥗", rating: 4.0 },
    { name: "Mayonnaise", description: "Creamy dressing", icon: "🧴", rating: 3.9 },
    { name: "Milk", description: "Hot or cold dairy milk", icon: "🥛", rating: 4.4 },
    { name: "Coffee", description: "Brewed filter coffee", icon: "☕", rating: 4.6 },
    { name: "Boiled Egg", description: "Perfectly boiled eggs", icon: "🥚", rating: 4.3 }
],
lunch: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Salad", description: "Fresh vegetable mix", icon: "🥗", rating: 4.1 },
    { name: "Chapati", description: "Whole wheat Indian flatbread", icon: "🍞", rating: 4.3 },
    { name: "Alu Pusa Fry", description: "Fried potatoes with spices", icon: "🥔", rating: 4.2 },
    { name: "Paneer Capsicum", description: "Cottage cheese with bell peppers", icon: "🧀", rating: 4.4 },
    { name: "Veg Biryani", description: "Spiced rice with vegetables", icon: "🍛", rating: 4.5 },
    { name: "Veg Katta", description: "Vegetarian curry with a tangy twist", icon: "🥘", rating: 4.0 },
    { name: "Mango Pickle", description: "Spicy mango pickle", icon: "🥭", rating: 4.1 },
    { name: "Chicken Masala", description: "Spicy chicken curry", icon: "🍗", rating: 4.6 },
    { name: "Curd", description: "Plain yogurt", icon: "🥣", rating: 4.3 },
    { name: "Onion Raitha", description: "Yogurt with onion slices", icon: "🧅", rating: 4.2 }
],
snacks: [
    { name: "Biscuit and Tea", description: "Light evening snack", icon: "🍪☕", rating: 4.0 },
    { name: "Milk", description: "Hot or cold dairy milk", icon: "🥛", rating: 4.2 }
],
dinner: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Veg Salad", description: "Fresh vegetable mix", icon: "🥗", rating: 4.1 },
    { name: "Chapati", description: "Whole wheat Indian flatbread", icon: "🍞", rating: 4.3 },
    { name: "Carrot Beans White Peas Dry", description: "Dry sabzi with carrot, beans and peas", icon: "🥕", rating: 4.2 },
    { name: "Garlic Peanut Chutney", description: "Spicy chutney with garlic and peanuts", icon: "🌶️", rating: 4.1 },
    { name: "Rasam", description: "Spicy South Indian soup", icon: "🍲", rating: 4.4 },
    { name: "Kandhi Pachadi", description: "Toor dal chutney", icon: "🥣", rating: 4.0 },
    { name: "Curd", description: "Plain yogurt", icon: "🥣", rating: 4.3 },
    { name: "Mango Pickle", description: "Spicy mango pickle", icon: "🥭", rating: 4.1 },
    { name: "Fried Rice", description: "Stir-fried rice with vegetables", icon: "🍚", rating: 4.4 }
]

                }
            },
            aravali: {
                monday: {
                    breakfast: [
    { name: "Idly", description: "Steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Mysore Bajji", description: "Deep-fried spicy fritters", icon: "🍥", rating: 4.3 },
    { name: "Wheat Rava Upma", description: "Savory porridge made from wheat semolina", icon: "🍚", rating: 4.0 },
    { name: "Tiffin Sambar", description: "South Indian lentil stew", icon: "🥘", rating: 4.3 },
    { name: "Peanut Chutney", description: "Creamy peanut-based chutney", icon: "🥜", rating: 4.1 },
    { name: "Mint Chutney", description: "Refreshing mint-flavored chutney", icon: "🌿", rating: 4.2 },
    { name: "Jam", description: "Fruit-based spread", icon: "🍓", rating: 3.9 },
    { name: "Bread", description: "Soft slices of fresh bread", icon: "🍞", rating: 4.0 },
    { name: "Cornflakes", description: "Crispy corn-based cereal", icon: "🥣", rating: 3.8 },
    { name: "Veg Sprouts", description: "Healthy sprouted legumes", icon: "🌱", rating: 4.1 },
    { name: "Veg Salad", description: "Mixed fresh vegetables", icon: "🥗", rating: 4.0 },
    { name: "Mayonnaise", description: "Smooth and creamy condiment", icon: "🧴", rating: 3.9 },
    { name: "Milk", description: "Hot or cold dairy drink", icon: "🥛", rating: 4.4 },
    { name: "Coffee", description: "Strong brewed coffee", icon: "☕", rating: 4.6 },
    { name: "Boiled Egg", description: "Perfectly boiled eggs", icon: "🥚", rating: 4.3 }
],
lunch: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Salad", description: "Fresh crunchy mix", icon: "🥗", rating: 4.1 },
    { name: "Chapati", description: "Soft Indian bread", icon: "🍞", rating: 4.3 },
    { name: "Sorakai 65", description: "Crispy bottle gourd fry", icon: "🥬", rating: 4.2 },
    { name: "Mix Veg Curry", description: "Assorted vegetables in spicy gravy", icon: "🥘", rating: 4.3 },
    { name: "Curry Leaves Rice", description: "Fragrant rice with curry leaves", icon: "🌿", rating: 4.2 },
    { name: "Mixed Dal", description: "Lentil medley with spices", icon: "🥣", rating: 4.0 },
    { name: "Mango Pickle", description: "Spicy and tangy pickle", icon: "🥭", rating: 4.1 },
    { name: "Brown Rice", description: "Nutritious brown rice", icon: "🍘", rating: 4.2 },
    { name: "Arikalu Millet", description: "Healthy millet variety", icon: "🌾", rating: 4.1 },
    { name: "Curd", description: "Plain yogurt", icon: "🥣", rating: 4.3 },
    { name: "Butter Milk", description: "Spiced yogurt drink", icon: "🥛", rating: 4.0 },
    { name: "Crispy Fried Potato", description: "Golden and crispy potato fries", icon: "🍟", rating: 4.4 }
],
snacks: [
    { name: "Pani Poori and Tea", description: "Crispy street snack with flavored water", icon: "🥟☕", rating: 4.5 },
    { name: "Milk", description: "Hot or cold dairy drink", icon: "🥛", rating: 4.2 }
],
dinner: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Mix Veg Salad", description: "Fresh veggie blend", icon: "🥗", rating: 4.1 },
    { name: "Idly", description: "Steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Chapati", description: "Whole wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Carrot Fry", description: "Sautéed spiced carrots", icon: "🥕", rating: 4.2 },
    { name: "Boiled Egg", description: "Protein-rich eggs", icon: "🥚", rating: 4.3 },
    { name: "Veg Sambar", description: "Lentil-based veg stew", icon: "🥘", rating: 4.4 },
    { name: "Peanut Chutney", description: "Spicy and creamy chutney", icon: "🥜", rating: 4.1 },
    { name: "Dhal Tadka", description: "Yellow lentils tempered with spices", icon: "🍲", rating: 4.3 },
    { name: "Vankaya Pachadi", description: "Brinjal (eggplant) chutney", icon: "🍆", rating: 4.2 },
    { name: "Curd", description: "Plain yogurt", icon: "🥣", rating: 4.3 },
    { name: "Mango Pickle", description: "Zesty mango condiment", icon: "🥭", rating: 4.1 },
    { name: "Semiya Kesari", description: "Sweet vermicelli dessert", icon: "🍮", rating: 4.5 }
]

                },
                tuesday: {
    
                   breakfast: [
    { name: "Idly", description: "Steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Onion Dosa", description: "Crispy crepe with caramelized onions", icon: "🥞", rating: 4.4 },
    { name: "Masala Poha", description: "Flattened rice cooked with spices", icon: "🍛", rating: 4.1 },
    { name: "Tiffin Sambar", description: "Lentil stew with vegetables", icon: "🥘", rating: 4.3 },
    { name: "Coconut Chutney", description: "Creamy chutney made with coconut", icon: "🥥", rating: 4.2 },
    { name: "Onion Chutney", description: "Spicy chutney made with onions", icon: "🧅", rating: 4.0 },
    { name: "Jam", description: "Sweet fruit preserve", icon: "🍓", rating: 3.9 },
    { name: "Bread", description: "Soft bread slices", icon: "🍞", rating: 4.0 },
    { name: "Cornflakes", description: "Crispy cereal flakes", icon: "🥣", rating: 3.8 },
    { name: "Veg Sprouts", description: "Nutritious sprouted legumes", icon: "🌱", rating: 4.1 },
    { name: "Veg Salad", description: "Fresh chopped vegetables", icon: "🥗", rating: 4.0 },
    { name: "Mayonnaise", description: "Creamy dressing", icon: "🧴", rating: 3.9 },
    { name: "Milk", description: "Fresh dairy milk", icon: "🥛", rating: 4.4 },
    { name: "Coffee", description: "Strong brewed beverage", icon: "☕", rating: 4.6 },
    { name: "Boiled Egg", description: "Perfectly cooked eggs", icon: "🥚", rating: 4.3 }
],
lunch: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Salad", description: "Fresh veggie mix", icon: "🥗", rating: 4.1 },
    { name: "Chapati", description: "Soft whole wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Ladies Finger Fry", description: "Crispy okra fry", icon: "🟩", rating: 4.2 },
    { name: "Aloo Green Peas Curry", description: "Potatoes and peas in spicy gravy", icon: "🥔", rating: 4.3 },
    { name: "Tomato Rice", description: "Tangy tomato-flavored rice", icon: "🍅", rating: 4.2 },
    { name: "Yellow Dal", description: "Tempered yellow lentils", icon: "🍲", rating: 4.1 },
    { name: "Cauliflower Pickle", description: "Spicy cauliflower preserve", icon: "🥦", rating: 4.0 },
    { name: "Brown Rice", description: "Healthy whole grain rice", icon: "🍘", rating: 4.2 },
    { name: "Oodalu Millet", description: "Nutritious millet variety", icon: "🌾", rating: 4.1 },
    { name: "Curd", description: "Plain yogurt", icon: "🥣", rating: 4.3 },
    { name: "Butter Milk", description: "Spiced yogurt drink", icon: "🥛", rating: 4.0 },
    { name: "Crispy Fried Potato", description: "Golden fried potato slices", icon: "🍟", rating: 4.4 }
],
snacks: [
    { name: "Dilpasand and Tea", description: "Sweet puff pastry with tea", icon: "🥮☕", rating: 4.4 },
    { name: "Milk", description: "Fresh hot or cold milk", icon: "🥛", rating: 4.2 }
],
dinner: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Mix Veg Salad", description: "Colorful veggie blend", icon: "🥗", rating: 4.1 },
    { name: "Idly", description: "Soft steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Chapati", description: "Whole wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Egg Burji", description: "Spicy scrambled eggs", icon: "🍳", rating: 4.4 },
    { name: "Channa Masala", description: "Chickpeas cooked in rich gravy", icon: "🫘", rating: 4.3 },
    { name: "Sambar", description: "Lentil stew with vegetables", icon: "🥘", rating: 4.4 },
    { name: "Coconut Chutney", description: "Chutney made from fresh coconut", icon: "🥥", rating: 4.2 },
    { name: "Rajma Dhal", description: "Kidney beans in spiced curry", icon: "🍛", rating: 4.3 },
    { name: "Dondakai Pachadi", description: "Ivy gourd chutney", icon: "🌿", rating: 4.2 },
    { name: "Curd", description: "Thick yogurt", icon: "🥣", rating: 4.3 },
    { name: "Cauliflower Pickle", description: "Spicy cauliflower condiment", icon: "🥦", rating: 4.0 },
    { name: "Fried Rice", description: "Rice stir-fried with vegetables", icon: "🍚", rating: 4.5 }
]

                },
                wednesday: {
                    breakfast: [
    { name: "Idly", description: "Soft steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Rava Upma", description: "Semolina cooked with spices and veggies", icon: "🍲", rating: 4.1 },
    { name: "Attukulu Upma", description: "Beaten rice cooked with veggies", icon: "🍛", rating: 4.0 },
    { name: "Tiffin Sambar", description: "South Indian lentil soup", icon: "🥘", rating: 4.3 },
    { name: "Ginger Palli Chutney", description: "Spicy ginger and peanut chutney", icon: "🌶️", rating: 4.2 },
    { name: "Tomato Chutney", description: "Tangy chutney made with tomatoes", icon: "🍅", rating: 4.1 },
    { name: "Jam", description: "Sweet fruit preserve", icon: "🍓", rating: 3.9 },
    { name: "Bread", description: "Soft bread slices", icon: "🍞", rating: 4.0 },
    { name: "Cornflakes", description: "Crispy corn cereal", icon: "🥣", rating: 3.8 },
    { name: "Veg Sprouts", description: "Nutritious sprouted legumes", icon: "🌱", rating: 4.1 },
    { name: "Veg Salad", description: "Fresh chopped vegetable salad", icon: "🥗", rating: 4.0 },
    { name: "Mayonnaise", description: "Creamy condiment", icon: "🧴", rating: 3.9 },
    { name: "Milk", description: "Hot or cold dairy milk", icon: "🥛", rating: 4.4 },
    { name: "Coffee", description: "Strong brewed coffee", icon: "☕", rating: 4.6 },
    { name: "Boiled Egg", description: "Hard-boiled egg", icon: "🥚", rating: 4.3 }
],
lunch: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Salad", description: "Fresh veggie mix", icon: "🥗", rating: 4.1 },
    { name: "Chapati", description: "Whole wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Alu Mudhkura", description: "Potatoes cooked with amaranth leaves", icon: "🥬", rating: 4.2 },
    { name: "Tomato Louki Channa", description: "Bottle gourd and chickpea curry", icon: "🍅", rating: 4.2 },
    { name: "Green Peas Rice", description: "Rice flavored with green peas", icon: "🌾", rating: 4.3 },
    { name: "Dal Makhani", description: "Creamy black lentil curry", icon: "🍛", rating: 4.4 },
    { name: "Mango Pickle", description: "Spicy raw mango condiment", icon: "🥭", rating: 4.1 },
    { name: "Brown Rice", description: "Whole grain healthy rice", icon: "🍘", rating: 4.2 },
    { name: "Samalu Millet", description: "Traditional millet rice", icon: "🌾", rating: 4.0 },
    { name: "Curd", description: "Plain yogurt", icon: "🥣", rating: 4.3 },
    { name: "Butter Milk", description: "Spiced yogurt drink", icon: "🥛", rating: 4.1 },
    { name: "Crispy Fried Potato", description: "Golden crispy potato wedges", icon: "🍟", rating: 4.4 }
],
snacks: [
    { name: "Masala Palli", description: "Spiced peanuts", icon: "🥜", rating: 4.3 },
    { name: "Badam Milk", description: "Almond-flavored sweet milk", icon: "🥛", rating: 4.5 }
],
dinner: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Mix Veg Salad", description: "Colorful salad with fresh veggies", icon: "🥗", rating: 4.1 },
    { name: "Idly", description: "Soft steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Chapati", description: "Soft whole wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Methi Paneer", description: "Fenugreek and paneer curry", icon: "🧀", rating: 4.4 },
    { name: "Chicken Curry", description: "Spicy chicken in gravy", icon: "🍗", rating: 4.5 },
    { name: "Rasam", description: "South Indian spicy tamarind soup", icon: "🥣", rating: 4.3 },
    { name: "Ginger Palli Chutney", description: "Zesty ginger and peanut chutney", icon: "🌶️", rating: 4.2 },
    { name: "Dal Pancharatan", description: "Mix of five lentils cooked with spices", icon: "🍲", rating: 4.4 },
    { name: "Onion Pachadi", description: "Onion-based tangy chutney", icon: "🧅", rating: 4.1 },
    { name: "Curd", description: "Thick natural yogurt", icon: "🥣", rating: 4.3 },
    { name: "Mango Pickle", description: "Tangy and spicy mango pickle", icon: "🥭", rating: 4.1 },
    { name: "Fried Rice", description: "Rice tossed with veggies and spices", icon: "🍚", rating: 4.5 }
]

                },
                thursday: {
                    breakfast: [
    { name: "Idly", description: "Soft steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Chapati", description: "Whole wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Wheat Veg Upma", description: "Wholesome upma with vegetables", icon: "🍲", rating: 4.1 },
    { name: "Tiffin Sambar", description: "Flavorful lentil soup", icon: "🥘", rating: 4.3 },
    { name: "Garlic Coconut Chutney", description: "Chutney with coconut and garlic twist", icon: "🧄", rating: 4.2 },
    { name: "Coriander Chutney", description: "Fresh chutney made from coriander leaves", icon: "🌿", rating: 4.1 },
    { name: "Jam", description: "Sweet fruit preserve", icon: "🍓", rating: 3.9 },
    { name: "Bread", description: "Soft bread slices", icon: "🍞", rating: 4.0 },
    { name: "Cornflakes", description: "Crunchy breakfast cereal", icon: "🥣", rating: 3.8 },
    { name: "Veg Sprouts", description: "Nutritious sprouted beans", icon: "🌱", rating: 4.1 },
    { name: "Veg Salad", description: "Fresh salad with seasonal vegetables", icon: "🥗", rating: 4.0 },
    { name: "Mayonnaise", description: "Creamy and tangy spread", icon: "🧴", rating: 3.9 },
    { name: "Milk", description: "Hot or cold fresh milk", icon: "🥛", rating: 4.4 },
    { name: "Coffee", description: "Aromatic hot coffee", icon: "☕", rating: 4.6 },
    { name: "Boiled Egg", description: "Protein-rich boiled egg", icon: "🥚", rating: 4.3 }
],
lunch: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Salad", description: "Crunchy fresh vegetables", icon: "🥗", rating: 4.1 },
    { name: "Chapati", description: "Soft wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Dondakai 65", description: "Crispy fried ivy gourd", icon: "🍽️", rating: 4.2 },
    { name: "Cabbage Aloo Curry", description: "Cabbage and potato curry", icon: "🥬", rating: 4.2 },
    { name: "Kitchadi", description: "Savory rice and lentil dish", icon: "🍛", rating: 4.3 },
    { name: "Dal Tadka", description: "Spiced yellow lentils", icon: "🥣", rating: 4.4 },
    { name: "Cauliflower Pickle", description: "Spicy pickle made with cauliflower", icon: "🥒", rating: 4.1 },
    { name: "Brown Rice", description: "Nutritious whole grain rice", icon: "🍘", rating: 4.2 },
    { name: "Korralu Millet", description: "High-fiber foxtail millet", icon: "🌾", rating: 4.0 },
    { name: "Curd", description: "Plain yogurt", icon: "🥣", rating: 4.3 },
    { name: "Butter Milk", description: "Cooling spiced yogurt drink", icon: "🥛", rating: 4.1 },
    { name: "Crispy Fried Potato", description: "Crispy potato bites", icon: "🍟", rating: 4.4 }
],
snacks: [
    { name: "Pastry", description: "Soft and sweet baked dessert", icon: "🧁", rating: 4.4 },
    { name: "Tea", description: "Refreshing Indian tea", icon: "🍵", rating: 4.5 },
    { name: "Milk", description: "Hot/cold dairy milk", icon: "🥛", rating: 4.3 }
],
dinner: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Mix Veg Salad", description: "Chopped vegetables with dressing", icon: "🥗", rating: 4.1 },
    { name: "Idly", description: "Soft steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Chapati", description: "Whole wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Potato Chips", description: "Crispy deep-fried potato slices", icon: "🥔", rating: 4.2 },
    { name: "Tindle Masala", description: "Tindle meat substitute in spicy masala", icon: "🌱", rating: 4.3 },
    { name: "Egg Curry", description: "Spiced egg gravy", icon: "🍛", rating: 4.4 },
    { name: "Garlic Coconut Chutney", description: "Chutney with garlic and coconut", icon: "🧄", rating: 4.2 },
    { name: "Yellow Mong Dal Fry", description: "Fried mung dal with spices", icon: "🍲", rating: 4.3 },
    { name: "Soorakai Pachadi", description: "Bottle gourd chutney", icon: "🥒", rating: 4.1 },
    { name: "Curd", description: "Plain thick yogurt", icon: "🥣", rating: 4.3 },
    { name: "Cauliflower Pickle", description: "Tangy cauliflower-based pickle", icon: "🥬", rating: 4.1 },
    { name: "Banana", description: "Fresh ripe banana", icon: "🍌", rating: 4.5 }
]

                },
                friday: {
                   breakfast: [
    { name: "Idly", description: "Soft steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Attukulu", description: "Flattened rice preparation", icon: "🍚", rating: 4.1 },
    { name: "Tomato Rawa Bath", description: "Semolina upma with tangy tomato flavor", icon: "🍅", rating: 4.2 },
    { name: "Tiffin Sambar", description: "Spiced lentil curry", icon: "🥘", rating: 4.3 },
    { name: "Mirchi Palli Chutney", description: "Spicy green chili and peanut chutney", icon: "🌶️", rating: 4.2 },
    { name: "Ginger Chutney", description: "Tangy and spicy ginger-based chutney", icon: "🫚", rating: 4.1 },
    { name: "Jam", description: "Fruit-flavored preserve", icon: "🍓", rating: 3.9 },
    { name: "Bread", description: "Soft baked bread slices", icon: "🍞", rating: 4.0 },
    { name: "Cornflakes", description: "Crispy breakfast cereal", icon: "🥣", rating: 3.8 },
    { name: "Veg Sprouts", description: "Protein-packed sprouted legumes", icon: "🌱", rating: 4.2 },
    { name: "Veg Salad", description: "Fresh veggie mix with dressing", icon: "🥗", rating: 4.1 },
    { name: "Mayonnaise", description: "Creamy and tangy spread", icon: "🧴", rating: 3.9 },
    { name: "Milk", description: "Hot or cold dairy milk", icon: "🥛", rating: 4.3 },
    { name: "Coffee", description: "Aromatic brewed coffee", icon: "☕", rating: 4.6 },
    { name: "Boiled Egg", description: "Simple and nutritious boiled egg", icon: "🥚", rating: 4.3 }
],
lunch: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Salad", description: "Fresh crunchy veggies", icon: "🥗", rating: 4.1 },
    { name: "Chapati", description: "Soft whole wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Gabbage Pakodi", description: "Crispy cabbage fritters", icon: "🍽️", rating: 4.2 },
    { name: "Alu Capsicum Masala", description: "Spicy potato and capsicum curry", icon: "🥔", rating: 4.3 },
    { name: "Mango Rice", description: "Tangy rice dish with raw mango", icon: "🥭", rating: 4.4 },
    { name: "Rajma Dal", description: "Kidney beans curry", icon: "🍛", rating: 4.3 },
    { name: "Mango Pickle", description: "Spicy Indian mango pickle", icon: "🥒", rating: 4.2 },
    { name: "Brown Rice", description: "Whole grain rice", icon: "🍘", rating: 4.2 },
    { name: "Oodalu Millet", description: "Barnyard millet cooked soft", icon: "🌾", rating: 4.0 },
    { name: "Curd", description: "Plain set yogurt", icon: "🥣", rating: 4.3 },
    { name: "Butter Milk", description: "Cool and spiced yogurt drink", icon: "🥛", rating: 4.2 },
    { name: "Crispy Fried Potato", description: "Golden fried potato slices", icon: "🍟", rating: 4.4 }
],
snacks: [
    { name: "Basundi", description: "Sweet thickened milk dessert", icon: "🍮", rating: 4.5 },
    { name: "Tea", description: "Traditional Indian spiced tea", icon: "🍵", rating: 4.5 },
    { name: "Milk", description: "Fresh hot/cold milk", icon: "🥛", rating: 4.3 }
],
dinner: [
    { name: "Plain Rice", description: "Simple steamed rice", icon: "🍚", rating: 4.0 },
    { name: "Mix Veg Salad", description: "Colorful mix of vegetables", icon: "🥗", rating: 4.1 },
    { name: "Idly", description: "Fluffy rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Chapati", description: "Whole wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Cabbage Fry", description: "Stir-fried cabbage with spices", icon: "🥬", rating: 4.2 },
    { name: "Chicken Curry", description: "Spicy chicken in rich gravy", icon: "🍗", rating: 4.5 },
    { name: "Veg Sambar", description: "Vegetable lentil stew", icon: "🥘", rating: 4.3 },
    { name: "Mirchi Palli Chutney", description: "Spicy chili and peanut chutney", icon: "🌶️", rating: 4.2 },
    { name: "Yellow Dal Masala", description: "Spiced yellow lentils", icon: "🍲", rating: 4.3 },
    { name: "Gongura Pachadi", description: "Tangy chutney with sorrel leaves", icon: "🌿", rating: 4.4 },
    { name: "Curd", description: "Smooth plain yogurt", icon: "🥣", rating: 4.3 },
    { name: "Mango Pickle", description: "Spicy mango-based condiment", icon: "🥭", rating: 4.2 },
    { name: "Fried Rice", description: "Stir-fried rice with vegetables", icon: "🍛", rating: 4.4 }
]

                },
                saturday: {
                    breakfast: [
    { name: "Idly", description: "Steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Uthappam", description: "Thick pancake with vegetables", icon: "🥞", rating: 4.3 },
    { name: "Tomato Bath", description: "South Indian tomato-flavored rice", icon: "🍅", rating: 4.2 },
    { name: "Sambar", description: "Lentil stew with vegetables", icon: "🥘", rating: 4.4 },
    { name: "Ginger Coconut Chutney", description: "Chutney made with ginger and coconut", icon: "🫚", rating: 4.1 },
    { name: "Dal Chutney", description: "Spicy chutney made from lentils", icon: "🌶️", rating: 4.0 },
    { name: "Jam", description: "Sweet fruit preserve", icon: "🍓", rating: 3.9 },
    { name: "Bread", description: "Soft baked bread slices", icon: "🍞", rating: 4.0 },
    { name: "Cornflakes", description: "Crunchy breakfast cereal", icon: "🥣", rating: 3.8 },
    { name: "Veg Sprouts", description: "Nutritious sprouted lentils", icon: "🌱", rating: 4.2 },
    { name: "Veg Salad", description: "Fresh mixed vegetables", icon: "🥗", rating: 4.1 },
    { name: "Mayonnaise", description: "Creamy condiment", icon: "🧴", rating: 3.9 },
    { name: "Milk", description: "Hot or cold milk", icon: "🥛", rating: 4.3 },
    { name: "Coffee", description: "Hot brewed coffee", icon: "☕", rating: 4.6 },
    { name: "Boiled Egg", description: "Nutritious boiled egg", icon: "🥚", rating: 4.3 }
],
lunch: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Salad", description: "Fresh crunchy salad", icon: "🥗", rating: 4.1 },
    { name: "Chapati", description: "Whole wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Fryams", description: "Crispy fried wafers", icon: "🍘", rating: 4.2 },
    { name: "Alu Kabuli Channa Masala", description: "Potato and chickpea curry", icon: "🥔", rating: 4.3 },
    { name: "Tamarind Rice", description: "Tangy rice dish with tamarind", icon: "🍛", rating: 4.4 },
    { name: "Dal Pancharatan", description: "Mixed lentil curry", icon: "🍲", rating: 4.3 },
    { name: "Cauliflower Pickle", description: "Spicy cauliflower pickle", icon: "🥒", rating: 4.2 },
    { name: "Brown Rice", description: "Nutty whole grain rice", icon: "🍘", rating: 4.2 },
    { name: "Samalu Millet", description: "Nutritious little millet", icon: "🌾", rating: 4.0 },
    { name: "Curd", description: "Set yogurt", icon: "🥣", rating: 4.3 },
    { name: "Butter Milk", description: "Refreshing spiced drink", icon: "🥛", rating: 4.2 },
    { name: "Crispy Fried Potato", description: "Crunchy fried potato", icon: "🍟", rating: 4.4 }
],
snacks: [
    { name: "Mirchi Baji", description: "Fried green chili fritters", icon: "🌶️", rating: 4.4 },
    { name: "Tea", description: "Traditional Indian tea", icon: "🍵", rating: 4.5 },
    { name: "Milk", description: "Hot/cold milk", icon: "🥛", rating: 4.3 }
],
dinner: [
    { name: "Plain Rice", description: "Steamed plain rice", icon: "🍚", rating: 4.0 },
    { name: "Mix Veg Salad", description: "Fresh vegetables with dressing", icon: "🥗", rating: 4.1 },
    { name: "Idly", description: "Soft steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Chapati", description: "Whole wheat flatbread", icon: "🍞", rating: 4.3 },
    { name: "Alu Chips", description: "Crispy potato chips", icon: "🥔", rating: 4.3 },
    { name: "Beans Carrot Kurma", description: "Creamy curry with beans and carrots", icon: "🥕", rating: 4.4 },
    { name: "Pappu Saru Rasam", description: "Lentil and tamarind soup", icon: "🥘", rating: 4.2 },
    { name: "Ginger Coconut Chutney", description: "Spicy ginger and coconut chutney", icon: "🫚", rating: 4.2 },
    { name: "Yellow Mong Dal", description: "Spiced yellow moong lentils", icon: "🍲", rating: 4.3 },
    { name: "Bendakai Pachadi", description: "Spicy okra chutney", icon: "🧄", rating: 4.2 },
    { name: "Curd", description: "Smooth yogurt", icon: "🥣", rating: 4.3 },
    { name: "Cauliflower Pickle", description: "Tangy cauliflower pickle", icon: "🥒", rating: 4.2 },
    { name: "Fried Rice", description: "Rice stir-fried with veggies", icon: "🍛", rating: 4.4 }
]

                },
                sunday: {
                   breakfast: [
    { name: "Idly", description: "Steamed rice cakes", icon: "🥣", rating: 4.2 },
    { name: "Semiya Bath", description: "Vermicelli cooked with spices", icon: "🍝", rating: 4.0 },
    { name: "Tiffin Sambar", description: "Lentil stew with vegetables", icon: "🥘", rating: 4.3 },
    { name: "Garlic Peanut Chutney", description: "Spicy chutney made with garlic and peanuts", icon: "🌶️", rating: 4.1 },
    { name: "Onion & Tomato Chutney", description: "Tangy onion-tomato mix", icon: "🧅", rating: 4.2 },
    { name: "Jam", description: "Fruit jam spread", icon: "🍓", rating: 3.9 },
    { name: "Bread", description: "Freshly baked slices", icon: "🍞", rating: 4.0 },
    { name: "Cornflakes", description: "Crunchy breakfast cereal", icon: "🥣", rating: 3.8 },
    { name: "Veg Sprouts", description: "Nutritious sprouted legumes", icon: "🌱", rating: 4.1 },
    { name: "Veg Salad", description: "Mixed vegetable salad", icon: "🥗", rating: 4.0 },
    { name: "Mayonnaise", description: "Creamy dressing", icon: "🧴", rating: 3.9 },
    { name: "Milk", description: "Hot or cold dairy milk", icon: "🥛", rating: 4.4 },
    { name: "Coffee", description: "Brewed filter coffee", icon: "☕", rating: 4.6 },
    { name: "Boiled Egg", description: "Perfectly boiled eggs", icon: "🥚", rating: 4.3 }
],
lunch: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Salad", description: "Fresh vegetable mix", icon: "🥗", rating: 4.1 },
    { name: "Chapati", description: "Whole wheat Indian flatbread", icon: "🍞", rating: 4.3 },
    { name: "Alu Pusa Fry", description: "Fried potatoes with spices", icon: "🥔", rating: 4.2 },
    { name: "Paneer Capsicum", description: "Cottage cheese with bell peppers", icon: "🧀", rating: 4.4 },
    { name: "Veg Biryani", description: "Spiced rice with vegetables", icon: "🍛", rating: 4.5 },
    { name: "Veg Katta", description: "Vegetarian curry with a tangy twist", icon: "🥘", rating: 4.0 },
    { name: "Mango Pickle", description: "Spicy mango pickle", icon: "🥭", rating: 4.1 },
    { name: "Chicken Masala", description: "Spicy chicken curry", icon: "🍗", rating: 4.6 },
    { name: "Curd", description: "Plain yogurt", icon: "🥣", rating: 4.3 },
    { name: "Onion Raitha", description: "Yogurt with onion slices", icon: "🧅", rating: 4.2 }
],
snacks: [
    { name: "Biscuit and Tea", description: "Light evening snack", icon: "🍪☕", rating: 4.0 },
    { name: "Milk", description: "Hot or cold dairy milk", icon: "🥛", rating: 4.2 }
],
dinner: [
    { name: "Plain Rice", description: "Steamed white rice", icon: "🍚", rating: 4.0 },
    { name: "Veg Salad", description: "Fresh vegetable mix", icon: "🥗", rating: 4.1 },
    { name: "Chapati", description: "Whole wheat Indian flatbread", icon: "🍞", rating: 4.3 },
    { name: "Carrot Beans White Peas Dry", description: "Dry sabzi with carrot, beans and peas", icon: "🥕", rating: 4.2 },
    { name: "Garlic Peanut Chutney", description: "Spicy chutney with garlic and peanuts", icon: "🌶️", rating: 4.1 },
    { name: "Rasam", description: "Spicy South Indian soup", icon: "🍲", rating: 4.4 },
    { name: "Kandhi Pachadi", description: "Toor dal chutney", icon: "🥣", rating: 4.0 },
    { name: "Curd", description: "Plain yogurt", icon: "🥣", rating: 4.3 },
    { name: "Mango Pickle", description: "Spicy mango pickle", icon: "🥭", rating: 4.1 },
    { name: "Fried Rice", description: "Stir-fried rice with vegetables", icon: "🍚", rating: 4.4 }
]

                }
            }
        };

        // Get current date and day of the week
        function getCurrentDay() {
            const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
            const today = new Date();
            return days[today.getDay()];
        }

        // Update current date display
        function updateDate() {
            const dateElement = document.getElementById('current-date');
            const menuDateElement = document.getElementById('menu-date');
            const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
            const today = new Date();
            const dateString = today.toLocaleDateString('en-US', options);
            
            dateElement.innerHTML = `<i class="fas fa-calendar-alt"></i> ${dateString}`;
            menuDateElement.textContent = dateString;
        }
        
        // Initialize date
        updateDate();
        
        // Generate star rating HTML based on rating value
        function generateStarRating(rating) {
            const fullStars = Math.floor(rating);
            const halfStar = rating % 1 >= 0.5;
            const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
            
            let starsHTML = '';
            
            // Full stars
            for (let i = 0; i < fullStars; i++) {
                starsHTML += '<i class="fas fa-star"></i>';
            }
            
            // Half star
            if (halfStar) {
                starsHTML += '<i class="fas fa-star-half-alt"></i>';
            }
            
            // Empty stars
            for (let i = 0; i < emptyStars; i++) {
                starsHTML += '<i class="far fa-star"></i>';
            }
            
            return starsHTML;
        }
        
        // Populate meal content for a specific day
        function populateMealContent(hostelId, day, mealType) {
            const mealContent = document.getElementById(mealType);
            mealContent.innerHTML = '';
            
            // Check if hostel exists and menu data exists for this day
            if (!hostelMenus[hostelId] || !hostelMenus[hostelId][day] || !hostelMenus[hostelId][day][mealType] || hostelMenus[hostelId][day][mealType].length === 0) {
                // If no data for this day, show Monday's menu as fallback
                if (day !== 'monday' && hostelMenus[hostelId] && hostelMenus[hostelId]['monday'] && hostelMenus[hostelId]['monday'][mealType]) {
                    const fallbackMessage = document.createElement('div');
                    fallbackMessage.className = 'food-item';
                    fallbackMessage.innerHTML = `
                        <div class="food-icon">ℹ️</div>
                        <div class="food-details">
                            <div class="food-name">Menu not yet updated</div>
                            <div class="food-description">Showing Monday's menu as reference. Please check back later.</div>
                        </div>
                    `;
                    mealContent.appendChild(fallbackMessage);
                    
                    // Show Monday's menu items
                    hostelMenus[hostelId]['monday'][mealType].forEach(meal => {
                        addFoodItem(mealContent, meal);
                    });
                } else {
                    // If no data at all
                    const noDataMessage = document.createElement('div');
                    noDataMessage.className = 'food-item';
                    noDataMessage.innerHTML = `
                        <div class="food-icon">ℹ️</div>
                        <div class="food-details">
                            <div class="food-name">No menu available</div>
                            <div class="food-description">Menu for this day has not been updated yet.</div>
                        </div>
                    `;
                    mealContent.appendChild(noDataMessage);
                }
                return;
            }
            
            // Add food items to the meal content
            const meals = hostelMenus[hostelId][day][mealType];
            meals.forEach(meal => {
                addFoodItem(mealContent, meal);
            });
        }
        
        // Add a food item to the meal content
        function addFoodItem(container, meal) {
            const foodItem = document.createElement('div');
            foodItem.className = 'food-item';
            
            foodItem.innerHTML = `
                <div class="food-icon">${meal.icon}</div>
                <div class="food-details">
                    <div class="food-name">${meal.name}</div>
                    <div class="food-description">${meal.description || 'Freshly prepared'}</div>
                </div>
                <div class="food-rating">
                    <div class="stars-row">${generateStarRating(meal.rating)}</div>
                    <span class="rating-value">${meal.rating}</span>
                </div>
            `;
            
            container.appendChild(foodItem);
        }
        
        // Calculate overall rating for a hostel on a specific day
        function calculateOverallRating(hostelId, day) {
            let totalRating = 0;
            let count = 0;
            
            // If no data for this day, use Monday's data
            const menuDay = (hostelMenus[hostelId][day]) ? day : 'monday';
            
            for (const mealType in hostelMenus[hostelId][menuDay]) {
                hostelMenus[hostelId][menuDay][mealType].forEach(meal => {
                    totalRating += meal.rating;
                    count++;
                });
            }
            
            return count > 0 ? (totalRating / count).toFixed(1) : "0.0";
        }
        
        // Update overall rating display
        function updateOverallRating(hostelId, day) {
            const overallRating = calculateOverallRating(hostelId, day);
            const ratingElement = document.getElementById('overall-rating');
            const ratingValueElement = document.getElementById('rating-value');
            
            ratingElement.innerHTML = generateStarRating(overallRating);
            ratingValueElement.textContent = overallRating;
        }
        
        // Page transition
        function showPage(pageId) {
            const pages = document.querySelectorAll('.page');
            pages.forEach(page => {
                if (page.id === pageId) {
                    page.classList.remove('inactive');
                    page.classList.add('active');
                } else {
                    page.classList.remove('active');
                    page.classList.add('inactive');
                }
            });
        }
        
        // Initialize the application
        async function initApp() {
            // Load menu from database first
            const dbMenus = await fetchMenuFromDatabase();
            const menuStatus = document.getElementById('menuStatus');
            if (dbMenus) {
                hostelMenus = dbMenus;
                console.log('✅ Menu loaded from database');
                if (menuStatus) menuStatus.innerHTML = '<i class="fas fa-circle-check" aria-hidden="true"></i> Live menu loaded';
            } else {
                console.log('⚠️ Using default hardcoded menu');
                if (menuStatus) menuStatus.innerHTML = '<i class="fas fa-circle-info" aria-hidden="true"></i> Showing standard weekly menu';
            }
            if (menuStatus) menuStatus.classList.add('is-ready');
            
            const currentDay = getCurrentDay();
            const dayButtons = document.querySelectorAll('.day-button');
            
            // Mark the given day as the active (pressed) day button
            function setActiveDay(day) {
                dayButtons.forEach(btn => {
                    const isActive = btn.getAttribute('data-day') === day;
                    btn.classList.toggle('active', isActive);
                    btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
                });
            }

            // Set the current day as active
            dayButtons.forEach(button => {
                if (button.getAttribute('data-day') === currentDay) {
                    button.classList.add('today');
                    button.insertAdjacentHTML('beforeend', '<span class="sr-only"> (today)</span>');
                }
            });
            setActiveDay(currentDay);
            
            // Hostel selection functionality
            const hostelCards = document.querySelectorAll('.hostel-card');
            
            // Helper function to handle hostel selection
            function selectHostel(card) {
                // Get hostel data
                const hostelId = card.getAttribute('data-hostel');
                const hostelName = card.querySelector('.hostel-name').textContent;
                const hostelDescription = card.querySelector('.hostel-description').textContent;
                const hostelType = card.getAttribute('data-type');
                const hostelImage = card.querySelector('.hostel-image').src;
                
                // Update selected hostel info
                document.getElementById('selected-hostel-title').textContent = hostelName;
                document.getElementById('selected-hostel-description').textContent = hostelDescription;
                document.getElementById('selected-hostel-type').textContent = hostelType;
                document.getElementById('selected-hostel-img').src = hostelImage;
                
                // Populate meal content for the selected hostel and current day
                setActiveDay(currentDay);
                populateMealContent(hostelId, currentDay, 'breakfast');
                populateMealContent(hostelId, currentDay, 'lunch');
                populateMealContent(hostelId, currentDay, 'snacks');
                populateMealContent(hostelId, currentDay, 'dinner');
                
                // Update overall rating
                updateOverallRating(hostelId, currentDay);
                
                // Show menu page
                showPage('menu-page');
                
                // Scroll to top
                window.scrollTo(0, 0);
            }

            hostelCards.forEach(card => {
                // Click on entire card
                card.addEventListener('click', (e) => {
                    selectHostel(card);
                });
                
                // Also handle button click explicitly
                const btn = card.querySelector('.select-hostel-btn');
                if (btn) {
                    btn.addEventListener('click', (e) => {
                        e.stopPropagation(); // Prevent double trigger
                        selectHostel(card);
                    });
                }
            });
            
            // Back button functionality
            document.getElementById('back-button').addEventListener('click', () => {
                showPage('hostel-selection-page');
                window.scrollTo(0, 0);
            });
            
            // Day selector functionality
            dayButtons.forEach(button => {
                button.addEventListener('click', () => {
                    // Get selected day and mark it active
                    const selectedDay = button.getAttribute('data-day');
                    setActiveDay(selectedDay);
                    
                    // Get selected hostel
                    const selectedHostel = document.getElementById('selected-hostel-title').textContent;
                    
                    // Find hostel ID from name
                    let hostelId = '';
                    hostelCards.forEach(card => {
                        if (card.querySelector('.hostel-name').textContent === selectedHostel) {
                            hostelId = card.getAttribute('data-hostel');
                        }
                    });
                    
                    if (hostelId) {
                        // Update menu for selected day
                        populateMealContent(hostelId, selectedDay, 'breakfast');
                        populateMealContent(hostelId, selectedDay, 'lunch');
                        populateMealContent(hostelId, selectedDay, 'snacks');
                        populateMealContent(hostelId, selectedDay, 'dinner');
                        
                        // Update overall rating
                        updateOverallRating(hostelId, selectedDay);
                    }
                });
            });
            
            // Meal tab functionality
            const mealTabs = document.querySelectorAll('.meal-tab');
            const tabIndicator = document.querySelector('.tab-indicator');
            
            mealTabs.forEach((tab, index) => {
                tab.addEventListener('click', () => {
                    // Remove active class from all tabs
                    mealTabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
                    
                    // Add active class to clicked tab
                    tab.classList.add('active');
                    tab.setAttribute('aria-selected', 'true');
                    
                    // Move tab indicator
                    if (window.innerWidth > 768) {
                        tabIndicator.style.left = `${index * 25 + 0.5}%`;
                    }
                    
                    // Hide all meal content
                    const mealContents = document.querySelectorAll('.meal-content');
                    mealContents.forEach(content => content.classList.remove('active'));
                    
                    // Show the selected meal content
                    const mealType = tab.getAttribute('data-meal');
                    document.getElementById(mealType).classList.add('active');
                });
            });
        }
        
        // Initialize the application when the DOM is loaded
        document.addEventListener('DOMContentLoaded', initApp);
