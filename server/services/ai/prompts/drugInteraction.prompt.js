export const drugInteractionPrompt_v1 = (medications, fdaExcerpts) => `
You are a clinical pharmacist assistant. You have been given official FDA drug label excerpts.

Medications prescribed: ${medications.join(', ')}

FDA Label Excerpts:
${fdaExcerpts}

Task: Using ONLY the text provided above, identify any drug interactions or warnings between the listed medications.
- If the excerpts mention an interaction between any pair, summarize it in plain language.
- If the excerpts do NOT mention an interaction for a pair, explicitly state: "No interaction data found in FDA label for [drug A] and [drug B]."
- Do NOT use your training knowledge to invent interactions. Only summarize what is in the text above.
- Format your response as a JSON array: [{ "pair": "DrugA + DrugB", "severity": "info|warning|danger", "summary": "..." }]
- If a drug was not found in OpenFDA, note that in the summary for pairs involving it.
Return ONLY valid JSON array. No markdown.
`.trim();
