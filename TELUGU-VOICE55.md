# Telugu audio — Yatra 4.5.2
132 Telugu announcement cues, translated for the existing dispatch, GPS, passengers and stop-call system. Generated using Piper neural text-to-speech and the Venkatesh Telugu medium model (one voice). This is synthesized speech, not a human recording or an official transport operator recording; place names are transliterated and have not been reviewed by a native Telugu speaker.
- Voice model and model card: https://huggingface.co/rhasspy/piper-voices/tree/main/te/te_IN/venkatesh/medium
- Model trained by PravalX: https://github.com/PravalX
- Dataset: AI4Bharat IndicVoices-R https://huggingface.co/datasets/ai4bharat/indicvoices_r (CC BY 4.0, https://creativecommons.org/licenses/by/4.0/)
- No model or model dependencies included in runtime distribution; generated MP3s only. Telugu translations and generation script included in source. Original Nepali, Hindi and English assets remain byte-identical.

## Use
In Yatra 4.5.2 browser game: Settings → Voice packs → Telugu · తెలుగు. The complete audio bank is cached during the first online app load, and remains available offline. Existing Android 4.5.0 cannot select Telugu until a compatible-signed Android update can be built. Source prepared for this, but no replacement APK is supplied.
