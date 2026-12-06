# 🌱 CropCare-AI
<p align="center">
### AI-Powered Crop Disease Detection & Smart Farming System
</p>
<p align="center">
  <strong>Smart Farming • Early Disease Detection • Healthier Crops</strong>
</p>

CropCare-AI is an AI-powered smart farming application designed to help farmers identify crop diseases through leaf image analysis. By combining Machine Learning, image processing, and a user-friendly web application, the system aims to make crop health monitoring easier, faster, and more accessible.

---

## 📌 About the Project

Agriculture plays an important role in our society, but crop diseases can significantly affect agricultural productivity and crop quality. Identifying diseases at an early stage is important for taking appropriate preventive measures.

Traditional disease identification often depends on manual observation and expert consultation, which may not always be easily accessible to farmers.

**CropCare-AI aims to address this problem** by allowing farmers to upload images of crop leaves and receive AI-based disease predictions.

The application will also provide a centralized dashboard where farmers can manage their crop detection records, monitor crop health, and access useful farming information.

## 🎯 Project Objectives

- Develop an AI-based system for detecting crop diseases from leaf images.
- Help farmers identify potential crop diseases at an early stage.
- Provide disease predictions with confidence scores.
- Use Grad-CAM visualization to highlight image regions that influence the model's prediction.
- Maintain detection history for future reference.
- Provide crop statistics and weather-related information through a single dashboard.
- Create a simple, responsive, and user-friendly interface for farmers.

## ✨ Key Features

| Feature | Description |
|---|---|
| 🏠 Landing Page | Introduction to the application with Login and Signup interfaces. |
| 📊 Dashboard | Displays crop scanning statistics, recent detections, and crop health overview. |
| 🔬 AI Disease Detection | Allows farmers to upload crop leaf images for disease classification. |
| 🔥 Grad-CAM Visualization | Highlights important image regions that influence the AI model's prediction. |
| 📁 Detection History | Maintains previous detection records organized by crop. |
| 📈 Crop Statistics | Displays crop-related statistics and insights. |
| 🌦️ Weather Information | Provides weather-related information for farming activities. |
| 👤 User Profile | Allows farmers to manage personal and farm information. |
| ⚙️ Settings | Provides application preferences and detection settings. |

## 🛠️ Technology Stack

The project uses the following technologies:

### Frontend

| Technology | Purpose |
|---|---|
| React.js | Building the interactive user interface |
| Vite | Frontend development server and build tool |
| JavaScript | Application functionality |
| Tailwind CSS | Responsive UI styling |
| Lucide React | Icons and visual elements |

### Backend

| Technology | Purpose |
|---|---|
| Python | Backend development and application logic |
| FastAPI | Backend API development and frontend communication |
| MySQL | Storing user information and detection records |

### Machine Learning & Image Processing

| Technology | Purpose |
|---|---|
| Python | Model training and prediction |
| TensorFlow | Building and training the disease classification model |
| CNN | Image-based crop disease classification |
| Grad-CAM | Visual explanation of model predictions |
| NumPy | Numerical operations and array processing |
| Pillow | Image loading and preprocessing |

## ⚙️ How CropCare-AI Works

The application follows a step-by-step workflow, from image upload to disease prediction and history storage.

### System Workflow

```text
             FARMER
                |
                v
        React Web Application
                |
                v
          User Login
                |
                v
           Dashboard
                |
                v
       Upload Crop Leaf Image
                |
                v
        Python Backend API
                |
                v
       Image Preprocessing
                |
                v
      Trained TensorFlow CNN
                |
                v
       Disease Classification
                |
                v
         Grad-CAM Analysis
                |
                v
      Prediction + Confidence
                |
                v
       Display Results to User
                |
                v
       Store Detection Record
                |
                v
           MySQL Database
```

### Step-by-Step Explanation

**1. User Authentication**

The farmer accesses the application through the landing page and logs in or creates an account.

**2. Image Upload**

The farmer navigates to the Disease Detection section and uploads a crop leaf image in a supported format.

**3. Image Preprocessing**

The uploaded image is processed and resized into the format required by the trained Machine Learning model.

**4. Disease Prediction**

The processed image is passed to the trained CNN model built using TensorFlow. The model analyzes the image and predicts the corresponding crop disease or healthy condition.

**5. Grad-CAM Visualization**

Grad-CAM is applied to generate a heatmap that highlights the image regions that contributed to the model's prediction.

**6. Display Results**

