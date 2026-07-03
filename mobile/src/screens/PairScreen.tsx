import { useRef, useState } from "react";
import { CameraView } from "expo-camera";
import { Text } from "react-native";
import * as SecureStore from "expo-secure-store";
import { encode, decode } from "@agentremote/protocol";
import { parsePairPayload } from "../state/session";

export function PairScreen({ onPaired }: { onPaired: (relay: string, token: string) => void }) {
  const handled = useRef(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <>
      <CameraView style={{ flex: 1 }} barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
        onBarcodeScanned={({ data }) => {
          if (handled.current) return;
          handled.current = true;

          let relay: string, pairingToken: string;
          try {
            const payload = parsePairPayload(data);
            relay = payload.relay;
            pairingToken = payload.pairingToken;
          } catch {
            handled.current = false;
            setError("Invalid pairing code, try again");
            return;
          }

          const ws = new WebSocket(relay);
          ws.onopen = () => ws.send(encode({ type: "pair.request", pairingToken, role: "phone" } as any));
          ws.onmessage = async (e) => {
            const m = decode(String(e.data));
            if (m.type === "paired") {
              await SecureStore.setItemAsync("deviceToken", m.deviceToken);
              await SecureStore.setItemAsync("relay", relay);
              ws.close();
              onPaired(relay, m.deviceToken);
            }
          };
          ws.onerror = () => {
            setError("Could not reach relay");
            handled.current = false;
            ws.close();
          };
        }} />
      {error && <Text style={{ position: "absolute", top: 50, alignSelf: "center", color: "red", backgroundColor: "white", padding: 10 }}>{error}</Text>}
    </>
  );
}
