import { useReducer, useState } from "react";
import { View } from "react-native";
import { connect } from "../net/socket";
import { reduce, initial } from "../state/terminals";
import { Grid } from "../ui/Grid";
import { useVolumeGestures } from "../native/useVolumeGestures";
import { useSpeech } from "../native/useSpeech";

export function GridScreen({ relay, token }: { relay: string; token: string }) {
  const [state, dispatch] = useReducer(reduce, initial);
  const [sock] = useState(() => connect(relay, token, dispatch));
  const speech = useSpeech();

  const move = (d: number) => {
    const ids = Object.keys(state.terminals);
    if (ids.length === 0) return;
    const cur = ids.indexOf(state.focusedId ?? "");
    const i = cur === -1 ? 0 : cur;
    const n = ids[(i + d + ids.length) % ids.length];
    dispatch({ type: "focus", id: n });
  };

  useVolumeGestures({
    onNext: () => move(1),
    onPrev: () => move(-1),
    onTalkStart: () => speech.start(),
    onTalkEnd: async () => {
      const t = await speech.stop();
      if (state.focusedId && t) sock.send({ type: "input", id: state.focusedId, text: t + "\n" });
    },
  });

  return <View style={{ flex: 1 }}><Grid state={state} /></View>;
}
