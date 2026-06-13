
export type ChatMessage = {
  id: string;
  role: "user" | "bot";
  text: string;
  timestamp: Date;
};

export type BmiResult = {
  bmi: number;
  category: string;
  description: string;
};

export function calculateBmi(weightKg: number, heightCm: number): BmiResult {
  const heightM = heightCm / 100;
  const bmi = Math.round((weightKg / (heightM * heightM)) * 100) / 100;

  let category: string;
  let description: string;

  if (bmi < 18.5) {
    category = "Underweight";
    description =
      "You may need to increase your calorie intake. Consider eating more whole grains, protein-rich foods, and healthy fats. Consult a nutritionist for a personalized plan.";
  } else if (bmi < 25) {
    category = "Normal weight";
    description =
      "Great! Maintain your healthy weight by eating a balanced diet and staying active.";
  } else if (bmi < 30) {
    category = "Overweight";
    description =
      "Consider reducing processed foods and sugar, increasing physical activity, and focusing on portion control.";
  } else {
    category = "Obese";
    description =
      "Please consult a healthcare professional for a tailored weight management plan. Focus on whole foods, reduce calorie-dense snacks, and aim for daily exercise.";
  }

  return { bmi, category, description };
}

export type BotResponse =
  | { type: "text"; text: string }
  | { type: "bmi_prompt" }
  | { type: "goodbye" };

function match(text: string, keywords: string[]): boolean {
  return keywords.some((kw) => text.includes(kw));
}

