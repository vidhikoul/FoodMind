export function reasonIngredients(ingredients, intent) {
    let insights = [];
  
    ingredients.forEach((item) => {
      if (item.risk && intent === "fitness-focused") {
        insights.push(
          `⚠️ ${item.name} may interfere with recovery or digestion.`
        );
      }
  
      if (item.uncertainty) {
        insights.push(
          `⚠️ Scientific consensus on ${item.name} is still evolving.`
        );
      }
    });
  
    return {
      summary:
        "This product prioritizes shelf-life and taste over nutritional quality.",
      keyInsights: insights,
      recommendation:
        intent === "fitness-focused"
          ? "Not ideal post-workout. Consider cleaner protein sources."
          : "Occasional consumption is acceptable.",
      confidence: "Medium"
    };
  }
  