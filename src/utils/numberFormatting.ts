export const formatNumberWithCommas = (value: string | number): string => {
  if (value === undefined || value === null || value === "") return "";

  // Convert to string and remove existing commas
  const stringValue =
    typeof value === "number" ? value.toString() : value.replace(/,/g, "");

  // Check if it's a valid number
  if (isNaN(Number(stringValue)) && stringValue !== ".") return stringValue;

  // Split into integer and decimal parts to handle decimal point while typing
  const parts = stringValue.split(".");

  // Format the integer part using toLocaleString
  const integerPart = parts[0] ? Number(parts[0]).toLocaleString("en-US") : "";

  // Reconstruct the value
  return parts.length > 1 ? `${integerPart}.${parts[1]}` : integerPart;
};

export const stripCommas = (value: string): string => {
  return value.replace(/,/g, "");
};
