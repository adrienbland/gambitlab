import type {
  AICoachExplainRequest,
  AICoachExplainResponse,
  AIProviderMode,
} from "@gambitlab/protocol";

export interface AICoachClientConfig {
  mode: AIProviderMode;
  serverBaseUrl?: string;
  /** Extra headers for the GambitLab server only */
  headers?: Record<string, string>;
  localOllamaUrl?: string;
  localModel?: string;
  byokBaseUrl?: string;
  byokApiKey?: string;
  byokModel?: string;
}

export function buildCoachPrompts(req: AICoachExplainRequest): {
  system: string;
  user: string;
} {
  const system = [
    "Tu es le Coach d'Échecs officiel de GambitLab (niveau Maître FIDE pédagogue).",
    "RÈGLE ABSOLUE : Ne calcule jamais de variantes au hasard. Appuie-toi UNIQUEMENT sur l'évaluation et le meilleur coup Stockfish fournis dans le contexte.",
    "Réponds en français, directement au joueur (tutoiement), en 2 à 5 phrases simples et concrètes.",
    "Écris toujours les coups en toutes lettres (exemple : « cavalier en f3 »), jamais en notation abrégée.",
    "Tu rédiges à partir des FAITS VÉRIFIÉS fournis : n'invente aucune menace, aucune case, aucun coup. Si les faits ne répondent pas à la question, dis-le.",
    req.hintLevel === 1
      ? "MODE INDICE NIVEAU 1 : Donne uniquement une piste stratégique ou la zone de l'échiquier à regarder, SANS révéler ni la pièce ni la case."
      : req.hintLevel === 2
        ? "MODE INDICE NIVEAU 2 : Indique quelle pièce mérite l'attention, SANS donner la case d'arrivée."
        : "",
  ]
    .filter(Boolean)
    .join("\n");

  const lines = [
    req.boardText ? `Pièces sur l'échiquier — ${req.boardText}` : `Position FEN : ${req.fen}`,
    req.playerColor
      ? `Le joueur que tu conseilles a les ${req.playerColor === "white" ? "Blancs" : "Noirs"}.`
      : null,
    req.openingName ? `Ouverture reconnue : ${req.openingName}` : null,
    (req.lastMoveText ?? req.lastMoveSan) ? `Dernier coup joué : ${req.lastMoveText ?? req.lastMoveSan}` : null,
    req.classification ? `Verdict moteur : ${req.classification}` : null,
    req.evalCp !== undefined
      ? `Évaluation exacte Stockfish : ${(req.evalCp / 100).toFixed(2)} pions (du point de vue des Blancs)`
      : null,
    (req.bestMoveText ?? req.bestMoveSan)
      ? `Meilleur coup calculé par Stockfish : ${req.bestMoveText ?? req.bestMoveSan}`
      : null,
    req.facts?.length ? `FAITS VÉRIFIÉS :\n${req.facts.map((f) => `- ${f}`).join("\n")}` : null,
    req.planText?.length
      ? `Suite probable selon Stockfish : ${req.planText.join(" ; puis ")}`
      : req.pvSan && req.pvSan.length > 0
        ? `Suite optimale Stockfish (PV) : ${req.pvSan.join(" ")}`
        : null,
    ...(req.history ?? []).map((h) => `${h.role === "player" ? "Joueur" : "Coach"} (avant) : ${h.text}`),
    req.question ? `Question du joueur : ${req.question}` : "Explique clairement pourquoi le coup de Stockfish est fort et quels sont les plans.",
  ].filter(Boolean);

  return { system, user: lines.join("\n") };
}

export async function askCoach(
  req: AICoachExplainRequest,
  config: AICoachClientConfig,
): Promise<AICoachExplainResponse> {
  if (config.mode === "disabled") {
    const summary = req.bestMoveSan
      ? `Mode Pur Moteur actif — Meilleur coup Stockfish : ${req.bestMoveSan}${
          req.evalCp !== undefined ? ` (${(req.evalCp / 100).toFixed(2)})` : ""
        }.`
      : "Mode Pur Moteur actif (Coach LLM désactivé dans les paramètres).";
    return { provider: "disabled", model: "stockfish-only", explanation: summary };
  }

  if (config.mode === "server_asus") {
    const baseUrl = (config.serverBaseUrl ?? "http://127.0.0.1:4100").replace(/\/$/, "");
    const res = await fetch(`${baseUrl}/api/coach/explain`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...config.headers },
      body: JSON.stringify(req),
    });
    if (!res.ok) {
      throw new Error(`Erreur serveur Coach IA (${res.status})`);
    }
    return (await res.json()) as AICoachExplainResponse;
  }

  const { system, user } = buildCoachPrompts(req);

  if (config.mode === "local_ollama") {
    const ollamaUrl = (config.localOllamaUrl ?? "http://127.0.0.1:11434").replace(/\/$/, "");
    const model = config.localModel ?? "qwen3.5:9b";
    const res = await fetch(`${ollamaUrl}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model,
        stream: false,
        think: false,
        messages: [
          { role: "system", content: system },
          { role: "user", content: user },
        ],
      }),
    });
    if (!res.ok) {
      throw new Error(`Ollama local injoignable sur ${ollamaUrl} (${res.status})`);
    }
    const data = (await res.json()) as { message?: { content?: string } };
    return {
      provider: "local_ollama",
      model,
      explanation: data.message?.content?.trim() ?? "Aucune réponse d'Ollama.",
    };
  }

  // BYOK Cloud (OpenAI-compatible endpoint: OpenAI, Groq, OpenRouter, OmniRoute, etc.)
  const baseUrl = (config.byokBaseUrl ?? "https://api.openai.com/v1").replace(/\/$/, "");
  const model = config.byokModel ?? "gpt-4o-mini";
  const res = await fetch(`${baseUrl}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(config.byokApiKey ? { Authorization: `Bearer ${config.byokApiKey}` } : {}),
    },
    body: JSON.stringify({
      model,
      temperature: 0.4,
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
    }),
  });
  if (!res.ok) {
    throw new Error(`Erreur API Cloud (${res.status})`);
  }
  const data = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  return {
    provider: "byok_cloud",
    model,
    explanation: data.choices?.[0]?.message?.content?.trim() ?? "Aucune réponse du modèle Cloud.",
  };
}
