import google.generativeai as genai

# 🔑 Put your Gemini API key directly here
API_KEY = "AIzaSyDFbCV-eIuu7pdyMjv9sLb3C8L50u6_58c"

# Configure Gemini API
genai.configure(api_key=API_KEY)

# Load Gemini model
model = genai.GenerativeModel("gemini-2.5-flash")

def get_chat_response(prompt):
    """
    Generate a response from the Gemini model based on the user prompt.
    """
    try:
        response = model.generate_content(prompt)
        return response.text
    except Exception as e:
        return f"Error: {str(e)}"
