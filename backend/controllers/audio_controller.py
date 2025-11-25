import tempfile
import os
from models.user_input import UserInput
from models.whisper_api import WhisperApi

class AudioController:
    def __init__(self):
        self.whisper = WhisperApi()

    def process_audio(self, audio_file):
        user_input = UserInput(audio_file)

        if not user_input.validateInput():
            raise ValueError("Invalid Audio Input")

        with tempfile.NamedTemporaryFile(delete=False, suffix=".wav") as tmp:
            audio_file.save(tmp.name)
            text = self.whisper.transcribeAudio(tmp.name)

        os.unlink(tmp.name)
        return text
