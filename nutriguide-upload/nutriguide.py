
def calculate_bmi(weight_kg, height_cm):
    height_m = height_cm / 100
    bmi = weight_kg / (height_m ** 2)
    return round(bmi, 2)

def get_bmi_category(bmi):
    if bmi < 18.5:
        return "Underweight"
    elif bmi < 25:
        return "Normal weight"
    elif bmi < 30:
        return "Overweight"
    else:
        return "Obese"

def handle_bmi():
    print("\nBot: Let's calculate your BMI!")
    try:
        weight = float(input("     Enter your weight in kg: "))
        height = float(input("     Enter your height in cm: "))
        bmi = calculate_bmi(weight, height)
        category = get_bmi_category(bmi)
        print(f"\nBot: Your BMI is {bmi} — {category}.")
        if category == "Underweight":
            print("     You may need to increase your calorie intake. Consider eating more whole grains,\n"
                  "     protein-rich foods, and healthy fats. Consult a nutritionist for a personalized plan.")
        elif category == "Normal weight":
            print("     Great! Maintain your healthy weight by eating a balanced diet and staying active.")
        elif category == "Overweight":
            print("     Consider reducing processed foods and sugar, increasing physical activity,\n"
                  "     and focusing on portion control.")
        else:
            print("     Please consult a healthcare professional for a tailored weight management plan.\n"
                  "     Focus on whole foods, reduce calorie-dense snacks, and aim for daily exercise.")
    except ValueError:
        print("Bot: Please enter valid numbers for weight and height.")

