# Lead Capture App

A full-stack Lead Management Application built using the MERN stack.  
This application allows users to create leads, filter/search them, view individual lead details, and trigger webhook notifications when a new lead is created.

---

## 🚀 Tech Stack Used

### Frontend
- React.js
- React Router DOM
- Axios
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- CORS
- dotenv

### Tools
- Webhook.site (Webhook testing)
- Git & GitHub

---

## 📂 Project Structure

lead-capture-app  
│  
├── frontend   (React Application)  
├── backend    (Node + Express API)  
└── README.md  

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/abithajothimurugan/lead-capture-app.git
cd lead-capture-app
```


---

### 2️⃣ Backend Setup

```bash
cd backend
npm install
```


```
PORT=5000
```

Start the backend server:

```bash
node server
```

Backend will run on:

```
http://localhost:5000
```

---

### 3️⃣ Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm start
```

Frontend will run on:

```
http://localhost:3000
```

---

## ✨ Features

- Add New Lead
- View All Leads
- Search by Name
- Filter by Source
- View Lead Details
- Webhook Integration on Lead Creation
- Auto-refresh Lead List
- Loading & Error Handling

---

## 🔗 Webhook Integration Explanation

When a new lead is created:

1. The frontend sends lead data to the backend API.
2. The backend stores the lead in MongoDB.
3. After successful save, a webhook request is triggered.
4. The webhook sends structured JSON data to an external endpoint (Webhook.site).

### Example Webhook Payload

```json
{
  "name": "John Doe",
  "email": "john@gmail.com",
  "source": "Website",
  "created_at": "2026-02-12T05:31:44.697Z"
}
```

### Expected Behavior

- Webhook triggers only after successful lead creation.
- Success and failure handling implemented.
- UI does not break due to webhook CORS issues.
- Webhook call handled asynchronously.

---

## 🧠 Application Flow

Frontend → Backend API → MongoDB  
Frontend → Webhook (Notification Trigger)

---



## 👨‍💻 Author

Abitha J  
https://github.com/abithajothimurugan/lead-capture-app
