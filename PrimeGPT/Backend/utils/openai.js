import "dotenv/config";

const getOpenAIAPIResponse = async (message) => {
  const options = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: "gpt-4.1-mini",
      input: message
    })
  };

  try {
    const response = await fetch("https://api.openai.com/v1/responses", options);
    const data = await response.json();

    // Correct extraction based on your API
    const text = data?.output?.[0]?.content?.[0]?.text;

    return text || null;

  } catch (err) {
    return null;
  }
};

export default getOpenAIAPIResponse;
