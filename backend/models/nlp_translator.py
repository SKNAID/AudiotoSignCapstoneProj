import torch
from transformers import T5Tokenizer, T5ForConditionalGeneration

class NLPTranslator:
    def __init__(self, model_path, device):
        self.glossText = ""
        self.tokenizer = T5Tokenizer.from_pretrained(model_path)
        self.model = T5ForConditionalGeneration.from_pretrained(model_path).to(device)
        self.device = device

    def convertToISLGloss(self, text: str) -> str:
        input_ids = self.tokenizer.encode(text, return_tensors="pt").to(self.device)
        output_ids = self.model.generate(input_ids, max_length=50, num_beams=4)
        self.glossText = self.tokenizer.decode(output_ids[0], skip_special_tokens=True)
        return self.glossText

    def loadLanguageModel(self):
        pass  # already loaded in constructor
