export default function ResultRender(img, name, fname, email){
    return `
        <html>
          <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1">
            <title>Ваш профиль</title>
            <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
            <script src="https://cdnjs.cloudflare.com/ajax/libs/framer-motion/10.16.2/framer-motion.umd.min.js"></script>
            <style>
              body {
                display: flex;
                justify-content: center;
                align-items: center;
                height: 100vh;
                background-color: #f8f9fa;
                overflow: hidden;
              }
              .profile-card {
                text-align: center;
                padding: 30px;
                border-radius: 12px;
                background: white;
                box-shadow: 0px 6px 15px rgba(0, 0, 0, 0.15);
                opacity: 0;
                transform: scale(0.8);
                max-width: 400px;
                width: 100%;
              }
              .profile-pic {
                width: 120px;
                height: 120px;
                border-radius: 50%;
                object-fit: cover;
                opacity: 0;
              }
              .fade-in {
                animation: fadeIn 0.8s ease-in-out forwards;
              }
              @keyframes fadeIn {
                from {
                  opacity: 0;
                  transform: scale(0.8);
                }
                to {
                  opacity: 1;
                  transform: scale(1);
                }
              }
            </style>
          </head>
          <body>
            <div class="profile-card" id="card">
              <img src="${img}" alt="Profile Picture" class="profile-pic" id="profilePic">
              <h3 id="name">${name} ${fname}</h3>
              <p id="email">${email}</p>
              <p class="text-muted">✅ Authorization successful!</p>
              <hr>
              <p class="text-muted">ℹ️ Logs u can find "./logs/out.log".</p>
            </div>
    
            <script>
              document.addEventListener("DOMContentLoaded", () => {
                const card = document.getElementById("card");
                const profilePic = document.getElementById("profilePic");
                const name = document.getElementById("name");
                const email = document.getElementById("email");
    
                // Плавное появление карточки
                setTimeout(() => {
                  card.classList.add("fade-in");
                }, 300);
    
                // Плавное появление фото
                setTimeout(() => {
                  profilePic.classList.add("fade-in");
                }, 800);
    
                // Плавное появление текста
                setTimeout(() => {
                  name.classList.add("fade-in");
                  email.classList.add("fade-in");
                }, 1200);
              });
            </script>
          </body>
        </html>
      `
    
}