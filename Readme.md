# 📚 Kids Story Teller App using AWS

A serverless **Kids Story Teller** application built on AWS that automatically converts children's stories into speech using **Amazon Polly**. Teachers can upload a story, and the application generates an MP3 audio file that children can listen to directly from the dashboard.

---

## 📖 Project Overview

This project demonstrates how multiple AWS services can work together in an event-driven architecture.

When a teacher uploads a story:

1. The story is stored in an Amazon S3 bucket.
2. Amazon S3 triggers an AWS Lambda function.
3. Lambda reads the uploaded story.
4. Amazon Polly converts the text into speech.
5. The generated MP3 file is stored back in Amazon S3.
6. Story metadata is saved in Amazon DynamoDB.
7. The frontend dashboard displays the latest stories with audio playback.

This architecture eliminates the need for any backend server while providing automatic story narration.

---

## 🚀 Features

- 📄 Upload children's stories
- 🔊 Automatic text-to-speech conversion
- ☁️ Fully serverless AWS architecture
- 🎵 MP3 audio generation using Amazon Polly
- 🗂 Metadata storage in DynamoDB
- 📱 Responsive and user-friendly dashboard
- ⚡ Automatic processing using S3 Event Triggers

---

## 🛠 Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript

### AWS Services
- Amazon S3
- AWS Lambda
- Amazon Polly
- Amazon DynamoDB
- IAM

---

# 🏗 Architecture

```text
                +--------------------+
                |    Teacher/User    |
                +---------+----------+
                          |
                     Upload Story
                          |
                          ▼
                  Amazon S3 Bucket
                          |
                 S3 Event Trigger
                          |
                          ▼
                    AWS Lambda
                          |
          +---------------+----------------+
          |                                |
          ▼                                ▼
    Amazon Polly                  Amazon DynamoDB
          |                                |
 Generate MP3 Audio               Store Story Metadata
          |
          ▼
      Amazon S3
(Audio Output Bucket)
          |
          ▼
     Frontend Dashboard
```

---

# 📂 Project Structure

```
Kids-Story-Teller/
│
├── index.html
├── style.css
├── script.js
│
├── lambda/
│   └── lambda_function.py
│
├── screenshots/
│   └── dashboard.png
│
├── README.md
└── requirements.txt
```

---

# ⚙️ Workflow

### Step 1

Teacher uploads a story.

↓

### Step 2

Story is stored inside Amazon S3.

↓

### Step 3

S3 automatically triggers Lambda.

↓

### Step 4

Lambda reads the uploaded text.

↓

### Step 5

Amazon Polly converts the text into speech.

↓

### Step 6

Generated MP3 is uploaded back to Amazon S3.

↓

### Step 7

Story information is stored in DynamoDB.

↓

### Step 8

Frontend fetches story details and audio from S3.

---

# 📸 Dashboard

![Dashboard](screenshots/dashboard.png)

---

# AWS Services Used

| Service | Purpose |
|----------|----------|
| Amazon S3 | Store story files and generated MP3 audio |
| AWS Lambda | Process uploaded stories |
| Amazon Polly | Convert text into speech |
| Amazon DynamoDB | Store story metadata |
| IAM | Permissions between AWS services |

---

# 📁 S3 Bucket Structure

```
story-bucket/
│
├── stories/
│      story1.txt
│      story2.txt
│
├── audio/
│      story1.mp3
│      story2.mp3
```

---

# DynamoDB Table

Example Record

| Attribute | Value |
|------------|-------|
| Story ID | 101 |
| Story Name | Lion and Mouse |
| Audio URL | audio/story1.mp3 |
| Upload Time | Timestamp |

---

# How to Run

## Clone Repository

```bash
git clone https://github.com/your-username/Kids-Story-Teller.git
```

---

## Open Project

Simply open

```
index.html
```

inside your browser.

---

## Deploy AWS Resources

Create:

- S3 Bucket
- Lambda Function
- DynamoDB Table
- IAM Role
- Configure S3 Event Trigger
- Attach Amazon Polly permissions

---

# Future Improvements

- 🎙 Multiple voice options
- 🌍 Multi-language support
- 👤 Teacher login system
- 📚 Story categories
- ❤️ Favorite stories
- 📥 Download generated MP3
- 📊 Story analytics dashboard

---

# Learning Outcomes

This project helped in understanding:

- Event-driven architecture
- AWS Lambda triggers
- Amazon Polly
- S3 Event Notifications
- DynamoDB integration
- Serverless application deployment
- IAM permission management

---

# Screenshot

Dashboard

![Dashboard](screenshots/dashboard.png)

---

# Author

**Pratik Bhadane**

GitHub: https://github.com/pratikBhadane18

LinkedIn: https://linkedin.com/in/pratik-bhadane-634817309

---

# ⭐ If you like this project

Give this repository a **Star ⭐** on GitHub.