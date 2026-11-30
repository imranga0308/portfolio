/** Board coordinates for marked-up prototype pan transitions (percent of virtual canvas). */
export const boardPages: Record<string, { x: number; y: number }> = {
  "/": { x: 0, y: 0 },
  "/work/workflow-backend-spring-boot": { x: 11, y: 0 },
};

export function boardFor(path: string) {
  return boardPages[path];
}