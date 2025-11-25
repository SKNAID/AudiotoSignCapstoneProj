from nltk.tokenize import sent_tokenize
from models.nlp_translator import NLPTranslator

class NLPController:
    def __init__(self, model_path, device):
        self.translator = NLPTranslator(model_path, device)

    def generate_gloss(self, text):
        glosses = []
        for sentence in sent_tokenize(text):
            glosses.append(self.translator.convertToISLGloss(sentence))
        return " ".join(glosses).strip()
