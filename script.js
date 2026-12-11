const RUXSAT_ETILGAN_PROPERTILAR = ['firstName', 'lastName', 'about', 'skills', 'age', 'avatar', 'gender', 'phoneNumber']




console.log(Object.keys(req.body).every(key => RUXSAT_ETILGAN_PROPERTILAR.includes(key)));



