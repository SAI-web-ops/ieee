import streamlit as st
import google.generativeai as genai

# 🔑 Put your Gemini API key directly here
API_KEY = "AIzaSyDFbCV-eIuu7pdyMjv9sLb3C8L50u6_58c"

# Configure Gemini API
genai.configure(api_key=API_KEY)

# Load Gemini model
model = genai.GenerativeModel("gemini-2.5-flash")

# Streamlit UI
st.set_page_config(page_title="🤖 Gemini Chatbot", layout="centered")
st.title("🤖 Chat with Gemini")

# Store chat history
if "messages" not in st.session_state:
    st.session_state.messages = []

# Display previous messages
for role, text in st.session_state.messages:
    with st.chat_message(role):
        st.markdown(text)

# User input box
if prompt := st.chat_input("Type your message..."):
    # Save user message
    st.session_state.messages.append(("user", prompt))
    with st.chat_message("user"):
        st.markdown(prompt)

    # Gemini response
    with st.chat_message("assistant"):
        with st.spinner("Thinking..."):
            response = model.generate_content(prompt)
            reply = response.text
            st.markdown(reply)

    # Save bot response
    st.session_state.messages.append(("assistant", reply))
