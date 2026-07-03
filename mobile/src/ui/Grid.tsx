import { FlatList } from "react-native";
import { TerminalTile } from "./TerminalTile";
import { gridColumns } from "./gridLayout";
import type { State } from "../state/terminals";

export function Grid({ state }: { state: State }) {
  const ids = Object.keys(state.terminals);
  return (
    <FlatList key={gridColumns(ids.length)} data={ids} numColumns={gridColumns(ids.length)}
      keyExtractor={(id) => id}
      renderItem={({ item }) => (
        <TerminalTile term={state.terminals[item]} focused={item === state.focusedId} />
      )} style={{ flex: 1, backgroundColor: "#000" }} />
  );
}