def respond(user_input):
    text = user_input.lower().strip()

    if any(word in text for word in ["hi", "hello", "hey", "good morning", "good evening", "namaste"]):
        return ("Hello! I'm NutriGuide, your personal Health & Nutrition Awareness Chatbot.\n"
                "I can help you with:\n"
                "  - BMI calculation\n"
                "  - Diet and nutrition advice\n"
                "  - Water intake guidance\n"
                "  - Healthy lifestyle tips\n"
                "  - Nutrient information\n"
                "  - Deficiency awareness\n\n"
                "What would you like to know today?")

    if any(word in text for word in ["bmi", "body mass", "calculate bmi", "check bmi"]):
        handle_bmi()
        return None

    if any(word in text for word in ["lose weight", "weight loss", "slim", "reduce weight", "fat loss"]):
        return ("For healthy weight loss:\n"
                "  • Eat more vegetables, fruits, and whole grains\n"
                "  • Reduce sugary drinks, junk food, and processed snacks\n"
                "  • Exercise for at least 30 minutes daily (walking, jogging, yoga)\n"
                "  • Drink 8–10 glasses of water per day\n"
                "  • Avoid skipping meals — eat small, frequent meals\n"
                "  • Include lean protein (eggs, lentils, chicken) to feel full longer\n"
                "  • Aim for 7–8 hours of sleep — poor sleep slows metabolism\n\n"
                "Tip: Aim to lose 0.5–1 kg per week for sustainable results.")

    if any(word in text for word in ["gain weight", "weight gain", "bulking", "increase weight", "underweight"]):
        return ("For healthy weight gain:\n"
                "  • Eat calorie-dense foods: nuts, bananas, avocado, whole grains, dairy\n"
                "  • Increase protein intake: eggs, paneer, lentils, chicken, soy\n"
                "  • Eat 5–6 small meals throughout the day\n"
                "  • Include healthy fats: olive oil, peanut butter, seeds\n"
                "  • Do strength training to build muscle mass\n"
                "  • Drink milk or smoothies between meals\n\n"
                "Tip: Don't rely on junk food for weight gain — choose nutritious calorie sources.")

    if any(word in text for word in ["balanced diet", "healthy diet", "diet tips", "eat healthy", "what should i eat"]):
        return ("A balanced diet includes:\n"
                "  • Carbohydrates (50–60%): rice, wheat, oats, potatoes — your main energy source\n"
                "  • Proteins (15–20%): dal, legumes, eggs, milk, meat, tofu\n"
                "  • Fats (20–30%): healthy fats from nuts, seeds, ghee, olive oil\n"
                "  • Vitamins & Minerals: from fruits and vegetables (aim for 5 servings/day)\n"
                "  • Fibre: whole grains, vegetables, fruits — aids digestion\n"
                "  • Water: 8–10 glasses per day\n\n"
                "Use the 'MyPlate' model: fill half your plate with vegetables/fruits,\n"
                "a quarter with grains, and a quarter with protein.")

    if any(word in text for word in ["protein", "proteins", "what is protein", "protein sources", "high protein"]):
        return ("Protein is a macronutrient essential for building and repairing tissues,\n"
                "making enzymes and hormones, and supporting immune function.\n\n"
                "Good sources of protein:\n"
                "  • Eggs (complete protein)\n"
                "  • Milk, curd, paneer\n"
                "  • Lentils (dal), chickpeas, kidney beans\n"
                "  • Soy products (tofu, soy milk)\n"
                "  • Nuts and seeds (almonds, pumpkin seeds)\n"
                "  • Chicken, fish (for non-vegetarians)\n\n"
                "Recommended intake: ~0.8–1g of protein per kg of body weight per day.")

    if any(word in text for word in ["vitamin", "vitamins", "why vitamins", "vitamin importance", "what are vitamins"]):
        return ("Vitamins are essential micronutrients that support hundreds of body functions:\n\n"
                "  • Vitamin A — eye health, immunity (carrots, sweet potato, spinach)\n"
                "  • Vitamin B12 — nerve function, red blood cells (milk, eggs, meat)\n"
                "  • Vitamin C — immunity, skin health (citrus fruits, guava, amla)\n"
                "  • Vitamin D — bone health, mood regulation (sunlight, fish, fortified milk)\n"
                "  • Vitamin E — antioxidant, skin (nuts, seeds, vegetable oils)\n"
                "  • Vitamin K — blood clotting (leafy greens, broccoli)\n\n"
                "Tip: A colourful diet with a variety of fruits and vegetables covers most vitamin needs.")

    if any(word in text for word in ["vitamin d", "vitamin-d"]):
        return ("Vitamin D is crucial for bone health, immune function, and mood regulation.\n\n"
                "Sources of Vitamin D:\n"
                "  • Sunlight — 15–30 minutes of morning sun exposure daily\n"
                "  • Fatty fish (salmon, tuna, sardines)\n"
                "  • Fortified milk, orange juice, and cereals\n"
                "  • Egg yolks\n"
                "  • Mushrooms (sun-exposed)\n\n"
                "Deficiency symptoms: fatigue, bone pain, muscle weakness, depression.\n"
                "If you suspect deficiency, get a blood test and consult a doctor.")

    if any(word in text for word in ["iron", "iron deficiency", "anaemia", "anemia"]):
        return ("Iron deficiency is the most common nutritional deficiency worldwide.\n\n"
                "Iron is needed to make haemoglobin (carries oxygen in blood).\n\n"
                "Symptoms of iron deficiency:\n"
                "  • Fatigue and weakness\n"
                "  • Pale skin\n"
                "  • Shortness of breath\n"
                "  • Brittle nails\n"
                "  • Frequent headaches\n\n"
                "Iron-rich foods:\n"
                "  • Spinach, methi, drumstick leaves\n"
                "  • Lentils, beans, chickpeas\n"
                "  • Jaggery (gud)\n"
                "  • Tofu, pumpkin seeds\n"
                "  • Meat and liver (non-veg)\n\n"
                "Tip: Eat Vitamin C with iron-rich foods to improve absorption (e.g. dal + lemon).")

    if any(word in text for word in ["calcium", "calcium deficiency", "bones", "bone health"]):
        return ("Calcium is essential for strong bones, teeth, muscle function, and nerve signals.\n\n"
                "Calcium-rich foods:\n"
                "  • Milk, curd, paneer, cheese\n"
                "  • Ragi (finger millet)\n"
                "  • Sesame seeds (til)\n"
                "  • Leafy greens: spinach, drumstick leaves\n"
                "  • Tofu, soy milk\n"
                "  • Almonds\n\n"
                "Deficiency symptoms: weak bones (osteoporosis), muscle cramps, dental problems.\n\n"
                "Tip: Pair calcium intake with Vitamin D for better absorption.")

    if any(word in text for word in ["water", "hydration", "drink water", "how much water", "daily water"]):
        return ("Staying hydrated is vital for every body function!\n\n"
                "General daily water intake recommendations:\n"
                "  • Adults: 8–10 glasses (2–2.5 litres) per day\n"
                "  • More if you exercise, it's hot, or you're pregnant/breastfeeding\n\n"
                "Signs of dehydration:\n"
                "  • Dark yellow urine\n"
                "  • Headache or dizziness\n"
                "  • Dry mouth and lips\n"
                "  • Fatigue\n\n"
                "Tips to drink more water:\n"
                "  • Carry a water bottle everywhere\n"
                "  • Drink a glass before every meal\n"
                "  • Add lemon or cucumber for flavour\n"
                "  • Set reminders on your phone")

    if any(word in text for word in ["exercise", "workout", "physical activity", "fitness", "gym", "suggest exercise"]):
        return ("Regular exercise is essential for physical and mental health!\n\n"
                "Recommended weekly exercise:\n"
                "  • 150 minutes of moderate aerobic activity (brisk walking, cycling, swimming)\n"
                "  OR 75 minutes of vigorous activity (running, aerobics)\n"
                "  • Strength training at least 2 days/week\n\n"
                "Easy exercises to start with:\n"
                "  • 30-minute morning walk daily\n"
                "  • Yoga or stretching (15–20 mins)\n"
                "  • Cycling or skipping\n"
                "  • Bodyweight exercises: squats, push-ups, lunges\n\n"
                "Benefits: weight management, better mood, stronger heart, improved sleep, reduced stress.")

    if any(word in text for word in ["sleep", "how much sleep", "rest", "sleeping"]):
        return ("Quality sleep is just as important as diet and exercise!\n\n"
                "Recommended sleep duration:\n"
                "  • Adults (18–64): 7–9 hours per night\n"
                "  • Teenagers (14–17): 8–10 hours\n"
                "  • Children (6–13): 9–11 hours\n\n"
                "Tips for better sleep:\n"
                "  • Keep a consistent sleep schedule (same time daily)\n"
                "  • Avoid screens 30–60 minutes before bed\n"
                "  • Keep your bedroom dark, cool, and quiet\n"
                "  • Avoid caffeine after 3 PM\n"
                "  • Limit heavy meals close to bedtime\n\n"
                "Poor sleep can lead to weight gain, weakened immunity, and poor concentration.")

    if any(word in text for word in ["stress", "anxiety", "mental health", "stress management", "tension", "relax"]):
        return ("Managing stress is an important part of a healthy lifestyle.\n\n"
                "Effective stress management techniques:\n"
                "  • Practice deep breathing or meditation (even 5 minutes helps)\n"
                "  • Exercise regularly — it releases mood-boosting endorphins\n"
                "  • Maintain a consistent sleep schedule\n"
                "  • Eat a balanced diet — avoid excessive caffeine or junk food\n"
                "  • Talk to friends, family, or a counsellor\n"
                "  • Limit social media and screen time\n"
                "  • Spend time outdoors and in nature\n"
                "  • Practice journaling or gratitude\n\n"
                "If stress feels overwhelming, please reach out to a mental health professional.")

    if any(word in text for word in ["muscle", "muscle gain", "build muscle", "bodybuilding", "strength"]):
        return ("For building muscle effectively:\n\n"
                "Diet tips:\n"
                "  • Eat adequate protein: 1.5–2g per kg of body weight\n"
                "  • Include: eggs, chicken, fish, paneer, lentils, soy, whey protein\n"
                "  • Don't skip carbs — they fuel workouts (oats, rice, sweet potato)\n"
                "  • Eat healthy fats: nuts, seeds, olive oil\n"
                "  • Stay well hydrated\n\n"
                "Exercise tips:\n"
                "  • Focus on compound lifts: squats, deadlifts, bench press\n"
                "  • Progressive overload — gradually increase weights\n"
                "  • Rest 48 hours before working same muscle group again\n"
                "  • Get 7–9 hours of sleep — muscles grow during rest!")

    if any(word in text for word in ["tired", "fatigue", "weak", "low energy", "always tired", "feel tired"]):
        return ("Fatigue can have several nutritional and lifestyle causes:\n\n"
                "Possible nutritional causes:\n"
                "  • Iron deficiency (anaemia) — check haemoglobin levels\n"
                "  • Vitamin D or B12 deficiency\n"
                "  • Dehydration\n"
                "  • Low blood sugar from skipping meals\n\n"
                "Lifestyle causes:\n"
                "  • Poor sleep quality or quantity\n"
                "  • Sedentary lifestyle (too little movement)\n"
                "  • High stress or anxiety\n\n"
                "What to do:\n"
                "  • Eat iron-rich foods and stay hydrated\n"
                "  • Get morning sunlight (Vitamin D)\n"
                "  • Sleep 7–8 hours regularly\n"
                "  • Take short walks during the day\n\n"
                "If fatigue persists, please consult a healthcare professional for blood tests.")

    if any(word in text for word in ["junk food", "fast food", "unhealthy food", "avoid junk", "junk"]):
        return ("Excessive junk food consumption is a major health risk.\n\n"
                "Why to avoid junk food:\n"
                "  • High in empty calories, sugar, and unhealthy fats\n"
                "  • Leads to obesity, diabetes, and heart disease\n"
                "  • Causes nutrient deficiencies\n"
                "  • Affects mood and energy levels\n\n"
                "Healthier alternatives:\n"
                "  • Chips → roasted makhana, nuts, or popcorn\n"
                "  • Sugary drinks → coconut water, lemon water, buttermilk\n"
                "  • Burger → whole wheat sandwich with veggies\n"
                "  • Sweets → fruits, dates, dark chocolate\n\n"
                "Tip: Follow the 80/20 rule — eat healthy 80% of the time and allow occasional treats.")

    if any(word in text for word in ["help", "what can you do", "menu", "options", "features"]):
        return ("Here's what I can help you with:\n\n"
                "  1. BMI Calculator — type 'calculate bmi'\n"
                "  2. Weight Loss Tips — type 'lose weight'\n"
                "  3. Weight Gain Tips — type 'gain weight'\n"
                "  4. Balanced Diet Info — type 'balanced diet'\n"
                "  5. Protein Info — type 'what is protein'\n"
                "  6. Vitamin Info — type 'vitamins'\n"
                "  7. Water Intake — type 'how much water'\n"
                "  8. Exercise Tips — type 'suggest exercises'\n"
                "  9. Sleep Advice — type 'how much sleep'\n"
                " 10. Stress Management — type 'stress management'\n"
                " 11. Iron Deficiency — type 'iron deficiency'\n"
                " 12. Vitamin D Info — type 'vitamin d'\n"
                " 13. Calcium Info — type 'calcium'\n"
                " 14. Fatigue Help — type 'I feel tired'\n"
                " 15. Muscle Gain — type 'build muscle'\n\n"
                "Type 'bye' anytime to exit.")

    if any(word in text for word in ["bye", "goodbye", "exit", "quit", "see you", "thank you", "thanks"]):
        return "GOODBYE"

    return ("I'm not sure I understood that. Could you rephrase?\n"
            "You can type 'help' to see everything I can assist you with.\n"
            "Example: 'calculate bmi', 'lose weight', 'vitamins', 'how much water'")


def main():
    print("=" * 60)
    print("   Welcome to NutriGuide - Health & Nutrition Chatbot")
    print("=" * 60)
    print("Type 'help' to see what I can do, or just start chatting!")
    print("Type 'bye' to exit.\n")

    while True:
        try:
            user_input = input("You: ").strip()
        except (KeyboardInterrupt, EOFError):
            print("\nBot: Stay healthy! Goodbye!")
            break

        if not user_input:
            continue

        response = respond(user_input)

        if response == "GOODBYE":
            print("Bot: Thank you for chatting with NutriGuide!")
            print("     Remember: A healthy body starts with a healthy diet and lifestyle.")
            print("     Stay fit, stay informed. Goodbye! 😊")
            break
        elif response is not None:
            print(f"\nBot: {response}\n")


if __name__ == "__main__":
    main()