export function getResponse(input: string): BotResponse {
  const text = input.toLowerCase().trim();

  if (match(text, ["hi", "hello", "hey", "good morning", "good evening", "namaste", "start"])) {
    return {
      type: "text",
      text: "Hello! I'm NutriGuide, your personal Health & Nutrition Awareness assistant.\n\nI can help you with:\n• BMI calculation\n• Diet and nutrition advice\n• Water intake guidance\n• Healthy lifestyle tips\n• Nutrient information\n• Deficiency awareness\n\nWhat would you like to know today? Type **help** to see all topics.",
    };
  }

  if (match(text, ["bmi", "body mass", "calculate bmi", "check bmi", "my bmi"])) {
    return { type: "bmi_prompt" };
  }

  if (match(text, ["lose weight", "weight loss", "slim", "reduce weight", "fat loss"])) {
    return {
      type: "text",
      text: "**For healthy weight loss:**\n\n• Eat more vegetables, fruits, and whole grains\n• Reduce sugary drinks, junk food, and processed snacks\n• Exercise for at least 30 minutes daily (walking, jogging, yoga)\n• Drink 8–10 glasses of water per day\n• Avoid skipping meals — eat small, frequent meals\n• Include lean protein (eggs, lentils, chicken) to feel full longer\n• Aim for 7–8 hours of sleep — poor sleep slows metabolism\n\n**Tip:** Aim to lose 0.5–1 kg per week for sustainable results.",
    };
  }

  if (match(text, ["gain weight", "weight gain", "bulking", "increase weight", "underweight"])) {
    return {
      type: "text",
      text: "**For healthy weight gain:**\n\n• Eat calorie-dense foods: nuts, bananas, avocado, whole grains, dairy\n• Increase protein intake: eggs, paneer, lentils, chicken, soy\n• Eat 5–6 small meals throughout the day\n• Include healthy fats: olive oil, peanut butter, seeds\n• Do strength training to build muscle mass\n• Drink milk or smoothies between meals\n\n**Tip:** Don't rely on junk food for weight gain — choose nutritious calorie sources.",
    };
  }

  if (match(text, ["balanced diet", "healthy diet", "diet tips", "eat healthy", "what should i eat"])) {
    return {
      type: "text",
      text: "**A balanced diet includes:**\n\n• **Carbohydrates (50–60%):** rice, wheat, oats, potatoes — your main energy source\n• **Proteins (15–20%):** dal, legumes, eggs, milk, meat, tofu\n• **Fats (20–30%):** healthy fats from nuts, seeds, ghee, olive oil\n• **Vitamins & Minerals:** from fruits and vegetables (aim for 5 servings/day)\n• **Fibre:** whole grains, vegetables, fruits — aids digestion\n• **Water:** 8–10 glasses per day\n\nUse the **MyPlate** model: fill half your plate with vegetables/fruits, a quarter with grains, and a quarter with protein.",
    };
  }

  if (match(text, ["what is protein", "protein sources", "high protein", "protein"]) && !match(text, ["vitamin"])) {
    return {
      type: "text",
      text: "**What is Protein?**\n\nProtein is a macronutrient essential for building and repairing tissues, making enzymes and hormones, and supporting immune function.\n\n**Good sources of protein:**\n• Eggs (complete protein)\n• Milk, curd, paneer\n• Lentils (dal), chickpeas, kidney beans\n• Soy products (tofu, soy milk)\n• Nuts and seeds (almonds, pumpkin seeds)\n• Chicken, fish (for non-vegetarians)\n\n**Recommended intake:** ~0.8–1g of protein per kg of body weight per day.",
    };
  }

  if (match(text, ["vitamin d", "vitamin-d"])) {
    return {
      type: "text",
      text: "**Vitamin D**\n\nVitamin D is crucial for bone health, immune function, and mood regulation.\n\n**Sources:**\n• Sunlight — 15–30 minutes of morning sun exposure daily\n• Fatty fish (salmon, tuna, sardines)\n• Fortified milk, orange juice, and cereals\n• Egg yolks\n• Mushrooms (sun-exposed)\n\n**Deficiency symptoms:** fatigue, bone pain, muscle weakness, depression.\n\nIf you suspect deficiency, get a blood test and consult a doctor.",
    };
  }

  if (match(text, ["vitamin", "vitamins", "why vitamins", "what are vitamins"])) {
    return {
      type: "text",
      text: "**Why are Vitamins Important?**\n\nVitamins are essential micronutrients that support hundreds of body functions:\n\n• **Vitamin A** — eye health, immunity (carrots, sweet potato, spinach)\n• **Vitamin B12** — nerve function, red blood cells (milk, eggs, meat)\n• **Vitamin C** — immunity, skin health (citrus fruits, guava, amla)\n• **Vitamin D** — bone health, mood regulation (sunlight, fish, fortified milk)\n• **Vitamin E** — antioxidant, skin (nuts, seeds, vegetable oils)\n• **Vitamin K** — blood clotting (leafy greens, broccoli)\n\n**Tip:** A colourful diet with a variety of fruits and vegetables covers most vitamin needs.",
    };
  }

  if (match(text, ["iron deficiency", "anaemia", "anemia", "iron"])) {
    return {
      type: "text",
      text: "**Iron Deficiency**\n\nIron deficiency is the most common nutritional deficiency worldwide. Iron is needed to make haemoglobin (which carries oxygen in blood).\n\n**Symptoms:**\n• Fatigue and weakness\n• Pale skin\n• Shortness of breath\n• Brittle nails\n• Frequent headaches\n\n**Iron-rich foods:**\n• Spinach, methi, drumstick leaves\n• Lentils, beans, chickpeas\n• Jaggery (gud)\n• Tofu, pumpkin seeds\n• Meat and liver (non-veg)\n\n**Tip:** Eat Vitamin C with iron-rich foods to improve absorption (e.g. dal + lemon).",
    };
  }

  if (match(text, ["calcium", "calcium deficiency", "bones", "bone health"])) {
    return {
      type: "text",
      text: "**Calcium & Bone Health**\n\nCalcium is essential for strong bones, teeth, muscle function, and nerve signals.\n\n**Calcium-rich foods:**\n• Milk, curd, paneer, cheese\n• Ragi (finger millet)\n• Sesame seeds (til)\n• Leafy greens: spinach, drumstick leaves\n• Tofu, soy milk\n• Almonds\n\n**Deficiency symptoms:** weak bones (osteoporosis), muscle cramps, dental problems.\n\n**Tip:** Pair calcium intake with Vitamin D for better absorption.",
    };
  }

  if (match(text, ["water", "hydration", "drink water", "how much water", "daily water"])) {
    return {
      type: "text",
      text: "**Daily Water Intake**\n\nStaying hydrated is vital for every body function!\n\n**Recommendations:**\n• Adults: 8–10 glasses (2–2.5 litres) per day\n• More if you exercise, it's hot, or you're pregnant/breastfeeding\n\n**Signs of dehydration:**\n• Dark yellow urine\n• Headache or dizziness\n• Dry mouth and lips\n• Fatigue\n\n**Tips to drink more:**\n• Carry a water bottle everywhere\n• Drink a glass before every meal\n• Add lemon or cucumber for flavour\n• Set reminders on your phone",
    };
  }

  if (match(text, ["exercise", "workout", "physical activity", "fitness", "suggest exercise"])) {
    return {
      type: "text",
      text: "**Exercise Recommendations**\n\nRegular exercise is essential for physical and mental health!\n\n**Weekly targets:**\n• 150 minutes of moderate aerobic activity (brisk walking, cycling, swimming)\n• OR 75 minutes of vigorous activity (running, aerobics)\n• Strength training at least 2 days/week\n\n**Easy exercises to start:**\n• 30-minute morning walk daily\n• Yoga or stretching (15–20 mins)\n• Cycling or skipping\n• Bodyweight: squats, push-ups, lunges\n\n**Benefits:** weight management, better mood, stronger heart, improved sleep, reduced stress.",
    };
  }

  if (match(text, ["sleep", "how much sleep", "sleeping", "rest"])) {
    return {
      type: "text",
      text: "**Sleep Recommendations**\n\nQuality sleep is just as important as diet and exercise!\n\n**Recommended duration:**\n• Adults (18–64): **7–9 hours** per night\n• Teenagers (14–17): 8–10 hours\n• Children (6–13): 9–11 hours\n\n**Tips for better sleep:**\n• Keep a consistent sleep schedule (same time daily)\n• Avoid screens 30–60 minutes before bed\n• Keep your bedroom dark, cool, and quiet\n• Avoid caffeine after 3 PM\n• Limit heavy meals close to bedtime\n\nPoor sleep can lead to weight gain, weakened immunity, and poor concentration.",
    };
  }

  if (match(text, ["stress", "anxiety", "mental health", "stress management", "tension", "relax"])) {
    return {
      type: "text",
      text: "**Stress Management**\n\nManaging stress is an important part of a healthy lifestyle.\n\n**Effective techniques:**\n• Practice deep breathing or meditation (even 5 minutes helps)\n• Exercise regularly — it releases mood-boosting endorphins\n• Maintain a consistent sleep schedule\n• Eat a balanced diet — avoid excessive caffeine or junk food\n• Talk to friends, family, or a counsellor\n• Limit social media and screen time\n• Spend time outdoors and in nature\n• Practice journaling or gratitude\n\nIf stress feels overwhelming, please reach out to a mental health professional.",
    };
  }

  if (match(text, ["muscle", "muscle gain", "build muscle", "bodybuilding", "strength"])) {
    return {
      type: "text",
      text: "**Building Muscle**\n\n**Diet tips:**\n• Eat adequate protein: 1.5–2g per kg of body weight\n• Include: eggs, chicken, fish, paneer, lentils, soy\n• Don't skip carbs — they fuel workouts (oats, rice, sweet potato)\n• Eat healthy fats: nuts, seeds, olive oil\n• Stay well hydrated\n\n**Exercise tips:**\n• Focus on compound lifts: squats, deadlifts, bench press\n• Progressive overload — gradually increase weights\n• Rest 48 hours before working the same muscle group again\n• Get 7–9 hours of sleep — muscles grow during rest!",
    };
  }

  if (match(text, ["tired", "fatigue", "weak", "low energy", "always tired", "feel tired"])) {
    return {
      type: "text",
      text: "**Dealing with Fatigue**\n\nFatigue can have several nutritional and lifestyle causes.\n\n**Possible nutritional causes:**\n• Iron deficiency (anaemia) — check haemoglobin levels\n• Vitamin D or B12 deficiency\n• Dehydration\n• Low blood sugar from skipping meals\n\n**Lifestyle causes:**\n• Poor sleep quality or quantity\n• Sedentary lifestyle\n• High stress or anxiety\n\n**What to do:**\n• Eat iron-rich foods and stay hydrated\n• Get morning sunlight (Vitamin D)\n• Sleep 7–8 hours regularly\n• Take short walks during the day\n\nIf fatigue persists, please consult a healthcare professional for blood tests.",
    };
  }

  if (match(text, ["junk food", "fast food", "unhealthy food", "avoid junk"])) {
    return {
      type: "text",
      text: "**Why Avoid Junk Food?**\n\nExcessive junk food is a major health risk:\n• High in empty calories, sugar, and unhealthy fats\n• Leads to obesity, diabetes, and heart disease\n• Causes nutrient deficiencies\n• Affects mood and energy levels\n\n**Healthier alternatives:**\n• Chips → roasted makhana, nuts, or popcorn\n• Sugary drinks → coconut water, lemon water, buttermilk\n• Burger → whole wheat sandwich with veggies\n• Sweets → fruits, dates, dark chocolate\n\n**Tip:** Follow the 80/20 rule — eat healthy 80% of the time and allow occasional treats.",
    };
  }

  if (match(text, ["help", "what can you do", "menu", "options", "features", "topics"])) {
    return {
      type: "text",
      text: "**Here's what I can help you with:**\n\n1. **BMI Calculator** — \"calculate bmi\"\n2. **Weight Loss** — \"lose weight\"\n3. **Weight Gain** — \"gain weight\"\n4. **Balanced Diet** — \"balanced diet\"\n5. **Protein Info** — \"what is protein\"\n6. **Vitamins** — \"vitamins\"\n7. **Water Intake** — \"how much water\"\n8. **Exercise** — \"suggest exercises\"\n9. **Sleep** — \"how much sleep\"\n10. **Stress** — \"stress management\"\n11. **Iron Deficiency** — \"iron deficiency\"\n12. **Vitamin D** — \"vitamin d\"\n13. **Calcium** — \"calcium\"\n14. **Fatigue** — \"I feel tired\"\n15. **Muscle Gain** — \"build muscle\"\n\nJust type your question naturally!",
    };
  }

  if (match(text, ["bye", "goodbye", "exit", "quit", "see you", "thank you", "thanks", "cya"])) {
    return { type: "goodbye" };
  }

  return {
    type: "text",
    text: "I'm not sure I understood that. Could you rephrase?\n\nYou can type **help** to see everything I can assist you with.\n\n**Examples:** \"calculate bmi\", \"lose weight\", \"vitamins\", \"how much water\", \"I feel tired\"",
  };
}

export const QUICK_PROMPTS = [
  { label: "Calculate BMI", value: "calculate bmi" },
  { label: "Lose Weight", value: "how can I lose weight" },
  { label: "Protein Sources", value: "what is protein" },
  { label: "Daily Water", value: "how much water should I drink" },
  { label: "Exercise Tips", value: "suggest exercises" },
  { label: "Sleep Advice", value: "how much sleep do I need" },
  { label: "Vitamins", value: "why are vitamins important" },
  { label: "Iron Deficiency", value: "what is iron deficiency" },
];
