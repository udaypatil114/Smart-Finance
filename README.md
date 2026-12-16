# Smart Finance AI Assistant

An AI-powered personal finance management application designed to help users understand, organize, and manage their finances with intelligent assistance.

## 🚀 Features

- AI-powered financial assistance using Google Gemini.
- Supabase database integration.
- User authentication using Supabase Auth.
- Financial profile management.
- Support for different user roles.
- Currency configuration with INR as the default.
- Secure backend processing through Supabase Edge Functions.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React | Frontend |
| TypeScript | Programming language |
| Vite | Development and build tool |
| Tailwind CSS | Styling |
| Supabase | Database and authentication |
| PostgreSQL | Database |
| Deno | Edge Functions runtime |
| Google Gemini API | AI integration |

## 📁 Project Structure

```text
Smart-Finance/
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.ts
│
├── supabase/
│   ├── schema.sql
│   └── functions/
│       └── financial-assistant/
│           └── index.ts
│
├── .gitignore
└── README.md
```

## ⚙️ Installation

1. Clone the repository:

```bash
git clone https://github.com/udaypatil114/Smart-Finance.git
```

2. Navigate to the frontend directory:

```bash
cd Smart-Finance/frontend
```

3. Install dependencies:

```bash
npm install
```

4. Configure environment variables using your `.env.example` file.

5. Start the development server:

```bash
npm run dev
```

## 🔐 Environment Variables

Configure the required Supabase and Gemini API credentials in your local environment.

Never commit actual API keys, database passwords, or service role keys to GitHub.

## 🗄️ Database

The project uses Supabase PostgreSQL for storing application data and Supabase Auth for user authentication.

## 🤖 AI Integration

The application uses Google Gemini through a Supabase Edge Function to process financial questions and generate AI-powered responses.

## 👨‍💻 Author

**Uday Patil**

GitHub: https://github.com/udaypatil114

---

*Smart Finance AI Assistant – Making financial management smarter with AI.*
