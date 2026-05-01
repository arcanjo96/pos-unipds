import type { GraphState } from "../graph.ts"

export function lowerCaseNode(state: GraphState): GraphState {
  const output = state.output.toLowerCase()

  return {
    ...state,
    output,
  }
}