The application displays the predicted disease, confidence score, and visualization to help the farmer understand the result.

**7. Store Detection History**

The prediction details and related information are stored in the MySQL database so that farmers can access their previous detection records.

## 🏗️ System Architecture

CropCare-AI follows a layered architecture in which the frontend, backend, Machine Learning model, and database work together.

```text
+----------------------------------+
|          FRONTEND                |
|                                  |
|       React.js + Vite            |
|       Tailwind CSS               |
|                                  |
| Landing | Dashboard | Detection  |
| History | Weather | Profile      |
+----------------+-----------------+
                 |
                 | HTTP Requests
                 v
+----------------------------------+
|           BACKEND                |
|                                  |
|          Python                  |
|          FastAPI                 |
|                                  |
| Authentication | APIs            |
| Image Handling | Data Processing |
+----------------+-----------------+
                 |
          +------+------+
          |             |
          v             v
+----------------+  +----------------+
| MACHINE        |  | DATABASE       |
| LEARNING       |  |                |
|                |  | MySQL          |
| TensorFlow     |  |                |
| CNN Model      |  | Users          |
| Grad-CAM       |  | Detection Data |
+----------------+  +----------------+
```

## 📂 Project Structure

The planned overall project structure is:

```text
CropCare-AI/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   └── Landing.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── DiseaseDetection.jsx
│   │   │   ├── History.jsx
│   │   │   ├── CropStatistics.jsx
│   │   │   ├── Weather.jsx
│   │   │   ├── Profile.jsx
│   │   │   └── Settings.jsx
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── package.json
│   └── README.md
│
├── backend/
│   ├── main.py
│   ├── routes/
│   ├── database/
│   └── requirements.txt
│
├── ml/
│   ├── train.py
│   ├── dataset/
│   ├── models/
│   └── ...
│
├── .gitignore
└── README.md
```

*Note: The backend structure represents the planned organization and can be updated as backend development progresses.*

## 🚀 Installation & Setup

### Prerequisites

Make sure the following tools are installed:

- Node.js and npm
- Python
- MySQL Server
- Git

### 1. Clone the Repository

```bash
git clone <your-repository-url>
```

### 2. Navigate to the Project

```bash
cd CropCare-AI
```

### 3. Run the Frontend

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173/
```

### 4. Backend Setup

Once the backend is configured:

```bash
cd backend
pip install -r requirements.txt
```

Start the FastAPI development server using:

```bash
uvicorn main:app --reload
```

### 5. Machine Learning Setup

Install the required Python libraries according to the ML requirements:

```bash
pip install tensorflow numpy pillow
```

Run the model training script from the project root:

```bash
python ml/train.py
```

*Note: Backend and ML setup commands may be adjusted according to the final project configuration.*

## 🔐 Database

MySQL will be used to maintain application data, including:

- User account information
- Farmer profile information
- Crop details
- Disease detection records
- Prediction results
- Confidence scores
- Detection timestamps

The database will allow users to retrieve and manage their previous crop detection records.

## 🚧 Project Development Status

CropCare-AI is currently under development.

| Module | Status |
|---|---|
| Frontend UI | In Progress |
| Landing Page | Completed |
| Dashboard | Completed |
| Disease Detection UI | Completed |
| Detection History UI | Completed |
| Crop Statistics UI | Completed |
| Weather UI | Completed |
| Profile & Settings | Completed |
| ML Model Training | In Progress |
| Grad-CAM Integration | Planned |
| Backend Development | Planned |
| MySQL Integration | Planned |
| Frontend-Backend Integration | Planned |
| Authentication Integration | Planned |

*Completed UI modules currently use demo/static data where backend integration is pending.*

## 🔮 Future Enhancements

- Integrate real-time AI-based crop disease predictions.
- Implement actual Grad-CAM visualization.
- Connect frontend and backend APIs.
- Implement secure user authentication.
- Integrate MySQL for persistent data storage.
- Provide detailed disease information and recommended preventive measures.
- Integrate live weather APIs.
- Improve prediction performance with additional crop disease datasets.

## 🌾 Expected Outcome

CropCare-AI aims to provide farmers with an accessible digital platform for crop health monitoring and AI-based disease identification.

By combining Machine Learning, image visualization, and centralized crop records, the project aims to support informed agricultural decisions and promote smarter farming practices.

---

<p align="center">
  <strong>🌱 CropCare-AI</strong><br>
  Smart Farming • Healthier Crops • Better Decisions
</p>
:::
