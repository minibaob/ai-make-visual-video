import subprocess, sys, numpy as np
sys.path.insert(0, "/home/hatch/workspace/venvs/asr/lib/python3.12/site-packages")
from faster_whisper import WhisperModel
for seg in ["seg09", "seg13", "seg20", "seg21"]:
    raw = subprocess.check_output(["ffmpeg","-v","error","-i",
        f"/home/hatch/workspace/douyin-ai-video/media/magpie10/tts/{seg}.mp3",
        "-f","s16le","-ac","1","-ar","16000","-"])
    pcm = np.frombuffer(raw, dtype=np.int16).astype(np.float32)/32768.0
    model = WhisperModel("tiny", device="cpu", compute_type="int8")
    segs, _ = model.transcribe(pcm, language="zh", beam_size=1)
    print(seg, "->", " | ".join(s.text.strip() for s in segs))
