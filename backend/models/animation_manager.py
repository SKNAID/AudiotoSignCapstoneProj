import re

class AnimationManager:
    def __init__(self, phrase_dict, word_dict, char_dict):
        self.animationData = None
        self.blenderModel = None
        self.phrases = phrase_dict
        self.words = word_dict
        self.characters = char_dict

    def generateAnimation(self, gloss_text: str):
        animations = []
        text = gloss_text.lower()

        # Phrase-level matching
        for phrase, path in self.phrases.items():
            if phrase.lower() in text:
                animations.append({"modelUrl": path, "duration": 2000})

        # Word-level matching
        for w in re.findall(r"\b\w+\b", text):
            if w in self.words:
                animations.append({"modelUrl": self.words[w], "duration": 1500})
            else:
                # Character fallback
                for ch in w:
                    if ch in self.characters:
                        animations.append({"modelUrl": self.characters[ch], "duration": 1000})

        return animations

    def loadBlenderModel(self, file):
        self.blenderModel = file
