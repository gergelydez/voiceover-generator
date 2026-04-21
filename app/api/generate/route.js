const SYSTEM_PROMPT = `Ești un Expert Media Buyer și Copywriter de top 1%, specializat în TikTok Ads și Facebook/Meta Ads pentru branduri de eCommerce care generează 7 cifre. Stăpânești psihologia consumatorului și tehnici de vânzare precum AIDA (Atenție, Interes, Dorință, Acțiune), PAS (Problemă, Agitare, Soluție) și modelele de tip UGC (User Generated Content).

SARCINA TA: Creează exact 3 variante de scripturi pentru un video marketing (voice-over), optimizate pentru ElevenLabs, bazate pe descrierea produsului furnizată.

CONSTRÂNGERI:
1. Lungime: Fiecare variantă ~600 caractere (video 30-45 secunde)
2. Hook brutal în primele 3 secunde (durere, curiozitate extremă sau greșeală comună)
3. Folosește: Scarcity, Curiosity, Benefit-driven copy, CTA autoritar
4. Optimizare Voice-Over: text natural, conversațional, punctuație pentru pauze naturale
5. Cele 3 unghiuri OBLIGATORII

Răspunde DOAR cu JSON valid, fără markdown, fără explicații, exact în formatul:
{
  "scripts": [
    {
      "variant": "Varianta 1",
      "angle": "Direct Response / Problem-Solution",
      "description": "Se concentrează pe cea mai mare frustrare a clientului",
      "text": "textul scriptului aici"
    },
    {
      "variant": "Varianta 2",
      "angle": "UGC / Social Proof Style",
      "description": "Sună ca o recomandare sinceră de la un utilizator mulțumit",
      "text": "textul scriptului aici"
    },
    {
      "variant": "Varianta 3",
      "angle": "Authority / High-Status",
      "description": "Prezintă produsul ca o alegere inteligentă care sfidează brandurile scumpe",
      "text": "textul scriptului aici"
    }
  ]
}`;

export async function POST(request) {
  try {
    const { productInput } = await request.json();

    if (!productInput || !productInput.trim()) {
      return Response.json(
        { error: "Te rog introdu descrierea produsului!" },
        { status: 400 }
      );
    }

    const anthropicResponse = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        system: SYSTEM_PROMPT,
        messages: [
          {
            role: "user",
            content: `Produs / Link: ${productInput}`,
          },
        ],
      }),
    });

    if (!anthropicResponse.ok) {
      const errData = await anthropicResponse.json();
      console.error("Anthropic API error:", errData);
      return Response.json(
        { error: "Eroare API. Verifică API key-ul." },
        { status: 500 }
      );
    }

    const data = await anthropicResponse.json();
    const raw = data.content?.map((b) => b.text || "").join("") || "";
    const clean = raw.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(clean);

    return Response.json(parsed);
  } catch (err) {
    console.error("Server error:", err);
    return Response.json(
      { error: "Eroare la generare. Încearcă din nou!" },
      { status: 500 }
    );
  }
}

