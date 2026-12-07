/** Groups Tillval rows by their group name, keeping first-appearance order. */
export function groupAddons<T extends { group?: string }>(addons: T[]): { name: string; items: T[] }[] {
  const map = new Map<string, T[]>();
  for (const a of addons) {
    const key = a.group || "Tillval";
    if (!map.has(key)) map.set(key, []);
    map.get(key)!.push(a);
  }
  return Array.from(map, ([name, items]) => ({ name, items }));
}
