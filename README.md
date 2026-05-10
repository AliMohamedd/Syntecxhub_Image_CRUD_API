# 📁 Syntecxhub File Upload API

A three endpoints APIs built with **Node.js**, **Express**, **MongoDB**, and **Multer** that allows users to upload image files such as profile pictures and get the metadata. The API validates file types, stores metadata in MongoDB, and serves uploaded images through accessible endpoints.

---

# 🚀 Features

- Upload image files using multipart/form-data  
- Handle uploads with Multer middleware  
- Store file metadata in MongoDB  
- Serve uploaded images via static routes  
- Validate image file types    
- Proper error handling and responses  

---

# 🧱 File Metadata Model

Each uploaded file contains:

```json
{
  "_id": "ObjectId",
  "image": {
            "url": "String",
            "public_id": "String",
            "filename": "String"
  },
  "createdAt": "Date",
  "updatedAt": "Date",
}
```

---

# 📂 Project Structure

```
├── config/
│   └── cloudinary.config.js
├── controllers/
│   └── files.controller.js
├── middleware/
│   └── upload.middleware.js
├── models/
│   └── gallery.model.js
├── routes/
│   └── image.route.js
├── index.js
├── package-lock.json
└── package.json
```

---

# ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/your-username/your-repo-name.git
```

Navigate into the project:

```bash
cd Syntecxhub_Image_CRUD_API
```

Install dependencies:

```bash
npm install express mongoose multer cloudinary multer-storage-cloudinary dotenv
```

---

# 🔑 Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string

CLOUDINARY_CLOUD_NAME = your_cloud_name_string
CLOUDINARY_API_KEY = your_API_key_string
CLOUDINARY_API_SECRET = your_API_secret_string
```

---

# ▶️ Run the Server

```bash
npm run serve
```

Server runs on:

```
http://localhost:3000
```

---

# 📌 API Endpoints

## Upload Image

```http
POST /images
```

### Request Type

```
multipart/form-data
```

### Form Field

| Key | Type |
|-----|------|
| image | File |

### Example Response

```json
{
  "success": true,
  "gallary": {
      "image": {
          "url": "https://res.cloudinary.com/deuc7ooah/image/upload/v1778326727/uploads/zokr2rylgqxyd6rikccv.png",
          "filename": "iconic2.png"
      }
  }
}
```

---

## Get Uploaded Image

```http
GET /images/:id
```

---

## Get Uploaded Images

```http
GET /images/
```

---

# 🖼️ File Validation

The API only accepts image file types such as:

- image/png  
- image/jpeg  
- image/jpg  
- image/webp  

Invalid file types return an error response.

Example:

```json
{
  "success": false,
  "message": "Only image files are allowed"
}
```

---

# ⚠️ Error Handling

Handles:

- Invalid file types  
- Missing files    
- Database errors  
- Server errors  

Example response:

```json
{
  "success": false,
  "message": "No file uploaded"
}
```

---

# 🛠️ Technologies Used

- Node.js  
- Express.js  
- MongoDB  
- Mongoose  
- Multer  
- Postman  

---

# 📮 Testing

API endpoints were tested using:

- Postman  
- Thunder Client  
- REST Client extensions  

---

# 📄 License

MIT License
