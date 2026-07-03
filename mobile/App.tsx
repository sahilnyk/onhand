import { useEffect, useState } from "react";
import * as SecureStore from "expo-secure-store";
import { PairScreen } from "./src/screens/PairScreen";
import { GridScreen } from "./src/screens/GridScreen";

export default function App() {
  const [sess, setSess] = useState<{ relay: string; token: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const token = await SecureStore.getItemAsync("deviceToken");
      const relay = await SecureStore.getItemAsync("relay");
      if (token && relay) setSess({ relay, token });
      setLoading(false);
    })();
  }, []);

  if (loading) return null;
  if (!sess) return <PairScreen onPaired={(relay, token) => setSess({ relay, token })} />;
  return <GridScreen relay={sess.relay} token={sess.token} />;
}
