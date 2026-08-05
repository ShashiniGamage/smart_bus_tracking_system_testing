let counter = 0;
const uniqueEmail = (prefix = 'user') => `${prefix}.${Date.now()}.${++counter}@test.lk`;
const randomPhone = () => '07' + Math.floor(10000000 + Math.random() * 89999999);
module.exports = { uniqueEmail, randomPhone };
