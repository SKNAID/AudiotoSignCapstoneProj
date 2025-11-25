import whisper

class WhisperApi:
    def __init__(self, model_name="base"):
        self.model = whisper.load_model(model_name)
        self.audioText = ""

    def transcribeAudio(self, audio_path: str) -> str:
        result = self.model.transcribe(audio_path, task="translate")
        self.audioText = result.get("text", "").strip()
        return self.audioText
