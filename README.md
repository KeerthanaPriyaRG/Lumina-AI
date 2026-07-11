# Lumina AI

Lumina AI is a Flask-based AI chat application with a modern dark-themed interface. It supports conversational chat, document/image uploads, voice input, chat history, export options, and security utilities.

## Features

- AI chat experience with Gemini integration
- Welcome screen with suggestion cards
- Persistent chat history in local storage
- File upload support for images, PDFs, text files, and DOCX files
- Voice input support
- Markdown-formatted AI responses
- Export chat content as plain text or markdown
- Security tools for password evaluation, crypto utilities, and DNS/header analysis
- Theme, accent, and font settings

## Tech Stack

- Python / Flask
- HTML / CSS / JavaScript
- Google Gemini API
- PyPDF and python-docx for document parsing

## Project Structure

- app.py - Flask app and Gemini integration
- routes.py - route helpers (if used by your project structure)
- templates/ - HTML templates for the UI
- static/ - CSS, JavaScript, and image assets
- uploads/ - temporary upload storage

## Prerequisites

- Python 3.9+
- A valid Gemini API key

## Installation

1. Clone the repository
2. Create and activate a virtual environment
3. Install dependencies

```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

## Environment Variables

Create a `.env` file in the project root and add your Gemini API key:

```env
GEMINI_API_KEY=your_api_key_here
```

## Run the App

```bash
python app.py
```

Then open:

```text
http://127.0.0.1:5000/
```

## Notes

- The app uses local storage for chat history and user settings in the browser.
- Uploaded files are temporarily stored in the uploads folder and removed after processing.
- If the Gemini API is unavailable, the app will return a friendly fallback response.

## Author

**Keerthana Priya R G**

B.E. Computer Science and Engineering (Cyber Security)

KCG College of Technology

## License

This project is for educational and personal use.

## Future Enhancements

- User Login & Registration
- Cloud Database Integration
- Multi-user Chat History
- AI Image Generation
- Multiple AI Model Support
- Mobile Responsive UI Improvements
