export const getCurrentMonthRange = () => {
  const now = new Date();

  const start = new Date(now.getFullYear(), now.getMonth(), 1);
  start.setHours(0, 0, 0, 0);

  const end = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  end.setHours(23, 59, 59, 999);

  return {
    from: start.toISOString(),
    to: end.toISOString(),
  };
};

export const getInclusiveDateRange = (start: Date, end: Date) => {
  return {
    from: start.toISOString(),
    to: new Date(end.getTime() - 1).toISOString(),
  };
};
