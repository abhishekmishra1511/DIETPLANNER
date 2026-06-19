import { useState } from "react";
import Groq from "groq-sdk";
import "./App.css";

function App() {
  // Preserve original state management - DO NOT CHANGE
  const [dietPlan, setDietPlan] = useState("");
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // Preserve original diet generation function - DO NOT CHANGE
  const generateDietPlan = async () => {
    setLoading(true);

    try {
      // Debug: Check if API key is loaded
      const apiKey = import.meta.env.VITE_GROQ_API_KEY;
      console.log('API Key loaded:', apiKey ? 'Yes ✓' : 'No ✗');
      console.log('API Key length:', apiKey?.length || 0);
      
      if (!apiKey) {
        throw new Error('VITE_GROQ_API_KEY is not set. Please check your .env file and restart the dev server.');
      }

      const groq = new Groq({
        apiKey: apiKey,
        dangerouslyAllowBrowser: true,
      });

      const chatCompletion = await groq.chat.completions.create({
        messages: [
          {
            role: "user",
            content: `
Generate a healthy vegetarian diet plan.

Details:
- Age: 20
- Weight: 69 kg
- Goal: Muscle Gain
- Country: India
- Activity Level: Gym 5 days per week

Provide:
1. Daily calorie target
2. Macronutrients
3. Breakfast
4. Lunch
5. Evening Snack
6. Pre-Workout Meal
7. Post-Workout Meal
8. Dinner
9. Hydration Tips
            `,
          },
        ],
        model: "llama-3.3-70b-versatile",
      });

      setDietPlan(
        chatCompletion.choices[0]?.message?.content ||
          "No response received."
      );
    } catch (error) {
      console.error('Diet generation error:', error);
      const errorMessage = error.message || 'Unknown error occurred';
      setDietPlan(`Error generating diet plan: ${errorMessage}\n\nPlease check:\n1. Your .env file has VITE_GROQ_API_KEY set\n2. You restarted the dev server after adding the .env file\n3. Your API key is valid`);
    }

    setLoading(false);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="scroll-smooth bg-background text-on-surface font-body-md overflow-x-hidden mesh-bg min-h-screen">
        {/* TopNavBar */}
        <header className="bg-surface/60 backdrop-blur-md dark:bg-inverse-surface/60 font-label-md text-label-md top-0 sticky border-b border-white/20 dark:border-outline-variant shadow-sm z-50">
          <div className="flex justify-between items-center w-full px-lg max-w-container-max mx-auto h-16">
            <div className="font-headline-md text-headline-md font-bold text-primary dark:text-primary-fixed-dim">
              NutriVital
            </div>
            <nav className="hidden md:flex gap-xl">
              <a
                className="text-primary dark:text-primary-fixed-dim border-b-2 border-primary dark:border-primary-fixed-dim pb-1 transition-all duration-300 hover:scale-105"
                href="#"
              >
                Planner
              </a>
              <a
                className="text-on-surface-variant dark:text-outline-variant hover:text-primary transition-all duration-300 hover:scale-105"
                href="#"
              >
                Dashboard
              </a>
              <a
                className="text-on-surface-variant dark:text-outline-variant hover:text-primary transition-all duration-300 hover:scale-105"
                href="#"
              >
                Tips
              </a>
              <a
                className="text-on-surface-variant dark:text-outline-variant hover:text-primary transition-all duration-300 hover:scale-105"
                href="#"
              >
                Community
              </a>
            </nav>
            <div className="flex items-center gap-md">
              <button
                onClick={toggleDarkMode}
                className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-all duration-300"
              >
                {darkMode ? "light_mode" : "dark_mode"}
              </button>
              <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-primary-fixed">
                <img
                  className="w-full h-full object-cover"
                  alt="User profile"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBxepo7dsb-DUELZIORsnvgkpKgrZMSpQZWVEwTJPq5SsXEaeeDslaoTsH-SFLWFJFD3PgdORVduyZOh7hsqt0nRExTsbZo-vdF7WisUGizl_blIEnVuPOu6b4OA9FtdWLmKS8TsN77KQdQtHhPCZZt4JMjAlEAhkUv7xpG5Atxl3Qiq5rrj_FOzRhHwdDYIRaYlByY7zYqkEuZCZ9QtZjiN-T4vxp5m2FXVX6Wb8xd-zC38fSQe7ljxall0cMcVeiqM7uZZrIOD6Y"
                />
              </div>
            </div>
          </div>
        </header>

        <main>
          {/* Hero Section */}
          <section className="relative min-h-[921px] flex items-center justify-center px-lg py-xxl overflow-hidden">
            <div className="relative z-10 max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-2 gap-xl items-center">
              <div className="space-y-lg">
                <div className="inline-flex items-center gap-sm bg-primary-container/20 text-on-primary-container px-md py-xs rounded-full border border-primary-container/30">
                  <span
                    className="material-symbols-outlined text-[18px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    verified
                  </span>
                  <span className="font-label-md">Doctor-Verified precision</span>
                </div>
                <h1 className="font-display-lg text-display-lg text-on-surface max-w-xl">
                  Your Personal <span className="text-primary">AI Diet</span> Planner
                </h1>
                <p className="text-body-lg font-body-lg text-on-surface-variant max-w-md">
                  Experience precision nutrition powered by advanced AI. NutriVital adapts to your body's needs, lifestyle, and goals in real-time.
                </p>
                <div className="flex flex-wrap gap-md">
                  <button
                    onClick={generateDietPlan}
                    disabled={loading}
                    className="bg-primary text-on-primary px-xl py-md rounded-xl font-label-md hover:scale-105 transition-all shadow-lg active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? "Generating..." : "Start Your Plan"}
                  </button>
                  <button className="glass-card text-primary border border-primary/20 px-xl py-md rounded-xl font-label-md hover:bg-primary/5 transition-all active:scale-95">
                    View Demo
                  </button>
                </div>
              </div>

              <div className="glass-card rounded-[2rem] p-lg shadow-xl relative overflow-hidden group">
                <div className="absolute -top-12 -right-12 w-48 h-48 bg-primary/10 rounded-full blur-3xl"></div>
                <div className="relative space-y-md">
                  <div className="flex justify-between items-center mb-md">
                    <h3 className="font-headline-md text-headline-md">Daily Nutrition Snapshot</h3>
                    <span className="text-primary font-bold">1,420 kcal</span>
                  </div>

                  {/* Progress Bars */}
                  <div className="space-y-sm">
                    <div className="flex justify-between text-label-sm font-label-sm">
                      <span>Protein</span>
                      <span>120g / 150g</span>
                    </div>
                    <div className="h-2 w-full bg-secondary-container/30 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-secondary to-primary w-[80%] rounded-full"></div>
                    </div>
                  </div>

                  <div className="space-y-sm">
                    <div className="flex justify-between text-label-sm font-label-sm">
                      <span>Carbs</span>
                      <span>180g / 220g</span>
                    </div>
                    <div className="h-2 w-full bg-secondary-container/30 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-secondary to-primary w-[65%] rounded-full"></div>
                    </div>
                  </div>

                  <div className="pt-lg flex gap-sm overflow-x-auto pb-base">
                    <div className="bg-primary-container text-on-primary-container px-md py-xs rounded-full text-label-sm whitespace-nowrap">
                      Low Sugar
                    </div>
                    <div className="bg-secondary-container text-on-secondary-container px-md py-xs rounded-full text-label-sm whitespace-nowrap">
                      High Fiber
                    </div>
                    <div className="bg-surface-container-highest px-md py-xs rounded-full text-label-sm whitespace-nowrap">
                      Keto Friendly
                    </div>
                  </div>

                  <div className="rounded-xl overflow-hidden mt-md h-48 relative border border-white/40">
                    <img
                      className="w-full h-full object-cover"
                      alt="Fresh organic vegetables"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuAbVZnNuj_58as7J63iLPLLytjs4mt1opt9N0OkGwij6xcfMOCgUlorp28FNTp3q6WEPtRsDcgh29nfzfiR_tYGznBPQcI-X5cleLCR_4aAmi3KJ698xWQu8dOkcm3ZzE286AXGLZG4gAvr1m-I7ZLmNveKm9XukT-hcjg9ubJ1TrVXT-c1Mh0Dij7_WFmBLP0KfObINmCy6K5vR8302dacvU9lccImptpCCJfFo7CgcnomIVEm6pxxap5s-dnPvpCTnZTD78a6Az8"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Diet Plan Display Section - Shows generated plan */}
          {dietPlan && (
            <section className="py-xxl px-lg max-w-container-max mx-auto">
              <div className="glass-card rounded-2xl p-lg shadow-xl">
                <h2 className="font-headline-lg text-headline-lg mb-lg text-primary">
                  Your Personalized Diet Plan
                </h2>
                <pre className="whitespace-pre-wrap text-left text-on-surface leading-relaxed font-body-md">
                  {dietPlan}
                </pre>
              </div>
            </section>
          )}

          {/* Features Section */}
          <section className="py-xxl px-lg max-w-container-max mx-auto">
            <div className="text-center mb-xxl">
              <h2 className="font-headline-lg text-headline-lg mb-md">
                Science-Backed Wellness Tools
              </h2>
              <p className="text-on-surface-variant max-w-2xl mx-auto">
                Everything you need to manage your nutrition with surgical precision and clinical expertise.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md">
              {/* Feature 1 */}
              <div className="glass-card p-lg rounded-2xl border border-white/20 hover:scale-[1.02] transition-transform duration-300 group">
                <div className="w-12 h-12 rounded-xl bg-primary-container/20 text-primary flex items-center justify-center mb-md group-hover:bg-primary group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined">psychology</span>
                </div>
                <h3 className="font-headline-md text-headline-md mb-sm">AI Planner</h3>
                <p className="text-on-surface-variant">
                  Intelligent meal planning that adjusts based on your biometric data and activity levels.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="glass-card p-lg rounded-2xl border border-white/20 hover:scale-[1.02] transition-transform duration-300 group">
                <div className="w-12 h-12 rounded-xl bg-primary-container/20 text-primary flex items-center justify-center mb-md group-hover:bg-primary group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined">monitor_weight</span>
                </div>
                <h3 className="font-headline-md text-headline-md mb-sm">BMI Tracker</h3>
                <p className="text-on-surface-variant">
                  Visualize your body mass index trends with medical-grade charts and insights.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="glass-card p-lg rounded-2xl border border-white/20 hover:scale-[1.02] transition-transform duration-300 group">
                <div className="w-12 h-12 rounded-xl bg-primary-container/20 text-primary flex items-center justify-center mb-md group-hover:bg-primary group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined">calculate</span>
                </div>
                <h3 className="font-headline-md text-headline-md mb-sm">Calorie Calc</h3>
                <p className="text-on-surface-variant">
                  Precise intake calculations using an extensive verified database of global foods.
                </p>
              </div>

              {/* Feature 4 */}
              <div className="glass-card p-lg rounded-2xl border border-white/20 hover:scale-[1.02] transition-transform duration-300 group">
                <div className="w-12 h-12 rounded-xl bg-primary-container/20 text-primary flex items-center justify-center mb-md group-hover:bg-primary group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined">nutrition</span>
                </div>
                <h3 className="font-headline-md text-headline-md mb-sm">Macro Mastery</h3>
                <p className="text-on-surface-variant">
                  Breakdown your nutrition into vitamins, minerals, and essential macro-nutrients.
                </p>
              </div>

              {/* Feature 5 */}
              <div className="glass-card p-lg rounded-2xl border border-white/20 hover:scale-[1.02] transition-transform duration-300 group">
                <div className="w-12 h-12 rounded-xl bg-primary-container/20 text-primary flex items-center justify-center mb-md group-hover:bg-primary group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined">water_drop</span>
                </div>
                <h3 className="font-headline-md text-headline-md mb-sm">Hydration Log</h3>
                <p className="text-on-surface-variant">
                  Intelligent water tracking with reminders optimized for your daily energy expenditure.
                </p>
              </div>

              {/* Feature 6 */}
              <div className="glass-card p-lg rounded-2xl border border-white/20 hover:scale-[1.02] transition-transform duration-300 group">
                <div className="w-12 h-12 rounded-xl bg-primary-container/20 text-primary flex items-center justify-center mb-md group-hover:bg-primary group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined">lightbulb</span>
                </div>
                <h3 className="font-headline-md text-headline-md mb-sm">Expert Tips</h3>
                <p className="text-on-surface-variant">
                  Daily nuggets of nutritional wisdom from board-certified healthcare professionals.
                </p>
              </div>
            </div>
          </section>

          {/* Testimonials */}
          <section className="bg-surface-container py-xxl">
            <div className="max-w-container-max mx-auto px-lg">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-xxl items-center">
                <div>
                  <h2 className="font-headline-lg text-headline-lg mb-lg">
                    Trusted by Medical Professionals
                  </h2>
                  <div className="space-y-lg">
                    <div className="glass-card p-lg rounded-2xl relative">
                      <span className="material-symbols-outlined text-primary-fixed-dim text-6xl absolute -top-4 -left-4 opacity-20">
                        format_quote
                      </span>
                      <p className="italic text-body-lg mb-md relative z-10">
                        "NutriVital provides the most accurate algorithmic nutrition advice I've seen in a consumer app. Its ability to pivot based on biometric shifts is revolutionary for patient compliance."
                      </p>
                      <div className="flex items-center gap-md">
                        <div className="w-12 h-12 rounded-full overflow-hidden">
                          <img
                            className="w-full h-full object-cover"
                            alt="Dr. Elena Rodriguez"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDw5NyDUhgf4BCJFGAtheEDNdCeuKr5asKEpm5AMYTUai-TN5FQ1I7jUaSOa0NMCxq2195LZ7iO8R27ZoO4N4wLmAj4fJBVzUMXiCSYlnXNZkqmC5MonUdQzmZHUhyfOdS3Of8TiO_ELEYv1GO53PROYFem0L_YhFuGQLpdtU3vve-RBddSbzCJzQRNv4xrjP7kAwklL-k29GTPOr7mC4Sq-3urSm4FJYL87g031zGsvWlpk_k-R8p8LCJBZpIBNWLRpM3Fp9LYoHo"
                          />
                        </div>
                        <div>
                          <h4 className="font-bold">Dr. Elena Rodriguez</h4>
                          <p className="text-label-sm text-on-surface-variant">
                            Chief Dietitian, St. Marks Wellness
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="relative">
                  <div className="rounded-3xl overflow-hidden shadow-2xl h-[500px]">
                    <img
                      className="w-full h-full object-cover"
                      alt="Kitchen workspace"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuAR92f0XoZWUETt17gH4BTsQA2r_QtkxpIfaqaRhe1TIRBFFfIsCxVWYIRE3EAvjitjUuXLCcn6OT03Z1U8gei56R_49obQQh4XgNMAR69iYL8GbHUiAlZoN3lrUC-urFVZr6sR8mUCUR_5zLTtBAtaGBhJEGARd9h5SskVUWj0XIlgfviavWR85Q5GwWi7CVPJiVwEXQBFQ-0YMXguk5Bb0oqmBE-HPi74ldS4SgY2jk0rN4INgaWgkYb82mXSEdJvHBgJilnQtEM"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="py-xxl px-lg max-w-3xl mx-auto">
            <h2 className="font-headline-lg text-headline-lg text-center mb-xxl">
              Frequently Asked Questions
            </h2>
            <div className="space-y-md">
              <details className="group border border-outline-variant rounded-xl p-md open:bg-surface-container-low transition-all">
                <summary className="flex justify-between items-center cursor-pointer list-none font-bold text-body-lg">
                  Is the AI planner based on medical research?
                  <span className="material-symbols-outlined group-open:rotate-180 transition-transform">
                    expand_more
                  </span>
                </summary>
                <p className="mt-md text-on-surface-variant">
                  Yes, our algorithms are built upon peer-reviewed clinical studies and the latest guidelines from global nutritional health organizations.
                </p>
              </details>

              <details className="group border border-outline-variant rounded-xl p-md open:bg-surface-container-low transition-all">
                <summary className="flex justify-between items-center cursor-pointer list-none font-bold text-body-lg">
                  Can I sync NutriVital with my wearable devices?
                  <span className="material-symbols-outlined group-open:rotate-180 transition-transform">
                    expand_more
                  </span>
                </summary>
                <p className="mt-md text-on-surface-variant">
                  Absolutely. NutriVital seamlessly integrates with Apple Health, Google Fit, and most major fitness trackers to pull real-time activity and sleep data.
                </p>
              </details>

              <details className="group border border-outline-variant rounded-xl p-md open:bg-surface-container-low transition-all">
                <summary className="flex justify-between items-center cursor-pointer list-none font-bold text-body-lg">
                  How often are the meal plans updated?
                  <span className="material-symbols-outlined group-open:rotate-180 transition-transform">
                    expand_more
                  </span>
                </summary>
                <p className="mt-md text-on-surface-variant">
                  Our AI re-calculates your optimal daily needs every morning and adjusts dynamically if you log an intense workout or skip a meal.
                </p>
              </details>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="bg-surface-container-lowest dark:bg-inverse-surface w-full py-xl border-t border-surface-container dark:border-surface-container-high">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-xl px-lg max-w-container-max mx-auto">
            <div className="col-span-1 md:col-span-1">
              <div className="font-headline-md text-headline-md text-primary dark:text-primary-fixed-dim font-bold mb-md">
                NutriVital
              </div>
              <p className="text-on-surface-variant font-body-md">
                Precision Nutrition for a Better Life.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-primary mb-md">Product</h4>
              <ul className="space-y-sm text-on-surface-variant">
                <li>
                  <a className="hover:text-primary transition-colors" href="#">
                    Planner
                  </a>
                </li>
                <li>
                  <a className="hover:text-primary transition-colors" href="#">
                    Dashboard
                  </a>
                </li>
                <li>
                  <a className="hover:text-primary transition-colors" href="#">
                    Premium
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-primary mb-md">Company</h4>
              <ul className="space-y-sm text-on-surface-variant">
                <li>
                  <a className="hover:text-primary transition-colors" href="#">
                    About Us
                  </a>
                </li>
                <li>
                  <a className="hover:text-primary transition-colors" href="#">
                    Careers
                  </a>
                </li>
                <li>
                  <a className="hover:text-primary transition-colors" href="#">
                    Support
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-primary mb-md">Legal</h4>
              <ul className="space-y-sm text-on-surface-variant">
                <li>
                  <a className="hover:text-primary transition-colors" href="#">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a className="hover:text-primary transition-colors" href="#">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="max-w-container-max mx-auto px-lg mt-xl pt-lg border-t border-surface-container-high text-center text-on-surface-variant text-label-sm">
            © 2024 NutriVital Health. Precision Nutrition for a Better Life.
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;