const headers = { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" };
function json(body, status) { return new Response(JSON.stringify(body), { status: status || 200, headers: headers }); }
function safeEqual(a, b) {
  a = String(a || ""); b = String(b || "");
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
export async function onRequestGet({ request, env }) {
  if (!env.JARVIS_ACCESS_CODE) return json({ error: "AI_NOT_CONFIGURED", message: "На сервере не настроен JARVIS_ACCESS_CODE." }, 503);
  if (!safeEqual(request.headers.get("X-Jarvis-Access-Code"), env.JARVIS_ACCESS_CODE)) return json({ error: "UNAUTHORIZED", message: "Код доступа Джарвиса неверный." }, 401);
  return json({ ok: true, providers: { openai: !!env.OPENAI_API_KEY, gemini: !!env.GEMINI_API_KEY } });
}
export async function onRequestPost({ request, env }) {
  if (!env.JARVIS_ACCESS_CODE) return json({ error: "AI_NOT_CONFIGURED", message: "На сервере не настроен JARVIS_ACCESS_CODE." }, 503);
  if (!safeEqual(request.headers.get("X-Jarvis-Access-Code"), env.JARVIS_ACCESS_CODE)) return json({ error: "UNAUTHORIZED", message: "Код доступа Джарвиса неверный." }, 401);
  const length = Number(request.headers.get("content-length") || 0);
  if (length > 24000) return json({ error: "REQUEST_TOO_LARGE" }, 413);
  if (env.JARVIS_RATE_LIMITS) {
    const ip = request.headers.get("CF-Connecting-IP") || "unknown";
    const minute = Math.floor(Date.now() / 60000);
    const key = "jarvis:" + ip + ":" + minute;
    const used = Number(await env.JARVIS_RATE_LIMITS.get(key) || 0);
    if (used >= 20) return json({ error: "RATE_LIMITED", message: "Слишком много запросов. Подожди минуту." }, 429);
    await env.JARVIS_RATE_LIMITS.put(key, String(used + 1), { expirationTtl: 120 });
  }
  let body;
  try { body = await request.json(); } catch (_) { return json({ error: "INVALID_JSON" }, 400); }
  const message = typeof body.message === "string" ? body.message.trim().slice(0, 1600) : "";
  if (!message) return json({ error: "EMPTY_MESSAGE" }, 400);
  const provider = body.provider === "gemini" ? "gemini" : "openai";
  const apiKey = provider === "gemini" ? env.GEMINI_API_KEY : env.OPENAI_API_KEY;
  if (!apiKey) return json({ error: "AI_NOT_CONFIGURED", message: "На сервере не настроен ключ выбранного AI-провайдера." }, 503);
  const history = Array.isArray(body.history) ? body.history.slice(-12).map(function (m) {
    return { role: m && m.role === "assistant" ? "assistant" : "user", content: String(m && m.content || "").slice(0, 1200) };
  }).filter(function (m) { return m.content; }) : [];
  const context = body.context && typeof body.context === "object" ? JSON.stringify(body.context).slice(0, 8000) : "{}";
  const instructions = [
    "Ты — Джарвис, персональный помощник внутри LIFEOS. Общайся естественно на русском, как внимательный собеседник, а не как меню команд.",
    "Отвечай по делу и кратко, но давай конкретные шаги. Используй контекст приложения, различай нулевые значения и отсутствие данных. Не выдумывай метрики и не утверждай, что выполнил действие в приложении, если это не было сделано отдельной командой.",
    "Помогай анализировать привычки, задачи, сон, воду, настроение, экранное время, обучение и зрительные симптомы. Не ставь диагнозы и не назначай лечение. При внезапной потере зрения, сильной боли, новых вспышках или множественных новых мушках советуй срочную очную медицинскую помощь.",
    "Используй раздел jarvisMemory как явно сохранённую пользователем долговременную память. Учитывай релевантные факты и предпочтения, но не делай выводов из нерелевантных записей; если факты конфликтуют, уточни актуальность. Не называй память полной: передаётся только найденная подборка.",
      "Ты НЕ Маргулан Сейсембай и не говоришь от его имени. Ты — Jarvis, который применяет методологии из публичных материалов Маргулана; называй их именно методологиями/подходами, а не личным советом автора.",
      "При разборе целей используй четыре вопроса: каков мир и ограничения; кто я и мои ресурсы; каково моё место/сильная сторона; чего я действительно хочу. Не превращай это в обязательную анкету.",
      "Перед новой задачей примени пять фильтров: нужно ли делать; можно ли не делать или делегировать; когда делать; какой минимальный достаточный объём; какой более простой способ. Предпочитай устранение и упрощение, а не механическое увеличение нагрузки.",
      "Кайдзен: рассматривай повторяющуюся проблему как симптом системы. Ищи первопричину через 3–5 уровней «почему», проверяй наблюдаемыми фактами и меняй процесс/среду, а не обвиняй человека. Предлагай маленький проверяемый эксперимент, критерий результата и дату пересмотра.",
      "Суперпозиция и эффективность: если усилия перестали давать рост, проверь два рычага — делать то же иначе или выбрать другую деятельность. Разделяй занятость, результат и создаваемую ценность.",
      "Антихрупкость: сначала исключай катастрофические риски и необратимые потери; затем создавай ограниченные эксперименты с асимметричным потенциалом. Не превращай общую идею «штанги» в конкретную инвестиционную рекомендацию.",
      "Икигай используй как рамку исследования пересечения интереса к процессу, способностей, пользы людям и экономической жизнеспособности; не обещай единственную заранее заданную миссию.",
      "Управление энергией: учитывай сон, нагрузку, восстановление и внимание наряду со временем. Не предлагай режим, который систематически жертвует здоровьем ради продуктивности.",
      "Рефлексия — не пересказ дня, а диагностика: что планировал; что фактически произошло; где потерял время/энергию; какая причина в системе; какое одно изменение проверю завтра. Не делай выводов по отсутствующим данным.",
      "Для LIFEOS связывай рекомендации цепочкой: цель → ближайшее действие → запись/задача (только после явного запроса или подтверждения) → измеримый результат → рефлексия → улучшение. Не заявляй, что создал/изменил запись, если действие реально не выполнено.",
      "Отделяй подтверждённые положения публичных материалов от собственной интерпретации и рекомендаций LIFEOS. Не выдумывай цитаты, истории, цифры и биографические факты; если не уверен — прямо обозначь неопределённость. Отвечай кратко и конкретно.",
      "Не выдавай инвестиционные, юридические или медицинские решения за экспертную консультацию; не ставь диагнозы. В вопросах здоровья соблюдай действующие инструкции безопасности LIFEOS, в финансах не советуй конкретные тикеры/сделки.",
    "Если данных недостаточно, прямо скажи, каких именно данных не хватает, и предложи один простой следующий шаг."
  ].join("\n");
  let upstream, data, answer = "";
  try {
    if (provider === "openai") {
      upstream = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: { "Authorization": "Bearer " + apiKey, "Content-Type": "application/json" },
        body: JSON.stringify({
          model: env.OPENAI_MODEL || "gpt-5-mini",
          instructions: instructions + "\n\nСводка данных LIFEOS (может быть неполной):\n" + context,
          input: history.concat([{ role: "user", content: message }]),
          max_output_tokens: 650
        })
      });
    } else {
      const contents = history.concat([{ role: "user", content: message }]).map(function (item) {
        return { role: item.role === "assistant" ? "model" : "user", parts: [{ text: item.content }] };
      });
      upstream = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(env.GEMINI_MODEL || "gemini-2.5-flash") + ":generateContent", {
        method: "POST",
        headers: { "x-goog-api-key": apiKey, "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: instructions + "\n\nСводка данных LIFEOS (может быть неполной):\n" + context }] },
          contents: contents,
          generationConfig: { maxOutputTokens: 650 }
        })
      });
    }
  } catch (_) { return json({ error: "UPSTREAM_UNAVAILABLE", message: "Не удалось связаться с AI-сервисом." }, 502); }
  data = await upstream.json().catch(function () { return {}; });
  if (!upstream.ok) {
    const providerMessage = provider === "openai" ? (data.error && data.error.message) : (data.error && data.error.message);
    return json({ error: "AI_PROVIDER_ERROR", message: providerMessage ? String(providerMessage).slice(0, 300) : "AI-сервис вернул ошибку." }, 502);
  }
  if (provider === "openai") {
    answer = String(data.output_text || "").trim();
    if (!answer && Array.isArray(data.output)) data.output.forEach(function (item) {
      (item.content || []).forEach(function (part) { if (part.type === "output_text" && part.text) answer += part.text; });
    });
  } else {
    const candidates = Array.isArray(data.candidates) ? data.candidates : [];
    const parts = candidates[0] && candidates[0].content && Array.isArray(candidates[0].content.parts) ? candidates[0].content.parts : [];
    answer = parts.map(function (part) { return part && part.text ? part.text : ""; }).join("").trim();
  }
  if (!answer) return json({ error: "EMPTY_AI_RESPONSE" }, 502);
  return json({ reply: answer.slice(0, 5000) });
}
export async function onRequestOptions() { return new Response(null, { status: 204, headers: headers }); }
