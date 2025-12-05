export function shouldShowQuestion(rules, answers) {
  if (!rules) return true;

  const check = (condition) => {
    const val = answers[condition.questionKey];
    if (condition.operator === "equals") return val === condition.value;
    if (condition.operator === "notEquals") return val !== condition.value;
    if (condition.operator === "contains")
      return Array.isArray(val) && val.includes(condition.value);
    return false;
  };

  const results = rules.conditions.map(check);

  return rules.logic === "AND"
    ? results.every(Boolean)
    : results.some(Boolean);
}
