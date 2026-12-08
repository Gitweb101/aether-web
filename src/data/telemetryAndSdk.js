export const hubs = [
  { id: "LOS-01", city: "Lagos", latencyMs: 21, throughput: 1840, waveform: [32, 54, 41, 67, 45, 76, 52, 62, 38, 70] },
  { id: "LON-02", city: "London", latencyMs: 18, throughput: 2310, waveform: [46, 60, 35, 72, 50, 66, 42, 78, 55, 64] },
  { id: "NYC-01", city: "New York", latencyMs: 14, throughput: 2860, waveform: [38, 69, 49, 61, 43, 74, 56, 68, 34, 59] },
  { id: "TYO-04", city: "Tokyo", latencyMs: 24, throughput: 1620, waveform: [52, 37, 63, 45, 72, 41, 67, 53, 76, 46] },
];

export const capabilitySignals = [
  "Edge ingress",
  "Confidential execution",
  "Signed deployment",
  "SDK integration",
  "Policy controls",
  "Regional routing",
];

export const pipelineStages = [
  {
    id: "ingest",
    name: "Ingest",
    title: "Receive at the edge",
    summary: "Route requests toward a selected region before execution.",
    event: "request.accepted",
    detail: "Policy checks run at the ingress boundary.",
  },
  {
    id: "process",
    name: "Process",
    title: "Run within a boundary",
    summary: "Illustrate a confidential-compute execution path.",
    event: "enclave.session.opened",
    detail: "Execution events shown here are simulated.",
  },
  {
    id: "deploy",
    name: "Deploy",
    title: "Return a receipt",
    summary: "Present a signed-receipt pattern for downstream systems.",
    event: "deployment.receipt.created",
    detail: "No production service is connected to this preview.",
  },
];

export const sdkSnippets = {
  TypeScript: `import { Aether } from "@aether/sdk";\n\nconst client = new Aether({ key: "YOUR_API_KEY" });\nconst result = await client.run({ input: "..." });`,
  Python: `from aether import Aether\n\nclient = Aether(api_key="YOUR_API_KEY")\nresult = client.run(input="...")`,
  cURL: `curl https://api.example.com/v1/run \\\n  -H "Authorization: Bearer YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d '{"input":"..."}'`,
};

export const demoApiKey = "AETHER_DEMO_KEY_NOT_VALID";

export const complianceTopics = ["SOC 2 Type II", "ISO 27001", "HIPAA / GDPR"];
