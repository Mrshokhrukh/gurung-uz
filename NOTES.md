
1. AUTHENTICATION
    - /auth/singup - royxatdan otish
    - /auth/login - kirish
    - /auth/logout - chiqish
    - /auth/reset-password - parolni ozgaritish

2. PROFILE
    - GET: /profile - user malumotlarini korish
    - PATCH: /profile/update - profile malumotlarini ozgaritish
    - DELETE: /profile/delete - profilni ochirish

3. CONNECTIONS
    - /conntection/request/:status/:requestID
    - status: followRequest | cencellRequest | accept | reject
    - requestID: ObjectId


     
        - hozirgi userni aniqlisla
        - shu userni databasedan parolini olasila
        - hozirgi parolni databasedagi parol bilan solishtilari 
        - agar togri bolsa user parolini yangi parolni hash qilib yangittan saqlab qoyasila (patch);