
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
    - /conntection/request/send/:requestID
    - /conntection/request/accept/:requestID
    - /conntection/request/ignore/:requestID
    - /conntection/request/cencellRequestSend/:requestID
