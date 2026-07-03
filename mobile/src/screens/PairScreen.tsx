import { CameraView } from "expo-camera";
import * as SecureStore from "expo-secure-store";
import { encode, decode } from "@agentremote/protocol";
import { parsePairPayload } from "../state/session";

export function PairScreen({ onPaired }: { onPaired: (relay: string, token: string) => void }) {
  return (
    <CameraView style={{ flex: 1 }} barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
      onBarcodeScanned={({ data }) => {
        const { relay, pairingToken } = parsePairPayload(data);
        const ws = new WebSocket(relay);
        ws.onopen = () => ws.send(encode({ type: "pair.request", pairingToken, role: "phone" } as any));
        ws.onmessage = async (e) => {
          const m = decode(String(e.data));
          if (m.type === "paired") { await SecureStore.setItemAsync("deviceToken", m.deviceToken); ws.close(); onPaired(relay, m.deviceToken); }
        };
      }} />
  );
}
