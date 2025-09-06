import logging
from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_babel import Babel, gettext
from chatbot import get_chat_response

app = Flask(__name__)
CORS(app)
babel = Babel()

def get_locale():
    return request.accept_languages.best_match(['en', 'es'])

babel.init_app(app, locale_selector=get_locale)

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

@app.route('/')
def home():
    logger.info(f"Request to {request.path}")
    return jsonify({"message": "Flask backend is running"})

@app.route('/chat', methods=['POST'])
def chat():
    data = request.get_json()
    logger.info(f"Chat request: {data}")
    prompt = data.get('prompt', '')
    if not prompt:
        return jsonify({"error": "No prompt provided"}), 400
    response = get_chat_response(prompt)
    return jsonify({"response": response})

if __name__ == '__main__':
    app.run(debug=True)
