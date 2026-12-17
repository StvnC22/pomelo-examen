export function budgetBalance(budgetHours, usedMinutes) {
  const difference = Math.round(budgetHours * 60) - usedMinutes

  return {
    remaining: Math.max(0, difference),
    exceeded: Math.max(0, -difference)
  }
}
