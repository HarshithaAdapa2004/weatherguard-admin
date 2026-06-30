# WeatherGuard Admin API 🌦️

[[NestJS](https://img.shields.io/badge/NestJS-E0234E?logo=nestjs&logoColor=white)](https://nestjs.com/)
[[MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white)](https://mongodb.com/)
[[Telegram Bot](https://img.shields.io/badge/Telegram-Bot-26A5E4?logo=telegram&logoColor=white)](https://core.telegram.org/bots/api)

Admin approval workflow with Telegram Bot + MongoDB for WeatherGuard system. Admins receive pending requests on Telegram and can approve/reject with inline buttons.

## 🎥 Demo Video
[Watch 2-min Silent Demo - Approval Workflow](Loom-link-paste-after-recording)

## 🚀 Key Features
- **Telegram Bot Integration**: `/approve` and `/reject` inline buttons
- **MongoDB Workflow**: `pending` → `approved` status tracking
- **Google Sheets**: Approved data auto-sync ready
- **Modular Architecture**: Clean NestJS structure with separate modules
- **Admin Authentication**: JWT-based admin login
- **Error Handling**: Proper validation and exception filters

## 📦 Setup & Installation
`bash
# 1. Clone repo
git clone https://github.com/HarshithaAdapa2004/weatherguard-admin.git
cd weatherguard-admin

# 2. Install dependencies
npm install

# 3. Setup .env file
MONGO_URI=mongodb+srv://your_uri
TELEGRAM_BOT_TOKEN=your_bot_token
ADMIN_CHAT_ID=your_chat_id
JWT_SECRET=your_secret

# 4. Run development server
npm run start:dev
`

## 🧪 Testing
`bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e
`

## 📁 Project Structure
`
src/
├── admin/
│   ├── admin.service.ts        # Approval/reject logic
│   ├── admin.controller.ts     # API endpoints
│   └── schemas/admin.schema.ts # MongoDB schema
├── telegram/
│   └── telegram.service.ts     # Bot + inline buttons
├── auth/
│   └── auth.service.ts         # JWT authentication
└── main.ts
`

## 🔄 Workflow
1. User submits request → Status: `pending`
2. Admin gets Telegram notification with buttons
3. Admin clicks `/approve` → Status: `approved` + Google Sheets sync
4. Admin clicks `/reject` → Status: `rejected`

## 📞 Contact
Built for WeatherGuard system - Admin Approval Module