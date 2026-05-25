import requests, os

API_KEY = "sk_87d5a7899d6c489c94232248c4880a0c4fe317adb3701e67"
VOICE_ID = "iDEmt5MnqUotdwCIVplo"
OUT = os.path.join(os.path.dirname(__file__), "narration.mp3")

# PNL/Copywriting MX: Problema → Agitación → Solución → Beneficios → CTA
narration = (
    "Victor IA. Brain Tracker. "

    # PAIN — Hook emocional
    "Seamos honestos. "
    "Llevas tu negocio en veinte lugares al mismo tiempo. "
    "Un cliente aquí, un proyecto allá, las finanzas en una hoja de cálculo, "
    "y la inteligencia artificial... dispersa, sin control. "
    "Estás dejando dinero sobre la mesa. Todos los días. "

    # AGITACIÓN
    "¿Cuántas veces perdiste seguimiento de un prospecto? "
    "¿Cuántas horas de trabajo nunca facturaste? "
    "¿Cuántos proyectos entregaste tarde por falta de organización? "
    "Eso se acaba hoy. "

    # SOLUCIÓN — Reveal dramático
    "Presentamos Victor IA Brain Tracker. "
    "El sistema nervioso central de tu agencia. "
    "Un solo lugar. Todo centralizado. Todo bajo control. "

    # BENEFICIOS — Feature por feature
    "Tu dashboard en tiempo real te muestra exactamente en dónde está tu negocio, "
    "ahora mismo, sin buscar en ningún lado. "

    "Diez agentes de inteligencia artificial especializados, "
    "listos para trabajar contigo: propuestas, estrategia, copy, código, video. "
    "Tu equipo virtual de expertos, disponible las veinticuatro horas. "

    "Tu pipeline de ventas automatizado. "
    "Cada prospecto, rastreado. Cada propuesta, monitoreada. "
    "Nunca más pierdas un cliente por falta de seguimiento. "

    "Cada minuto de trabajo, registrado. "
    "Cada proyecto, medido. KPIs en tiempo real que te dicen qué funciona y qué no. "

    "El Estudio Creativo con inteligencia artificial: "
    "genera sitios web completos en vivo, frente a tu cliente. "
    "Crea contenido, voz, video y código en segundos, no en días. "

    "Tus finanzas, por fin bajo control total. "
    "Ingresos, egresos, por cobrar, todo en un solo panel que nunca miente. "

    "Y lo llevas en tu bolsillo. "
    "Móvil, desktop, instalable como app nativa. "
    "Tu agencia, siempre contigo. "

    # CTA — Urgencia + escasez
    "Victor IA Brain Tracker. "
    "El futuro de las agencias digitales ya llegó. "
    "¿Sigues esperando, o te unes ahora?"
)

r = requests.post(
    f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE_ID}",
    headers={"xi-api-key": API_KEY, "Content-Type": "application/json"},
    json={
        "text": narration,
        "model_id": "eleven_multilingual_v2",
        "voice_settings": {
            "stability": 0.4,
            "similarity_boost": 0.88,
            "style": 0.35,
            "use_speaker_boost": True
        }
    }
)
if r.status_code == 200:
    with open(OUT, "wb") as f:
        f.write(r.content)
    print(f"✓ narration.mp3 guardado ({len(r.content)//1024} KB)")
else:
    print(f"✗ Error {r.status_code}: {r.text[:300]}")