from models.animation_manager import AnimationManager

class AnimationController:
    def __init__(self, phrases, words, chars):
        self.manager = AnimationManager(phrases, words, chars)

    def create_animation_sequence(self, gloss_text):
        return self.manager.generateAnimation(gloss_text)
