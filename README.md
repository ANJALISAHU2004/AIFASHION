# Aura – AI Powered Virtual Try-On Platform

Aura is an **AI-powered fashion platform** that allows users to virtually try on outfits, receive intelligent styling recommendations, and manage their digital wardrobe. The platform combines **computer vision, generative AI, and modern web technologies** to create a personalized and interactive fashion experience.

Aura helps users visualize how outfits look before purchasing them while also providing **AI stylist recommendations, accessory suggestions, and smart wardrobe organization**.

---

# Features

## Virtual Try-On

Users can upload their photo along with an outfit image and generate a **realistic virtual try-on** using AI-based clothing transfer models.

**Inputs**

* User photo
* Model reference photo (optional)
* Clothing item image

**Output**

* AI-generated image of the user wearing the outfit.

---

## AI Stylist

Aura includes an **AI Stylist** that analyzes the generated outfit and recommends complementary fashion items.

The AI stylist suggests:

* Accessories
* Watches
* Jewelry
* Bags
* Shoes

These recommendations help users **enhance their outfit with better styling combinations.**

---

## Smart Price Comparator

Aura compares accessory prices across multiple e-commerce platforms to help users find the **best deal**.

Supported platforms:

* Amazon
* Flipkart
* Myntra
* Ajio

Products are ranked using:

* Price
* Customer rating
* Popularity

Users can also apply filters such as:

* Price range
* Brand
* Ratings
* Platform

---

## Personal Wardrobe (AI Wardrobe Manager)

Users can create a **digital wardrobe** by uploading their clothing items.

Aura automatically:

* Detects the clothing type
* Generates descriptions
* Assigns tags and categories
* Suggests matching outfits and occasions

Example categories:

* Tops
* Pants
* Dresses
* Watches
* Jewelry
* Shoes
* Bags
* Accessories

This allows users to **organize and reuse their wardrobe intelligently.**

---

## Outfit Sharing & Feedback

Aura enables users to **share their generated outfits with friends** and receive feedback.

Friends can:

* Comment on outfits
* Suggest accessories
* Share items from their wardrobe

This creates a **collaborative fashion experience.**

---

# Tech Stack

## Frontend

* React.js
* Tailwind CSS
* Framer Motion

## Backend

* FastAPI
* Python

## AI & Machine Learning

* IDM-VTON (Virtual Try-On Model)
* Gemini API
* Computer Vision models for clothing detection and tagging

## Tools

* Git
* Docker
* VS Code

---

# System Architecture

Aura follows a **modular AI-driven architecture**:

Frontend (React)
↓
Backend API (FastAPI)
↓
AI Services

* Virtual Try-On Model
* Clothing Recognition
* AI Stylist Engine

---

# Project Structure

```
Aura
│
├── frontend
│   ├── components
│   ├── pages
│   ├── styles
│   └── assets
│
├── backend
│   ├── api
│   ├── services
│   ├── models
│   └── utils
│
├── ai-models
│   ├── virtual-tryon
│   └── wardrobe-tagging
│
└── README.md
```

---

# Installation

## 1. Clone the Repository

```
git clone https://github.com/yourusername/aura.git
cd aura
```

## 2. Install Frontend Dependencies

```
cd frontend
npm install
npm start
```

## 3. Install Backend Dependencies

```
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

---

# Future Improvements

Planned enhancements for Aura include:

* Real-time try-on with webcam
* AI-based body measurement detection
* Personalized fashion recommendations
* Outfit scoring system
* Seasonal fashion insights
* Mobile application support

---

# Author

**Anjali Sahu**

Computer Science (AI & ML) Student
Lakshmi Narain College of Technology & Science

GitHub
https://github.com/ANJALISAHU2004

---

# License

This project is licensed under the **MIT License**.
