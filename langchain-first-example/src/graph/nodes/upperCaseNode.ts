import type { GraphState } from "../graph.ts"

export function upperCaseNode(state: GraphState): GraphState {
  const output = state.output.toUpperCase()

  return {
    ...state,
    output,
  }
}