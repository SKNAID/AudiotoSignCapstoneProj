class UserInput:
    def __init__(self, audio=None):
        self.audioInput = audio

    def captureInput(self, audio):
        self.audioInput = audio

    def validateInput(self):
        return self.audioInput is not None