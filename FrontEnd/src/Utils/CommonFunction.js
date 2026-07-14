const shouldFormat = (value) => {
  return Math.abs(value) >= 100000;
};

const formatNumber = (num) =>
  parseFloat(num.toFixed(2)).toString();

export const formatValue = (value) => {
  const absValue = Math.abs(value);
  const sign = value < 0 ? "-" : "";

  // Format only when large
  if (!shouldFormat(value)) {
    return value.toLocaleString("en-IN");
  }

  if (absValue >= 10000000) {
    return sign + formatNumber(absValue / 10000000) + "Cr";
  }

  if (absValue >= 100000) {
    return sign + formatNumber(absValue / 100000) + "L";
  }

  return value.toLocaleString("en-IN");
};