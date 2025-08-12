# Gemini AI Chat App with Supabase Auth

📌 **Responsive AI Chat App** built with **React + Vite**, **Tailwind CSS**, **Supabase Auth**, and **Vercel AI SDK** to connect with **Google Gemini API**.  
Supports user authentication, AI chat with streaming responses, file uploads, and chat history.

---

## **⚙️ Features**

- ✅ Email/Password or Magic Link login using Supabase Auth  
- ✅ Secure AI chat powered by Gemini API (via Vercel AI SDK)  
- ✅ Streaming AI responses in real time  
- ✅ Image & document file uploads via Supabase Storage  
- ✅ Chat history (stored in Supabase)  
- ✅ Light/Dark mode toggle  
- ✅ Mobile-first responsive UI with Tailwind CSS  
- ✅ Error handling for API & auth failures  
- ✅ Token count estimation per message  
- ✅ Unit test included  

---

## **🚀 Setup Instructions**

### **🔧 Local Setup**

1. **Clone the repository:**
   ```bash
   git clone <your_repo_url>
   cd gemini-chat-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set your environment variables:**
   Create a `.env` file in the project root based on `.env.example`:
   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   VITE_GEMINI_API_KEY=your_gemini_api_key
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Build for production:**
   ```bash
   npm run build
   ```

6. **Preview production build:**
   ```bash
   npm run preview
   ```

---

## **📡 Key Pages**

| Page        | Purpose                                         |
|-------------|-------------------------------------------------|
| `/login`    | User authentication via Supabase                |
| `/chat`     | Chat with Gemini AI, upload files, view history |

---

## **🏗️ Project Structure**

```
gemini-chat-app/
├── src/
│   ├── components/       # Reusable components
│   ├── pages/            # Login, Chat pages
│   ├── hooks/            # Custom React hooks
│   ├── utils/            # Helper functions
│   ├── services/         # Supabase & AI API integration
│   └── App.jsx           # Main app entry
├── public/               # Static assets
├── __tests__/            # Unit tests
├── .env.example          # Example environment variables
├── .gitignore            # Ignored files/folders
├── package.json
├── README.md
└── vite.config.js
```

---

## **🧪 Testing**

Run unit tests:
```bash
npm test
```

---

## **🖼️ Proof of Correctness**

Screenshots included in `/proof` folder:
- `login_success.png` – Successful login  
- `chat_with_ai.png` – Chat with Gemini   
---

## **⚠️ Limitations & Future Improvements**

### Current Limitations
- No conversation export feature yet  
- Limited to free-tier Gemini API rate limits  

### Future Enhancements
- Add conversation export to PDF/Markdown  
- Support for voice input/output  
- Offline chat history caching  

---

## **🙋 Contact**
Badhri Srinivasan  
📧 badhrisrinivasan2503@gmail.com
