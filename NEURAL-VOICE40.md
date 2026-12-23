# Kokoro neural voice packs for Yatra
Hindi: Kokoro hf_alpha, hm_omega. English: Kokoro bf_emma, bm_george (British). These are synthetic neural voices, not human performers recorded for Yatra. Existing eSpeak/Flite become selectable Legacy; the two established Nepali options remain unchanged.

Model: https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX (Apache 2.0)
Original: https://huggingface.co/hexgrad/Kokoro-82M
CPU renderer: https://github.com/thewh1teagle/kokoro-onnx (MIT)

No model or TTS library is in the APK; only pre-rendered MP3 assets. For reproducibility install kokoro-onnx and soundfile and have ffmpeg on PATH. Download the publicly provided model_quantized.onnx from the model's onnx directory as model.onnx. Download the four named .bin files from its voices directory. Prepare voices.npz by reading each bin as float32 and reshaping to (-1,1,256) and saving an np.savez file keyed by the voice names. Set YATRA_NEURAL_MODELS to that local model directory, then python render_neural40.py renders missing cues from dialogue38.json. Retain original license and respect model/voice terms if redistributing. Verify actual native speaker pronunciation before claiming high-quality performance.
