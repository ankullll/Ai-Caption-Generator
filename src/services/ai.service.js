const { GoogleGenAI } = require("@google/genai");
const ai = new GoogleGenAI({});


async function captionGenerator(base64ImageFile){
const contents = [
  {
    inlineData: {
      mimeType: "image/jpeg",
      data: base64ImageFile,
    },
  },
  { text: "Caption this image." },
];

const response = await ai.models.generateContent({
  model: "gemini-3.5-flash",
  contents: contents,
  config:{
    systemInstruction:"You are a mordern ,stylish caption generator. caption should be of one line, caption should be short and concise ,use hashtags and emojis in caption "
  }
})
return response.text;
}

module.exports = captionGenerator