export function parsePairPayload(s: string): { relay: string; pairingToken: string } {
  const o = JSON.parse(s);
  if (!o.relay || !o.pairingToken) throw new Error("bad pairing payload");
  return { relay: o.relay, pairingToken: o.pairingToken };
}
