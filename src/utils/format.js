const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export const formatCurrency = (value) => currencyFormatter.format(Number(value));

export const formatNumber = (value) => Number(value).toLocaleString("en-US");

// pluralize(1, "user") -> "1 user", pluralize(5, "user") -> "5 users"
export const pluralize = (count, singular) =>
  `${formatNumber(count)} ${singular}${count === 1 ? "" : "s"}`;

export const formatDate = (isoDate) =>
  new Date(isoDate).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

export const formatTime = (isoDate) =>
  new Date(isoDate).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
