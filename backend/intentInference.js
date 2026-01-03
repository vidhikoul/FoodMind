export function inferIntent(input) {
    const text = input.toLowerCase();
  
    if (text.includes("gym") || text.includes("protein"))
      return "fitness-focused";
  
    if (text.includes("kid") || text.includes("child"))
      return "child-safe";
  
    if (text.includes("diet") || text.includes("weight"))
      return "weight-management";
  
    return "general-health";
  }
  