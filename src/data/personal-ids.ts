/** 精選資料用 1～10000 號，訪客自訂資料從 10001 號開始，兩邊不會相撞。 */
export const PERSONAL_ID_BASE = 10000;

type Identified = { id: string };
const numberOf = (id: string) => Number(id.split("-")[1]) || 0;

export function nextPersonalId(prefix: "DRAW" | "STYLE", entries: Identified[]): string {
  return `${prefix}-${Math.max(PERSONAL_ID_BASE, ...entries.map(x => numberOf(x.id))) + 1}`;
}

/** 舊版的自訂資料接著精選編號往下編（例如 DRAW-007），固定換成 DRAW-10007。 */
export function toPersonalId(id: string): string {
  const number = numberOf(id);
  return number > PERSONAL_ID_BASE ? id : `${id.split("-")[0]}-${PERSONAL_ID_BASE + number}`;
}

/** 把一批自訂資料都換到自訂區段；換過去會撞號的那筆改用下一個空號，不丟資料。 */
export function withPersonalIds<T extends Identified>(entries: T[]): T[] {
  const result = [...entries];
  entries.forEach((entry, index) => {
    const id = toPersonalId(entry.id);
    if (id === entry.id) return;
    const prefix = entry.id.startsWith("DRAW") ? "DRAW" : "STYLE";
    result[index] = { ...entry, id: result.some(x => x.id === id) ? nextPersonalId(prefix, result) : id };
  });
  return result;
}
