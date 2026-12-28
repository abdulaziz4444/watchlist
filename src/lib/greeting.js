export function getGreeting(hour) {
  if (hour < 12) {
    return "Good Morning";
  }
  if (hour < 18) {
    return "Good afternoon";
  }
  return "Good evening";
}
