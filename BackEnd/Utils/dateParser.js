export const parseRelativeDate = (dateText) => {
  const today = new Date();

  if (!dateText) return today;

  const text = dateText.toLowerCase().trim();

  if (text === "today") return today;

  if (text === "yesterday") {
    today.setDate(today.getDate() - 1);
    return today;
  }

  if (text === "tomorrow") {
    today.setDate(today.getDate() + 1);
    return today;
  }

  const match = text.match(/^(\d+)\s+days?\s+ago$/);

  if (match) {
    today.setDate(today.getDate() - Number(match[1]));
    return today;
  }

  return today;
};